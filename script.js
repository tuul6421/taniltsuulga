// Animate elements when they come into view
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-in').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
};

// Form handling
const handleForm = () => {
    const form = document.querySelector('.contact-form');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const sendButton = document.getElementById('sendButton');

    const validateEmail = (email) => {
        return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    const handleInput = () => {
        const isValid = validateEmail(emailInput.value) && messageInput.value.trim().length > 0;
        sendButton.disabled = !isValid;
        sendButton.style.opacity = isValid ? '1' : '0.6';
    };

    emailInput.addEventListener('input', handleInput);
    messageInput.addEventListener('input', handleInput);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animation for button
        sendButton.textContent = 'Илгээгдлээ!';
        sendButton.style.background = '#10B981';
        
        // Reset form after delay
        setTimeout(() => {
            emailInput.value = '';
            messageInput.value = '';
            sendButton.textContent = 'Илгээх';
            sendButton.style.background = '';
            handleInput();
        }, 2000);
    });
};

// Smooth scroll for navigation
const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
};

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    observeElements();
    handleForm();
    smoothScroll();
    
    // Initial button state
    document.getElementById('sendButton').disabled = true;
});