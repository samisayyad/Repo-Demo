
// Simple Authentication Handler
class AuthManager {
    constructor() {
        this.isInitialized = false;
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        if (this.isInitialized) return;
        this.isInitialized = true;
        
        this.setupForms();
        this.setupPasswordToggles();
        console.log('Auth manager initialized');
    }

    // Setup form submission handlers
    setupForms() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
            console.log('Login form event listener attached');
        }

        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
            console.log('Signup form event listener attached');
        }
    }

    // Setup password visibility toggle buttons
    setupPasswordToggles() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.password-toggle')) {
                e.preventDefault();
                const button = e.target.closest('.password-toggle');
                const input = button.parentElement.querySelector('.form-input');
                const icon = button.querySelector('i');

                if (input.type === 'password') {
                    input.type = 'text';
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                } else {
                    input.type = 'password';
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                }
            }
        });
    }

    // Handle login form submission
    async handleLogin(e) {
        e.preventDefault();
        e.stopPropagation();

        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');

        // Get form values directly
        const email = form.querySelector('#email').value.trim();
        const password = form.querySelector('#password').value;
        const remember = form.querySelector('#remember') ? form.querySelector('#remember').checked : false;

        console.log('Login attempt:', { email, hasPassword: !!password, remember });

        // Basic validation
        if (!email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        // Show loading state
        this.showLoading(submitBtn, true);

        // Prepare login data
        const loginData = {
            email: email,
            password: password,
            remember: remember
        };

        try {
            // Send login request to server
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(loginData)
            });

            const data = await response.json();
            console.log('Login response:', data);

            if (data.success) {
                this.showMessage('Login successful! Redirecting...', 'success');
                // Redirect to dashboard after 1 second
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1000);
            } else {
                this.showMessage(data.message || 'Login failed', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showMessage('Network error. Please try again.', 'error');
        } finally {
            this.showLoading(submitBtn, false);
        }
    }

    // Handle signup form submission
    async handleSignup(e) {
        e.preventDefault();
        e.stopPropagation();

        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');

        // Get form values directly
        const firstName = form.querySelector('#firstName').value.trim();
        const lastName = form.querySelector('#lastName').value.trim();
        const email = form.querySelector('#email').value.trim();
        const password = form.querySelector('#password').value;

        console.log('Signup attempt:', { firstName, lastName, email, hasPassword: !!password });

        // Basic validation
        if (!firstName || !lastName || !email || !password) {
            this.showMessage('Please fill in all fields', 'error');
            return;
        }

        if (password.length < 8) {
            this.showMessage('Password must be at least 8 characters long', 'error');
            return;
        }

        // Show loading state
        this.showLoading(submitBtn, true);

        // Prepare signup data
        const signupData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        };

        try {
            // Send signup request to server
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(signupData)
            });

            const data = await response.json();
            console.log('Signup response:', data);

            if (data.success) {
                this.showMessage('Account created successfully! Redirecting to login...', 'success');
                // Redirect to login page after 1.5 seconds
                setTimeout(() => {
                    window.location.href = '/login';
                }, 1500);
            } else {
                this.showMessage(data.message || 'Signup failed', 'error');
            }
        } catch (error) {
            console.error('Signup error:', error);
            this.showMessage('Network error. Please try again.', 'error');
        } finally {
            this.showLoading(submitBtn, false);
        }
    }

    // Show loading spinner on button
    showLoading(button, isLoading) {
        const btnText = button.querySelector('.btn-text');
        const btnLoader = button.querySelector('.btn-loader');

        if (isLoading) {
            if (btnText) btnText.style.display = 'none';
            if (btnLoader) btnLoader.style.display = 'flex';
            button.disabled = true;
        } else {
            if (btnText) btnText.style.display = 'block';
            if (btnLoader) btnLoader.style.display = 'none';
            button.disabled = false;
        }
    }

    // Show message to user
    showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.getElementById('authMessage');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message element
        const messageElement = document.createElement('div');
        messageElement.id = 'authMessage';
        messageElement.className = `auth-message ${type}`;
        messageElement.textContent = message;
        messageElement.style.cssText = `
            padding: 12px 16px;
            margin-bottom: 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            display: block;
            ${type === 'error' ? 'background-color: #fee2e2; color: #dc2626; border: 1px solid #fecaca;' : ''}
            ${type === 'success' ? 'background-color: #dcfce7; color: #16a34a; border: 1px solid #bbf7d0;' : ''}
        `;

        const form = document.querySelector('.form');
        if (form) {
            form.insertBefore(messageElement, form.firstChild);
        }

        // Auto-hide success messages after 3 seconds
        if (type === 'success') {
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, 3000);
        }
    }
}

// Initialize authentication when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing authentication...');
    if (!window.authManager) {
        window.authManager = new AuthManager();
    }
});

// Fallback initialization
if (document.readyState !== 'loading') {
    console.log('Document already loaded, initializing auth...');
    if (!window.authManager) {
        window.authManager = new AuthManager();
    }
}

// Export for global access
window.AuthManager = AuthManager;
