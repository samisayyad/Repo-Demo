// Authentication JavaScript Module
class AuthManager {
    constructor() {
        this.currentForm = null;
        this.validators = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadUserPreferences();
    }

    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            // Password toggle functionality
            this.setupPasswordToggles();
            
            // Form submission handlers
            this.setupFormHandlers();
            
            // Real-time validation
            this.setupRealTimeValidation();
            
            // Animation triggers
            this.triggerAnimations();
        });
    }

    setupPasswordToggles() {
        const toggleButtons = document.querySelectorAll('.password-toggle');
        
        toggleButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const input = button.closest('.input-wrapper').querySelector('input');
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
            });
        });
    }

    setupFormHandlers() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleLogin(e);
                return false;
            });
        }

        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.handleSignup(e);
                return false;
            });
        }
    }

    setupRealTimeValidation() {
        const inputs = document.querySelectorAll('.form-input');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearErrors(input));
            
            // Special handling for password strength
            if (input.id === 'password') {
                input.addEventListener('input', () => this.updatePasswordStrength(input.value));
            }
            
            // Special handling for confirm password
            if (input.id === 'confirmPassword') {
                input.addEventListener('input', () => this.validatePasswordMatch());
            }
        });
    }

    validateField(input) {
        const value = input.value.trim();
        const fieldName = input.id;
        let isValid = true;
        let errorMessage = '';

        // Clear previous errors
        this.clearErrors(input);

        switch (fieldName) {
            case 'firstName':
            case 'lastName':
                if (!value) {
                    errorMessage = 'This field is required';
                    isValid = false;
                } else if (value.length < 2) {
                    errorMessage = 'Must be at least 2 characters';
                    isValid = false;
                } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                    errorMessage = 'Only letters and spaces allowed';
                    isValid = false;
                }
                break;

            case 'email':
                if (!value) {
                    errorMessage = 'Email is required';
                    isValid = false;
                } else if (!this.isValidEmail(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;

            case 'password':
                if (!value) {
                    errorMessage = 'Password is required';
                    isValid = false;
                } else {
                    const strength = this.getPasswordStrength(value);
                    if (strength < 2) {
                        errorMessage = 'Password is too weak';
                        isValid = false;
                    }
                }
                break;

            case 'confirmPassword':
                const password = document.getElementById('password')?.value;
                if (!value) {
                    errorMessage = 'Please confirm your password';
                    isValid = false;
                } else if (value !== password) {
                    errorMessage = 'Passwords do not match';
                    isValid = false;
                }
                break;
        }

        if (!isValid) {
            this.showError(input, errorMessage);
        } else {
            this.showSuccess(input);
        }

        return isValid;
    }

    validatePasswordMatch() {
        const password = document.getElementById('password')?.value;
        const confirmPassword = document.getElementById('confirmPassword');
        
        if (confirmPassword && confirmPassword.value && password !== confirmPassword.value) {
            this.showError(confirmPassword, 'Passwords do not match');
            return false;
        } else if (confirmPassword && confirmPassword.value) {
            this.showSuccess(confirmPassword);
            return true;
        }
        
        return true;
    }

    updatePasswordStrength(password) {
        const strengthIndicator = document.getElementById('passwordStrength');
        if (!strengthIndicator) return;

        const strengthFill = strengthIndicator.querySelector('.strength-fill');
        const strengthText = strengthIndicator.querySelector('.strength-text');
        
        const strength = this.getPasswordStrength(password);
        const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        const strengthClasses = ['very-weak', 'weak', 'fair', 'good', 'strong'];
        
        // Remove all strength classes
        strengthFill.classList.remove('weak', 'fair', 'good', 'strong');
        
        if (password.length > 0) {
            strengthFill.classList.add(strengthClasses[strength]);
            strengthText.textContent = strengthLabels[strength];
        } else {
            strengthText.textContent = 'Password strength';
        }
    }

    getPasswordStrength(password) {
        let score = 0;
        
        // Length check
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        
        // Character variety checks
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        // Bonus for length
        if (password.length >= 16) score++;
        
        return Math.min(4, Math.floor(score / 2));
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showError(input, message) {
        input.classList.add('error');
        input.classList.remove('success');
        
        const errorElement = document.getElementById(input.id + 'Error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    showSuccess(input) {
        input.classList.add('success');
        input.classList.remove('error');
        
        const errorElement = document.getElementById(input.id + 'Error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    clearErrors(input) {
        input.classList.remove('error', 'success');
        
        const errorElement = document.getElementById(input.id + 'Error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('.form-input');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        // Check terms agreement for signup
        if (form.id === 'signupForm') {
            const termsCheckbox = document.getElementById('terms');
            if (!termsCheckbox.checked) {
                const termsError = document.getElementById('termsError');
                if (termsError) {
                    termsError.textContent = 'You must agree to the terms and conditions';
                }
                isValid = false;
            }
        }
        
        return isValid;
    }

    async handleLogin(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const form = e.target;
        if (!this.validateForm(form)) {
            return;
        }
        
        const email = form.email.value.trim();
        const password = form.password.value;
        const remember = form.remember.checked;
        
        this.setLoadingState(form, true);
        
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }
            
            // Store user preferences
            if (remember) {
                this.saveUserPreferences({ email, remember: true });
            }
            
            // Store authentication status
            this.setAuthStatus(true, data.user);
            
            this.showSuccess(form, 'Login successful! Redirecting...');
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.replace('/dashboard');
            }, 1500);
            
        } catch (error) {
            this.showFormError(form, error.message || 'Invalid email or password. Please try again.');
        } finally {
            this.setLoadingState(form, false);
        }
    }

    async handleSignup(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const form = e.target;
        if (!this.validateForm(form)) {
            return;
        }
        
        const formData = {
            firstName: form.firstName.value.trim(),
            lastName: form.lastName.value.trim(),
            email: form.email.value.trim(),
            password: form.password.value
        };
        
        this.setLoadingState(form, true);
        
        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.error || 'Signup failed');
            }
            
            this.showSuccess(form, 'Account created successfully! Please sign in to continue...');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.replace('/login');
            }, 1500);
            
        } catch (error) {
            this.showFormError(form, error.message || 'Failed to create account. Please try again.');
        } finally {
            this.setLoadingState(form, false);
        }
    }

    setLoadingState(form, loading) {
        const submitButton = form.querySelector('button[type="submit"]');
        const buttonText = submitButton.querySelector('.btn-text');
        const buttonLoader = submitButton.querySelector('.btn-loader');
        
        if (loading) {
            submitButton.disabled = true;
            buttonText.style.opacity = '0';
            buttonLoader.style.display = 'block';
        } else {
            submitButton.disabled = false;
            buttonText.style.opacity = '1';
            buttonLoader.style.display = 'none';
        }
    }

    showFormError(form, message) {
        // Create or update error message at top of form
        let errorDiv = form.querySelector('.form-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'form-error';
            form.insertBefore(errorDiv, form.firstChild);
        }
        
        errorDiv.innerHTML = `
            <div style="background: #fef2f2; color: #dc2626; padding: 12px; border-radius: 8px; border: 1px solid #fecaca; margin-bottom: 16px;">
                <i class="fas fa-exclamation-circle" style="margin-right: 8px;"></i>
                ${message}
            </div>
        `;
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv && errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    showSuccess(form, message) {
        // Create or update success message at top of form
        let successDiv = form.querySelector('.form-success');
        if (!successDiv) {
            successDiv = document.createElement('div');
            successDiv.className = 'form-success';
            form.insertBefore(successDiv, form.firstChild);
        }
        
        successDiv.innerHTML = `
            <div style="background: #f0fdf4; color: #16a34a; padding: 12px; border-radius: 8px; border: 1px solid #bbf7d0; margin-bottom: 16px;">
                <i class="fas fa-check-circle" style="margin-right: 8px;"></i>
                ${message}
            </div>
        `;
    }

    simulateApiCall(delay = 1000) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 90% success rate
                if (Math.random() > 0.1) {
                    resolve({ success: true });
                } else {
                    reject(new Error('API Error'));
                }
            }, delay);
        });
    }

    saveUserPreferences(preferences) {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
    }

    loadUserPreferences() {
        try {
            const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
            
            // Pre-fill email if remembered
            if (preferences.email && preferences.remember) {
                const emailInput = document.getElementById('email');
                const rememberCheckbox = document.getElementById('remember');
                
                if (emailInput) emailInput.value = preferences.email;
                if (rememberCheckbox) rememberCheckbox.checked = true;
            }
        } catch (error) {
            console.warn('Failed to load user preferences:', error);
        }
    }

    setAuthStatus(isAuthenticated, userData = null) {
        if (isAuthenticated) {
            sessionStorage.setItem('authStatus', 'authenticated');
            if (userData) {
                sessionStorage.setItem('userData', JSON.stringify(userData));
            }
        } else {
            sessionStorage.removeItem('authStatus');
            sessionStorage.removeItem('userData');
        }
    }

    isAuthenticated() {
        return sessionStorage.getItem('authStatus') === 'authenticated';
    }

    getUserData() {
        try {
            return JSON.parse(sessionStorage.getItem('userData') || 'null');
        } catch (error) {
            return null;
        }
    }

    triggerAnimations() {
        // Trigger entrance animations
        const animatedElements = document.querySelectorAll('.auth-form, .sidebar-content');
        
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    logout() {
        this.setAuthStatus(false);
        localStorage.removeItem('userPreferences');
        window.location.href = 'login.html';
    }
}

// Global initialization function
function initializeAuth(formType) {
    window.authManager = new AuthManager();
    window.authManager.currentForm = formType;
}

// Social login handlers (placeholder)
function handleGoogleLogin() {
    // In a real implementation, this would integrate with Google OAuth
    alert('Google login would be implemented here with OAuth integration');
}

// Add event listeners for social login buttons
document.addEventListener('DOMContentLoaded', function() {
    const googleButtons = document.querySelectorAll('.btn-social');
    googleButtons.forEach(button => {
        button.addEventListener('click', handleGoogleLogin);
    });
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuthManager, initializeAuth };
}
