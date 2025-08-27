// Practice Domains Manager
class PracticeManager {
    constructor() {
        this.domains = [];
        this.init();
    }

    async init() {
        try {
            await this.loadDomains();
            this.renderDomains();
        } catch (error) {
            console.error('Error initializing practice manager:', error);
            this.showError('Failed to load practice domains. Please try again.');
        }
    }

    async loadDomains() {
        const response = await fetch('/api/practice/domains');
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || 'Failed to load domains');
        }

        this.domains = data.domains;
    }

    renderDomains() {
        const loadingState = document.getElementById('loadingState');
        const domainsGrid = document.getElementById('domainsGrid');

        loadingState.style.display = 'none';
        domainsGrid.style.display = 'grid';

        // Create AI Questions card HTML
        const aiQuestionsCard = `
            <div class="domain-card ai-questions-card" onclick="window.location.href='/ai_questions'">
                <div class="domain-header">
                    <h3 class="domain-title">
                        <i class="fas fa-robot ai-icon"></i>
                        AI Generated Questions
                    </h3>
                </div>
                <p class="domain-description">Generate personalized interview questions using AI for any technical domain. Perfect for dynamic practice sessions.</p>
                <div class="domain-meta">
                    <span class="question-count">AI Powered</span>
                    <button class="start-button ai-button" onclick="event.stopPropagation(); window.location.href='/ai_questions'">
                        Generate Questions
                        <i class="fas fa-magic"></i>
                    </button>
                </div>
            </div>
        `;

        // Create regular domain cards HTML
        const domainCardsHTML = this.domains.map(domain => `
            <div class="domain-card" onclick="this.startPractice('${domain.id}')">
                <div class="domain-header">
                    <h3 class="domain-title">${domain.name}</h3>
                </div>
                <p class="domain-description">${domain.description}</p>
                <div class="domain-meta">
                    <span class="question-count">${domain.questions} Questions</span>
                    <button class="start-button" onclick="event.stopPropagation(); window.location.href='/practice/${domain.id}'">
                        Start Practice
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `).join('');

        // Combine AI questions card with regular domain cards
        domainsGrid.innerHTML = aiQuestionsCard + domainCardsHTML;

        // Add click handlers for regular domain cards (skip the first AI card)
        const domainCards = domainsGrid.querySelectorAll('.domain-card:not(.ai-questions-card)');
        domainCards.forEach((card, index) => {
            card.addEventListener('click', () => {
                window.location.href = `/practice/${this.domains[index].id}`;
            });
        });
    }

    showError(message) {
        const loadingState = document.getElementById('loadingState');
        loadingState.innerHTML = `
            <div class="error-state">
                <i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: var(--error-color); margin-bottom: 1rem;"></i>
                <p style="color: var(--error-color);">${message}</p>
                <button class="btn btn-primary" onclick="window.location.reload()">
                    <i class="fas fa-redo"></i>
                    Try Again
                </button>
            </div>
        `;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.practiceManager = new PracticeManager();
    console.log('Practice domains page initialized');
});