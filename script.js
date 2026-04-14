// ============================================
// PAGE FUNCTIONALITY
// ============================================

// Form Submission Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        phone: this.querySelector('input[type="tel"]').value,
        message: this.querySelector('textarea').value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    if (!isValidEmail(formData.email)) {
        alert('Por favor, digite um email válido.');
        return;
    }
    
    // Send form (placeholder - replace with actual API call)
    console.log('Form submitted:', formData);
    alert('Obrigado! Sua mensagem foi enviada. Responderemos em breve.');
    this.reset();
});

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Mobile Menu Toggle (if needed in future)
function setupMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth <= 768) {
        // Mobile menu implementation
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully');
    setupMobileMenu();
});

// Gallery Lightbox (placeholder for future implementation)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        console.log('Gallery item clicked');
        // Implement lightbox functionality here
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and other elements
document.querySelectorAll('.service-card, .testimonial-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// WhatsApp Integration
function sendWhatsAppMessage(message) {
    const phoneNumber = '971'; // Replace with actual number
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// Analytics placeholder
function trackPageView(pageName) {
    console.log(`Page view: ${pageName}`);
    // Implement analytics tracking here
}

// Page initialization
window.addEventListener('load', function() {
    trackPageView('home');
});
