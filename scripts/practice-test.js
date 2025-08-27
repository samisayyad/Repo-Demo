
// Practice Test Manager
class PracticeTestManager {
    constructor() {
        this.domain = this.getDomainFromUrl();
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        
        if (this.domain) {
            this.init();
        } else {
            console.error('Domain not defined');
            window.location.href = '/practice';
        }
    }

    getDomainFromUrl() {
        const path = window.location.pathname;
        const match = path.match(/\/practice\/(.+)/);
        return match ? match[1] : null;
    }

    async init() {
        try {
            await this.loadQuestions();
            this.setupUI();
            this.displayCurrentQuestion();
        } catch (error) {
            console.error('Failed to initialize practice test:', error);
            alert('Failed to load questions. Please try again.');
            window.location.href = '/practice';
        }
    }

    async loadQuestions() {
        try {
            const response = await fetch(`/api/practice/${this.domain}/questions`);
            const data = await response.json();

            if (data.success) {
                this.questions = data.questions;
                this.userAnswers = new Array(this.questions.length).fill(null);
                console.log(`Loaded ${this.questions.length} questions for ${this.domain}`);
            } else {
                throw new Error(data.message || 'Failed to load questions');
            }
        } catch (error) {
            console.error('Error loading questions:', error);
            throw error;
        }
    }

    setupUI() {
        // Set domain title
        const domainTitle = document.getElementById('domainTitle');
        if (domainTitle) {
            domainTitle.textContent = this.formatDomainName(this.domain);
        }

        // Set total questions
        const totalQuestions = document.getElementById('totalQuestions');
        if (totalQuestions) {
            totalQuestions.textContent = this.questions.length;
        }

        // Setup navigation
        this.setupNavigation();
    }

    formatDomainName(domain) {
        return domain.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    setupNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousQuestion());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }

        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.submitTest());
        }
    }

    displayCurrentQuestion() {
        if (!this.questions.length) return;

        const question = this.questions[this.currentQuestionIndex];
        
        // Update question number
        const currentQuestionNum = document.getElementById('currentQuestion');
        if (currentQuestionNum) {
            currentQuestionNum.textContent = this.currentQuestionIndex + 1;
        }

        // Update question text
        const questionText = document.getElementById('questionText');
        if (questionText) {
            questionText.textContent = question.question;
        }

        // Update options
        const optionsContainer = document.getElementById('optionsContainer');
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option-item';
                
                const isSelected = this.userAnswers[this.currentQuestionIndex] === index;
                
                optionElement.innerHTML = `
                    <input type="radio" 
                           id="option${index}" 
                           name="question" 
                           value="${index}"
                           ${isSelected ? 'checked' : ''}>
                    <label for="option${index}" class="option-label">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </label>
                `;

                // Add event listener
                const radio = optionElement.querySelector('input[type="radio"]');
                radio.addEventListener('change', () => {
                    this.userAnswers[this.currentQuestionIndex] = index;
                    this.updateNavigation();
                });

                optionsContainer.appendChild(optionElement);
            });
        }

        this.updateNavigation();
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        // Update previous button
        if (prevBtn) {
            prevBtn.style.display = this.currentQuestionIndex > 0 ? 'inline-block' : 'none';
        }

        // Update next/submit buttons
        const isLastQuestion = this.currentQuestionIndex === this.questions.length - 1;
        
        if (nextBtn) {
            nextBtn.style.display = isLastQuestion ? 'none' : 'inline-block';
        }

        if (submitBtn) {
            submitBtn.style.display = isLastQuestion ? 'inline-block' : 'none';
        }

        // Update progress bar
        this.updateProgressBar();
    }

    updateProgressBar() {
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
            progressBar.style.width = `${progress}%`;
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayCurrentQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayCurrentQuestion();
        }
    }

    

    async submitTest() {
        try {
            // Confirm submission
            const unanswered = this.userAnswers.filter(answer => answer === null).length;
            if (unanswered > 0) {
                const confirm = window.confirm(`You have ${unanswered} unanswered questions. Do you want to submit anyway?`);
                if (!confirm) return;
            }

            

            // Submit to backend
            const response = await fetch('/api/practice/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    domain: this.domain,
                    answers: this.userAnswers
                })
            });

            const data = await response.json();

            if (data.success) {
                this.displayResults(data.result);
            } else {
                throw new Error(data.message || 'Failed to submit test');
            }
        } catch (error) {
            console.error('Error submitting test:', error);
            alert('Failed to submit test. Please try again.');
        }
    }

    displayResults(result) {
        // Hide test container
        const testContainer = document.querySelector('.test-container');
        if (testContainer) {
            testContainer.style.display = 'none';
        }

        // Show results container
        let resultsContainer = document.getElementById('resultsContainer');
        if (!resultsContainer) {
            resultsContainer = document.createElement('div');
            resultsContainer.id = 'resultsContainer';
            resultsContainer.className = 'results-container';
            document.querySelector('.practice-test-container').appendChild(resultsContainer);
        }

        const statusClass = result.passed ? 'success' : 'warning';
        const statusMessage = result.passed ? 'Congratulations! You passed!' : 'Keep practicing to improve!';

        resultsContainer.innerHTML = `
            <div class="results-header">
                <div class="score-circle ${statusClass}">
                    <span class="score-percentage">${result.percentage}%</span>
                </div>
                <h2 class="results-title">${statusMessage}</h2>
                <p class="results-summary">
                    You answered ${result.correct} out of ${result.total} questions correctly.
                </p>
            </div>
            
            <div class="results-details">
                <div class="result-stats">
                    <div class="stat-item">
                        <span class="stat-label">Score:</span>
                        <span class="stat-value ${statusClass}">${result.percentage}%</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Correct:</span>
                        <span class="stat-value">${result.correct}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Total:</span>
                        <span class="stat-value">${result.total}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Domain:</span>
                        <span class="stat-value">${this.formatDomainName(result.domain)}</span>
                    </div>
                </div>
            </div>
            
            <div class="results-actions">
                <button class="btn btn-primary" onclick="window.location.href='/practice'">
                    <i class="fas fa-arrow-left"></i> Back to Practice
                </button>
                <button class="btn btn-secondary" onclick="window.location.reload()">
                    <i class="fas fa-redo"></i> Retake Test
                </button>
            </div>
        `;

        resultsContainer.style.display = 'block';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Practice test page loaded');
    window.practiceTestManager = new PracticeTestManager();
});
