
// Simple Dashboard Manager
class DashboardManager {
    constructor() {
        this.setupUserMenu();
        this.loadUserInfo();
        this.setupLogout();
    }

    // Setup user dropdown menu
    setupUserMenu() {
        const userAvatar = document.querySelector('.user-avatar');
        const userDropdown = document.querySelector('.user-dropdown');

        if (userAvatar && userDropdown) {
            userAvatar.addEventListener('click', () => {
                // Toggle dropdown visibility
                userDropdown.classList.toggle('active');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!userAvatar.contains(e.target)) {
                    userDropdown.classList.remove('active');
                }
            });
        }
    }

    // Load current user information
    async loadUserInfo() {
        try {
            const response = await fetch('/api/user');
            const data = await response.json();

            if (data.success) {
                // Update welcome message
                const welcomeTitle = document.querySelector('.welcome-title');
                if (welcomeTitle) {
                    welcomeTitle.textContent = `Welcome back, ${data.user.firstName}!`;
                }

                // Update user avatar
                const userAvatar = document.querySelector('.user-avatar');
                if (userAvatar) {
                    userAvatar.innerHTML = `
                        <span>${data.user.firstName} ${data.user.lastName}</span>
                        <i class="fas fa-chevron-down"></i>
                    `;
                }
            } else {
                // Redirect to login if not authenticated
                window.location.href = '/login';
            }
        } catch (error) {
            console.error('Error loading user info:', error);
            window.location.href = '/login';
        }
    }

    // Setup logout functionality
    setupLogout() {
        const logoutBtn = document.querySelector('.logout-btn');
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                
                try {
                    const response = await fetch('/api/logout', {
                        method: 'POST'
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        // Redirect to home page
                        window.location.href = '/';
                    } else {
                        alert('Logout failed. Please try again.');
                    }
                } catch (error) {
                    console.error('Logout error:', error);
                    alert('Logout failed. Please try again.');
                }
            });
        }
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.dashboardManager = new DashboardManager();
    console.log('Dashboard initialized');
});
