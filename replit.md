# AI Interview Assistant

## Overview

An AI-powered interview preparation platform that provides real-time feedback on speech patterns, body language analysis, and includes an intelligent chatbot for interview guidance. The system helps users improve their interview skills through comprehensive AI-driven analysis and personalized coaching.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 26, 2025)

Migrated AI Questions from OpenAI to Groq API:
- Replaced OpenAI GPT-4 with Groq's llama3-8b-8192 model
- Updated API endpoint to https://api.groq.com/openai/v1/chat/completions
- Changed question generation from 10 to 5 questions per request
- Added GROQ_API_KEY environment variable for authentication
- Enhanced error handling for Groq API responses

Previous Implementation:
- New practice card "AI Generated Questions" with gradient design and animations
- Support for 6 technical domains: Software Engineering, Data Structures, Algorithms, Database Systems, Computer Networks, Operating Systems
- Professional UI with export functionality and responsive design
- Backend API endpoint /ai_questions with authentication protection

## System Architecture

### Frontend Architecture
- **Static Web Application**: Built with vanilla HTML, CSS, and JavaScript
- **Multi-page Structure**: Landing page, authentication (login/signup), and dashboard
- **Component-based CSS**: Uses CSS custom properties for consistent theming and maintainable styles
- **Authentication Module**: Client-side authentication manager with real-time validation and password management
- **Dashboard Interface**: Post-login dashboard with user management, feature overview, and progress tracking
- **Responsive Design**: Mobile-first approach with modern UI/UX principles

### Backend Architecture
- **Flask Web Framework**: Python-based backend for handling API routes and business logic
- **Route Structure**:
  - Landing page route (/)
  - Login page route (/login)
  - Signup page route (/signup)
  - Dashboard route (/dashboard) - requires authentication
- **API Endpoints**:
  - POST /api/signup - User registration with validation
  - POST /api/login - User authentication with session management
  - POST /api/logout - Session termination
  - GET /api/user - Current user information
  - GET /api/health - Server health check
  - GET /ai_questions - AI question generator page (authenticated)
  - POST /ai_questions - Generate AI interview questions using Groq API
- **Authentication System**: Session-based authentication with secure token generation
- **Data Storage**: In-memory storage for demo (includes demo user: demo@example.com / password123)
- **Security Features**: Password hashing, email validation, password strength checking

### AI Analysis Components
- **AI Question Generation**: Groq API integration using llama3-8b-8192 model for dynamic interview question creation
- **Speech Analysis**: Integration with Wav2Vec or DeepSpeech for real-time speech feedback
- **Body Language Analysis**: MediaPipe or OpenPose for posture and gesture detection
- **Natural Language Processing**: GPT or BERT models for content analysis and suggestions
- **Chatbot Intelligence**: GPT-3 or similar for conversational interview assistance

### Authentication System
- **Client-side Validation**: Real-time form validation with user feedback
- **Password Security**: Toggle visibility and strength validation
- **Session Management**: User preferences and state persistence
- **Form Handling**: Separate login and signup flows with validation
- **Authentication Flow**: Signup redirects to login, login redirects to dashboard
- **Session Protection**: Dashboard checks authentication status and redirects if needed

### User Interface Design
- **Modern Design System**: Clean, professional interface with consistent branding
- **Interactive Elements**: Smooth animations and transitions
- **Accessibility**: Font Awesome icons and semantic HTML structure
- **Feature Showcase**: Grid-based feature cards highlighting core capabilities
- **Dual Authentication Layout**: Split-screen design for login/signup pages
- **Dashboard Interface**: Professional dashboard with user menu, feature cards, and progress tracking
- **Enhanced Logo**: Custom SVG logo combining AI brain, microphone, speech bubble, and camera elements

## External Dependencies

### Frontend Dependencies
- **Google Fonts**: Inter font family for consistent typography
- **Font Awesome**: Icon library (v6.0.0) for UI elements and visual indicators
- **CDN Integration**: External resources loaded via CDN for optimal performance

### AI/ML Services (Planned Integration)
- **Speech Processing**: Wav2Vec2 or DeepSpeech for speech analysis
- **Computer Vision**: MediaPipe for body language and gesture recognition
- **Natural Language**: OpenAI GPT-3/4 or Hugging Face BERT for text analysis
- **Conversational AI**: Chatbot framework for interview assistance and tips

### Backend Services (Planned)
- **Flask Framework**: Python web framework for API development
- **Database**: Data persistence layer for user profiles and session history
- **Model Hosting**: AI model deployment and inference services
- **Authentication**: User management and session handling services