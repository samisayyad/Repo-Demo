
class Navbar {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    async init() {
        await this.loadUserData();
        this.createNavbar();
        this.setupEventListeners();
    }

    async loadUserData() {
        try {
            const response = await fetch('/api/user');
            if (response.ok) {
                const data = await response.json();
                this.currentUser = data.user;
            }
        } catch (error) {
            console.log('User not authenticated');
        }
    }

    createNavbar() {
        const header = document.querySelector('header');
        if (!header) return;

        const currentPage = window.location.pathname;
        
        header.innerHTML = `
            <div class="header-content">
                <div class="logo-container">
                    <h1 class="brand-name">AI Interview Assistant</h1>
                </div>
                
                <nav class="main-nav">
                    <div class="nav-links">
                        <a href="/dashboard" class="nav-link ${currentPage === '/dashboard' ? 'active' : ''}">
                            <i class="fas fa-home"></i>
                            Dashboard
                        </a>
                        <a href="/practice" class="nav-link ${currentPage.startsWith('/practice') ? 'active' : ''}">
                            Practice
                        </a>
                    </div>
                    
                    ${this.currentUser ? `
                        <div class="user-menu">
                            <button class="user-menu-trigger" id="userMenuBtn">
                                <div class="user-avatar">
                                    <span class="user-initials">${this.getUserInitials()}</span>
                                </div>
                                <i class="fas fa-chevron-down"></i>
                            </button>
                            
                            <div class="user-dropdown" id="userDropdown">
                                <div class="dropdown-header">
                                    <div class="user-avatar-large">
                                        <span class="user-initials">${this.getUserInitials()}</span>
                                    </div>
                                    <div class="user-details">
                                        <div class="user-name">${this.currentUser.firstName} ${this.currentUser.lastName}</div>
                                        <div class="user-email">${this.currentUser.email}</div>
                                    </div>
                                </div>
                                <div class="dropdown-divider"></div>
                                <a href="#" class="dropdown-item">
                                    <i class="fas fa-user-circle"></i>
                                    Profile Settings
                                </a>
                                <a href="#" class="dropdown-item">
                                    <i class="fas fa-chart-line"></i>
                                    Performance
                                </a>
                                <a href="#" class="dropdown-item">
                                    <i class="fas fa-cog"></i>
                                    Preferences
                                </a>
                                <div class="dropdown-divider"></div>
                                <button class="dropdown-item logout-btn" id="logoutBtn">
                                    <i class="fas fa-sign-out-alt"></i>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    ` : `
                        <div class="auth-buttons">
                            <a href="/login" class="btn btn-outline">Sign In</a>
                            <a href="/signup" class="btn btn-primary">Get Started</a>
                        </div>
                    `}
                </nav>
            </div>
        `;
    }

    getUserInitials() {
        if (!this.currentUser) return 'U';
        const first = this.currentUser.firstName?.charAt(0) || '';
        const last = this.currentUser.lastName?.charAt(0) || '';
        return (first + last).toUpperCase();
    }

    setupEventListeners() {
        const userMenuBtn = document.getElementById('userMenuBtn');
        const userDropdown = document.getElementById('userDropdown');
        const logoutBtn = document.getElementById('logoutBtn');

        if (userMenuBtn && userDropdown) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                userDropdown.classList.toggle('show');
            });

            document.addEventListener('click', (e) => {
                if (!userMenuBtn.contains(e.target)) {
                    userDropdown.classList.remove('show');
                }
            });
        }

        if (logoutBtn) {
            logoutBtn.addEventListener('click', this.logout.bind(this));
        }
    }

    async logout() {
        try {
            await fetch('/api/logout', { method: 'POST' });
            window.location.href = '/';
        } catch (error) {
            console.error('Logout error:', error);
            window.location.href = '/';
        }
    }
}

// Initialize navbar
document.addEventListener('DOMContentLoaded', () => {
    new Navbar();
});
