// Quiz Application JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize quiz functionality
    initializeQuiz();
    
    // Initialize flash message auto-hide
    initializeFlashMessages();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
});

function initializeQuiz() {
    const options = document.querySelectorAll('.option-input');
    const submitBtn = document.querySelector('.submit-btn');
    const quizForm = document.querySelector('.quiz-form');
    
    if (options.length > 0 && submitBtn) {
        options.forEach(option => {
            option.addEventListener('change', function() {
                if (this.checked) {
                    submitBtn.disabled = false;
                    submitBtn.classList.add('enabled');
                    
                    // Add visual feedback
                    options.forEach(opt => {
                        opt.closest('.option-label').classList.remove('selected');
                    });
                    this.closest('.option-label').classList.add('selected');
                }
            });
        });
    }
    
    // Add loading state to form submission
    if (quizForm) {
        quizForm.addEventListener('submit', function(e) {
            if (submitBtn && !submitBtn.disabled) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
                
                // Add a small delay to show loading state
                setTimeout(() => {
                    // Form will submit normally
                }, 500);
            }
        });
    }
}

function initializeFlashMessages() {
    const flashMessages = document.querySelectorAll('.flash-message');
    
    flashMessages.forEach(message => {
        // Auto-hide flash messages after 5 seconds
        setTimeout(() => {
            message.style.opacity = '0';
            message.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                message.remove();
            }, 300);
        }, 5000);
        
        // Add close button functionality
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '×';
        closeBtn.className = 'flash-close';
        closeBtn.style.cssText = `
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: inherit;
            opacity: 0.7;
        `;
        
        closeBtn.addEventListener('click', () => {
            message.style.opacity = '0';
            message.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                message.remove();
            }, 300);
        });
        
        message.style.position = 'relative';
        message.appendChild(closeBtn);
    });
}

function initializeSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Progress bar animation
function animateProgressBar() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        const width = progressFill.style.width;
        progressFill.style.width = '0%';
        setTimeout(() => {
            progressFill.style.width = width;
        }, 100);
    }
}

// Add loading states to buttons
function addLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    
    return function removeLoadingState() {
        button.innerHTML = originalText;
        button.disabled = false;
    };
}

// Form validation
function validateQuizForm() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    if (!selectedOption) {
        showNotification('Please select an answer before submitting.', 'error');
        return false;
    }
    return true;
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
        ${message}
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#fee' : '#f0fff4'};
        color: ${type === 'error' ? '#c53030' : '#2f855a'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add click animation to buttons
document.addEventListener('click', function(e) {
    if (e.target.matches('.start-btn, .submit-btn, .action-btn')) {
        const button = e.target;
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }
});

// Add hover effects to cards
document.addEventListener('mouseover', function(e) {
    if (e.target.matches('.info-card, .question-card, .answer-item')) {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.transition = 'transform 0.3s ease';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.matches('.info-card, .question-card, .answer-item')) {
        e.target.style.transform = '';
    }
});

// Keyboard navigation for quiz
document.addEventListener('keydown', function(e) {
    if (e.target.matches('.option-input')) {
        const options = Array.from(document.querySelectorAll('.option-input'));
        const currentIndex = options.indexOf(e.target);
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                if (currentIndex < options.length - 1) {
                    options[currentIndex + 1].focus();
                }
                break;
            case 'ArrowUp':
                e.preventDefault();
                if (currentIndex > 0) {
                    options[currentIndex - 1].focus();
                }
                break;
            case 'Enter':
                e.preventDefault();
                e.target.checked = true;
                e.target.dispatchEvent(new Event('change'));
                break;
        }
    }
});

// Add focus styles for accessibility
document.addEventListener('focusin', function(e) {
    if (e.target.matches('.option-input')) {
        e.target.closest('.option-label').style.outline = '2px solid #667eea';
        e.target.closest('.option-label').style.outlineOffset = '2px';
    }
});

document.addEventListener('focusout', function(e) {
    if (e.target.matches('.option-input')) {
        e.target.closest('.option-label').style.outline = '';
        e.target.closest('.option-label').style.outlineOffset = '';
    }
});

// Performance monitoring
function trackQuizPerformance() {
    const startTime = performance.now();
    
    window.addEventListener('beforeunload', function() {
        const endTime = performance.now();
        const timeSpent = Math.round((endTime - startTime) / 1000);
        console.log(`Time spent on quiz: ${timeSpent} seconds`);
    });
}

// Initialize performance tracking
trackQuizPerformance();
