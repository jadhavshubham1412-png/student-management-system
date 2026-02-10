// Student Management System - JavaScript
// Glassmorphism UI with Purple Theme

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎓 Student Management System Loaded');
    
    // Initialize animations
    initAnimations();
    
    // Add form validation
    initFormValidation();
    
    // Add interactive effects
    initInteractiveEffects();
});

// Confirm delete action
function confirmDelete(studentName) {
    return confirm(`Are you sure you want to delete ${studentName}?\n\nThis action cannot be undone.`);
}

// Initialize scroll animations
function initAnimations() {
    const cards = document.querySelectorAll('.glass-card, .student-card, .stat-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('.student-form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('.glass-input');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', function() {
                validateInput(this);
            });
            
            input.addEventListener('input', function() {
                if (this.classList.contains('invalid')) {
                    validateInput(this);
                }
            });
        });
        
        // Form submit validation
        form.addEventListener('submit', function(e) {
            let isValid = true;
            
            inputs.forEach(input => {
                if (!validateInput(input)) {
                    isValid = false;
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Please fill in all required fields correctly', 'error');
            }
        });
    });
}

// Validate individual input
function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    
    // Required field check
    if (input.hasAttribute('required') && !value) {
        isValid = false;
    }
    
    // Email validation
    if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
        }
    }
    
    // Age validation
    if (input.name === 'age' && value) {
        const age = parseInt(value);
        if (age < 16 || age > 100) {
            isValid = false;
        }
    }
    
    // Update input styling
    if (isValid) {
        input.classList.remove('invalid');
        input.style.borderColor = 'rgba(139, 92, 246, 0.5)';
    } else {
        input.classList.add('invalid');
        input.style.borderColor = '#EF4444';
    }
    
    return isValid;
}

// Interactive effects
function initInteractiveEffects() {
    // Add hover sound effect (optional)
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(0) scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
    });
    
    // Card tilt effect
    const cards = document.querySelectorAll('.student-card, .stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Auto-hide flash messages
    const flashMessages = document.querySelectorAll('.flash-message');
    flashMessages.forEach(message => {
        setTimeout(() => {
            message.style.animation = 'slideOut 0.5s ease-out forwards';
            setTimeout(() => {
                message.remove();
            }, 500);
        }, 5000);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `flash-message flash-${type}`;
    notification.innerHTML = `
        <span class="flash-icon">${type === 'success' ? '✓' : '⚠'}</span>
        <span class="flash-text">${message}</span>
        <button class="flash-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    const container = document.querySelector('.flash-container') || createFlashContainer();
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Create flash container if it doesn't exist
function createFlashContainer() {
    const container = document.createElement('div');
    container.className = 'flash-container';
    document.querySelector('.main-content').prepend(container);
    return container;
}

// Slide out animation for flash messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Add search functionality (if needed in future)
function searchStudents(query) {
    const cards = document.querySelectorAll('.student-card');
    const searchTerm = query.toLowerCase();
    
    cards.forEach(card => {
        const name = card.querySelector('.student-name').textContent.toLowerCase();
        const email = card.querySelector('.student-email').textContent.toLowerCase();
        const course = card.querySelector('.detail-value').textContent.toLowerCase();
        
        if (name.includes(searchTerm) || email.includes(searchTerm) || course.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Export functions for use in HTML
window.confirmDelete = confirmDelete;
window.searchStudents = searchStudents;
