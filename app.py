
from flask import Flask, render_template, request, jsonify, session, redirect, url_for, send_from_directory
import os
import hashlib
import secrets
import requests
from datetime import datetime, timedelta
from questions import practice_questions

# Create Flask app
app = Flask(__name__)

# Secret key for sessions (change this in production)
app.secret_key = 'your-secret-key-change-in-production'

# Groq API configuration
GROQ_API_KEY = os.environ.get('GROQ_API_KEY')
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

# Simple in-memory storage for users (use database in production)
users = {}
user_sessions = {}

# Helper Functions

def hash_password(password):
    """Convert password to hash for security"""
    return hashlib.sha256(password.encode()).hexdigest()

def create_session_token():
    """Create a random session token"""
    return secrets.token_urlsafe(32)

def is_valid_email(email):
    """Check if email format is valid"""
    return '@' in email and '.' in email

def is_user_logged_in():
    """Check if user is currently logged in"""
    if 'session_token' in session:
        token = session['session_token']
        if token in user_sessions:
            # Check if session hasn't expired
            if user_sessions[token]['expires'] > datetime.now():
                return True
    return False

def get_current_user():
    """Get information about the currently logged in user"""
    if is_user_logged_in():
        token = session['session_token']
        return user_sessions[token]['user']
    return None

# Website Pages

@app.route('/')
def home():
    """Main landing page"""
    return render_template('index.html')

@app.route('/login')
def login_page():
    """Login page - redirect to dashboard if already logged in"""
    if is_user_logged_in():
        return redirect(url_for('dashboard'))
    return render_template('login.html')

@app.route('/signup')
def signup_page():
    """Signup page - redirect to dashboard if already logged in"""
    if is_user_logged_in():
        return redirect(url_for('dashboard'))
    return render_template('signup.html')

@app.route('/dashboard')
def dashboard():
    """Dashboard page - only accessible when logged in"""
    if not is_user_logged_in():
        return redirect(url_for('login_page'))
    
    user = get_current_user()
    return render_template('dashboard.html', user=user)

@app.route('/practice')
def practice_page():
    """Practice questions page - only accessible when logged in"""
    if not is_user_logged_in():
        return redirect(url_for('login_page'))
    
    return render_template('practice.html')

@app.route('/practice/<domain>')
def practice_test(domain):
    """Practice test page for specific domain"""
    if not is_user_logged_in():
        return redirect(url_for('login_page'))
    
    # Valid domains
    valid_domains = ['software-engineering', 'data-structures', 'algorithms', 'databases', 'networks', 'operating-systems']
    
    if domain not in valid_domains:
        return redirect(url_for('practice_page'))
    
    return render_template('practice-test.html', domain=domain)



# API Endpoints

@app.route('/api/practice/domains', methods=['GET'])
def get_practice_domains():
    """Get available practice domains"""
    if not is_user_logged_in():
        return jsonify({'success': False, 'message': 'Not logged in'}), 401
    
    domains = [
        {
            'id': 'software-engineering',
            'name': 'Software Engineering',
            'description': 'Software development lifecycle, design patterns, testing methodologies',
            'icon': 'fas fa-code',
            'questions': len(practice_questions['software-engineering'])
        },
        {
            'id': 'data-structures',
            'name': 'Data Structures',
            'description': 'Arrays, linked lists, stacks, queues, trees, graphs, and hash tables',
            'icon': 'fas fa-project-diagram',
            'questions': len(practice_questions['data-structures'])
        },
        {
            'id': 'algorithms',
            'name': 'Algorithms',
            'description': 'Sorting, searching, graph algorithms, dynamic programming',
            'icon': 'fas fa-cogs',
            'questions': len(practice_questions['algorithms'])
        },
        {
            'id': 'databases',
            'name': 'Databases',
            'description': 'SQL, normalization, ACID properties, indexing, transactions',
            'icon': 'fas fa-database',
            'questions': len(practice_questions['databases'])
        },
        {
            'id': 'networks',
            'name': 'Computer Networks',
            'description': 'OSI model, TCP/IP, routing, protocols, network security',
            'icon': 'fas fa-network-wired',
            'questions': len(practice_questions['networks'])
        },
        {
            'id': 'operating-systems',
            'name': 'Operating Systems',
            'description': 'Process management, memory management, file systems, scheduling',
            'icon': 'fas fa-desktop',
            'questions': len(practice_questions['operating-systems'])
        }
    ]
    
    return jsonify({'success': True, 'domains': domains})

@app.route('/api/practice/<domain>/questions', methods=['GET'])
def get_practice_questions(domain):
    """Get practice questions for a specific domain"""
    if not is_user_logged_in():
        return jsonify({'success': False, 'message': 'Not logged in'}), 401
    
    if domain not in practice_questions:
        return jsonify({'success': False, 'message': 'Domain not found'}), 404
    
    return jsonify({
        'success': True,
        'domain': domain,
        'questions': practice_questions[domain]
    })

@app.route('/api/practice/submit', methods=['POST'])
def submit_practice_test():
    """Submit practice test answers and get results"""
    if not is_user_logged_in():
        return jsonify({'success': False, 'message': 'Not logged in'}), 401
    
    try:
        data = request.get_json()
        domain = data.get('domain')
        answers = data.get('answers', [])
        
        if domain not in practice_questions:
            return jsonify({'success': False, 'message': 'Invalid domain'}), 400
        
        questions = practice_questions[domain]
        correct_count = 0
        total_questions = len(questions)
        
        for i, answer in enumerate(answers):
            if i < total_questions and answer == questions[i]['correct']:
                correct_count += 1
        
        score_percentage = round((correct_count / total_questions) * 100)
        
        return jsonify({
            'success': True,
            'result': {
                'domain': domain,
                'correct': correct_count,
                'total': total_questions,
                'percentage': score_percentage,
                'passed': score_percentage >= 70
            }
        })
        
    except Exception as e:
        return jsonify({'success': False, 'message': 'Failed to submit test'}), 500

@app.route('/api/signup', methods=['POST'])
def signup():
    """Handle user registration"""
    try:
        # Get data from form
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'message': 'No data provided'
            }), 400
        
        print(f"Signup attempt with data: {data}")  # Debug log
        
        # Check if all required fields are provided
        required_fields = ['firstName', 'lastName', 'email', 'password']
        for field in required_fields:
            if not data.get(field):
                return jsonify({
                    'success': False,
                    'message': f'{field} is required'
                }), 400
        
        # Get user data
        first_name = data['firstName'].strip()
        last_name = data['lastName'].strip()
        email = data['email'].strip().lower()
        password = data['password']
        
        # Validate email format
        if not is_valid_email(email):
            return jsonify({
                'success': False,
                'message': 'Please enter a valid email address'
            }), 400
        
        # Check if user already exists
        if email in users:
            return jsonify({
                'success': False,
                'message': 'An account with this email already exists'
            }), 400
        
        # Check password length
        if len(password) < 8:
            return jsonify({
                'success': False,
                'message': 'Password must be at least 8 characters long'
            }), 400
        
        # Create new user
        users[email] = {
            'firstName': first_name,
            'lastName': last_name,
            'email': email,
            'password': hash_password(password),
            'created_at': datetime.now().isoformat()
        }
        
        print(f"User created successfully: {email}")  # Debug log
        
        return jsonify({
            'success': True,
            'message': 'Account created successfully! Please sign in to continue.'
        }), 201
        
    except Exception as e:
        print(f"Signup error: {e}")  # Debug log
        return jsonify({
            'success': False,
            'message': 'Failed to create account. Please try again.'
        }), 500

@app.route('/api/login', methods=['POST'])
def login():
    """Handle user login"""
    try:
        # Get data from form
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'message': 'No data provided'
            }), 400
        
        email = data.get('email', '').strip().lower()
        password = data.get('password', '')
        remember_me = data.get('remember', False)
        
        print(f"Login attempt for email: {email}")  # Debug log
        
        # Check if email and password are provided
        if not email or not password:
            return jsonify({
                'success': False,
                'message': 'Email and password are required'
            }), 400
        
        # Check if user exists and password is correct
        if email not in users or users[email]['password'] != hash_password(password):
            print(f"Login failed for email: {email}")  # Debug log
            return jsonify({
                'success': False,
                'message': 'Invalid email or password'
            }), 401
        
        # Create user session
        session_token = create_session_token()
        
        # Set session expiry (30 days if remember me, otherwise 24 hours)
        if remember_me:
            expires = datetime.now() + timedelta(days=30)
        else:
            expires = datetime.now() + timedelta(hours=24)
        
        # Save session
        user_sessions[session_token] = {
            'user': users[email],
            'expires': expires,
            'created_at': datetime.now()
        }
        
        # Set session cookie
        session['session_token'] = session_token
        session.permanent = remember_me
        
        print(f"Login successful for email: {email}")  # Debug log
        
        return jsonify({
            'success': True,
            'message': 'Login successful!',
            'user': {
                'firstName': users[email]['firstName'],
                'lastName': users[email]['lastName'],
                'email': users[email]['email']
            }
        }), 200
        
    except Exception as e:
        print(f"Login error: {e}")  # Debug log
        return jsonify({
            'success': False,
            'message': 'Login failed. Please try again.'
        }), 500

@app.route('/api/logout', methods=['POST'])
def logout():
    """Handle user logout"""
    try:
        if 'session_token' in session:
            token = session['session_token']
            # Remove session from memory
            if token in user_sessions:
                del user_sessions[token]
            # Clear browser session
            session.clear()
        
        return jsonify({
            'success': True,
            'message': 'Logged out successfully'
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'message': 'Logout failed'
        }), 500

@app.route('/api/user', methods=['GET'])
def get_user():
    """Get current user information"""
    if not is_user_logged_in():
        return jsonify({
            'success': False,
            'message': 'Not logged in'
        }), 401
    
    user = get_current_user()
    if user:
        return jsonify({
            'success': True,
            'user': {
                'firstName': user['firstName'],
                'lastName': user['lastName'],
                'email': user['email']
            }
        }), 200
    else:
        return jsonify({
            'success': False,
            'message': 'User not found'
        }), 404

# AI Questions Routes
@app.route('/ai_questions')
def ai_questions_page():
    """AI Generated Questions page"""
    if not is_user_logged_in():
        return redirect('/login')
    
    domains = [
        'Software Engineering',
        'Data Structures', 
        'Algorithms',
        'Database Systems',
        'Computer Networks',
        'Operating Systems'
    ]
    
    return render_template('ai_questions.html', domains=domains)

@app.route('/ai_questions', methods=['POST'])
def generate_ai_questions():
    """Generate AI MCQ questions for selected domain"""
    if not is_user_logged_in():
        return jsonify({
            'success': False,
            'message': 'Not logged in'
        }), 401
    
    try:
        data = request.get_json()
        domain = data.get('domain')
        
        if not domain:
            return jsonify({
                'success': False,
                'message': 'Domain is required'
            }), 400
        
        # Generate MCQ questions using Groq API
        prompt = f"""Generate 10 multiple-choice interview questions on {domain} for computer science students. 

Format each question EXACTLY like this example:

Q1: What is the time complexity of binary search?
A) O(n)
B) O(log n)
C) O(n^2)
D) O(1)
Correct: B

Q2: Which data structure uses LIFO principle?
A) Queue
B) Stack
C) Array
D) Tree
Correct: B

Rules:
- Start each question with Q[number]:
- Use A), B), C), D) for options
- End with "Correct: [letter]"
- Make questions practical and vary difficulty
- Cover fundamental to advanced concepts in {domain}"""
        
        headers = {
            'Authorization': f'Bearer {GROQ_API_KEY}',
            'Content-Type': 'application/json'
        }
        
        payload = {
            "model": "llama3-8b-8192",
            "messages": [
                {
                    "role": "system", 
                    "content": "You are an expert technical interviewer. Generate clear, practical multiple-choice questions with exactly 4 options each. Always follow the exact format requested."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            "max_tokens": 4000,
            "temperature": 0.7
        }
        
        response = requests.post(GROQ_API_URL, headers=headers, json=payload)
        
        if response.status_code != 200:
            raise Exception(f"Groq API error: {response.status_code} - {response.text}")
        
        response_data = response.json()
        questions_text = response_data['choices'][0]['message']['content']
        
        if not questions_text:
            raise Exception("No content received from Groq API")
        
        # Parse MCQ questions with improved logic
        questions = []
        lines = questions_text.strip().split('\n')
        current_question = None
        options = []
        correct_answer = None
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
            
            # Match question patterns more flexibly
            if (line.startswith('Q') and ':' in line) or (line.startswith('**Q') and '**' in line):
                # Save previous question if valid
                if current_question and len(options) == 4 and correct_answer is not None:
                    questions.append({
                        'question': current_question,
                        'options': options,
                        'correct': correct_answer
                    })
                
                # Extract question text
                if line.startswith('**Q'):
                    # Handle **Q1:** format
                    current_question = line.split('**', 2)[-1].strip()
                    if current_question.startswith(':'):
                        current_question = current_question[1:].strip()
                else:
                    # Handle Q1: format
                    current_question = line.split(':', 1)[1].strip()
                
                options = []
                correct_answer = None
                
            elif line.startswith(('A)', 'B)', 'C)', 'D)', 'a)', 'b)', 'c)', 'd)')):
                # Handle both uppercase and lowercase options
                option_text = line[2:].strip()
                # Remove any markdown formatting
                option_text = option_text.replace('**', '').replace('*', '')
                options.append(option_text)
                
            elif any(keyword in line.lower() for keyword in ['correct:', 'answer:', 'correct answer:']):
                # Handle various correct answer formats
                answer_part = line.lower()
                if 'correct:' in answer_part:
                    correct_letter = line.split(':', 1)[1].strip().upper()
                elif 'answer:' in answer_part:
                    correct_letter = line.split(':', 1)[1].strip().upper()
                
                # Extract just the letter
                for char in correct_letter:
                    if char in ['A', 'B', 'C', 'D']:
                        correct_answer = ord(char) - ord('A')
                        break
        
        # Add the last question
        if current_question and len(options) == 4 and correct_answer is not None:
            questions.append({
                'question': current_question,
                'options': options,
                'correct': correct_answer
            })
        
        # If parsing failed, try alternative parsing method
        if len(questions) == 0:
            # Try to extract questions using a different approach
            question_blocks = questions_text.split('Q')[1:]  # Split by Q and ignore first empty part
            
            for i, block in enumerate(question_blocks):
                if i >= 10:  # Limit to 10 questions
                    break
                    
                lines = block.strip().split('\n')
                if len(lines) < 5:  # Need at least question + 4 options
                    continue
                
                # First line should be the question
                question_line = lines[0]
                if question_line.startswith(str(i+1)):
                    question_text = question_line[1:].strip()
                    if question_text.startswith(':'):
                        question_text = question_text[1:].strip()
                else:
                    question_text = question_line.strip()
                
                # Extract options
                block_options = []
                block_correct = None
                
                for line in lines[1:]:
                    line = line.strip()
                    if line.startswith(('A)', 'B)', 'C)', 'D)', 'a)', 'b)', 'c)', 'd)')):
                        option_text = line[2:].strip().replace('**', '').replace('*', '')
                        block_options.append(option_text)
                    elif any(keyword in line.lower() for keyword in ['correct:', 'answer:']):
                        for char in line.upper():
                            if char in ['A', 'B', 'C', 'D']:
                                block_correct = ord(char) - ord('A')
                                break
                
                if len(block_options) == 4 and block_correct is not None:
                    questions.append({
                        'question': question_text,
                        'options': block_options,
                        'correct': block_correct
                    })
        
        # Ensure we have exactly 10 questions
        questions = questions[:10]
        
        if len(questions) == 0:
            raise Exception("Failed to parse MCQ questions from response")
        
        return jsonify({
            'success': True,
            'questions': questions,
            'domain': domain
        }), 200
        
    except Exception as e:
        print(f"Error generating AI MCQ questions with Groq: {e}")
        return jsonify({
            'success': False,
            'message': f'Failed to generate questions: {str(e)}'
        }), 500

# File serving routes

@app.route('/styles/<path:filename>')
def serve_styles(filename):
    """Serve CSS files"""
    return send_from_directory('styles', filename)

@app.route('/scripts/<path:filename>')
def serve_scripts(filename):
    """Serve JavaScript files"""
    return send_from_directory('scripts', filename)

@app.route('/assets/<path:filename>')
def serve_assets(filename):
    """Serve image and other asset files"""
    return send_from_directory('assets', filename)

# Error handlers

@app.errorhandler(404)
def page_not_found(error):
    """Handle 404 errors by showing home page"""
    return render_template('index.html'), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        'success': False,
        'message': 'Internal server error'
    }), 500

# Configuration
app.template_folder = '.'
app.static_folder = '.'

# Add sessions route
@app.route('/sessions')
def sessions_page():
    """Sessions page - only accessible when logged in"""
    if not is_user_logged_in():
        return redirect(url_for('login_page'))
    
    return render_template('sessions.html')

# Add profile route
@app.route('/profile')
def profile_page():
    """Profile page - only accessible when logged in"""
    if not is_user_logged_in():
        return redirect(url_for('login_page'))
    
    user = get_current_user()
    return render_template('profile.html', user=user)

# Run the application
if __name__ == '__main__':
    # Create a demo user for testing
    users['demo@example.com'] = {
        'firstName': 'Demo',
        'lastName': 'User',
        'email': 'demo@example.com',
        'password': hash_password('password123'),
        'created_at': datetime.now().isoformat()
    }
    
    print("🚀 Interview Assistant App Starting...")
    print("📧 Demo user: demo@example.com")
    print("🔐 Demo password: password123")
    print("🌐 Server running on http://0.0.0.0:5000")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
