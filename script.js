// Medical Cap Plus Website JavaScript

// DOM Elements
const emailDialog = document.getElementById('emailDialog');
const openDialogBtn = document.getElementById('openDialogBtn');
const floatingChatBtn = document.getElementById('floatingChatBtn');
const closeDialogBtn = document.querySelector('.close-dialog');
const emailForm = document.getElementById('emailForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');
const scrollToTopBtn = document.querySelector('.scroll-to-top');
const header = document.getElementById('header');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('nav ul');

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Smooth scrolling for anchor links
    setupSmoothScrolling();

    // Header scroll effects
    window.addEventListener('scroll', handleScroll);

    // Email dialog functionality
    openDialogBtn.addEventListener('click', openEmailDialog);
    floatingChatBtn.addEventListener('click', openEmailDialog);
    closeDialogBtn.addEventListener('click', closeEmailDialog);
    
    // Close dialog when clicking outside
    emailDialog.addEventListener('click', function(e) {
        if (e.target === emailDialog) {
            closeEmailDialog();
        }
    });

    // Form submission
    emailForm.addEventListener('submit', handleFormSubmission);

    // Scroll to top button
    scrollToTopBtn.addEventListener('click', scrollToTop);

    // Close mobile menu when clicking on links
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('show');
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('show');
            }
        });
    });
}

// Handle scroll events
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Header scroll effect
    if (scrollY > 50) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
    
    // Scroll to top button visibility
    if (scrollY > 300) {
        scrollToTopBtn.classList.add('active');
    } else {
        scrollToTopBtn.classList.remove('active');
    }
}

// Open email dialog
function openEmailDialog() {
    emailDialog.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form and message
    emailForm.reset();
    formMessage.className = 'form-message';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Envoyer';
    
    // Focus on first input
    setTimeout(() => {
        document.getElementById('name').focus();
    }, 300);
}

// Close email dialog
function closeEmailDialog() {
    emailDialog.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';
    
    // Get form data
    const formData = new FormData(emailForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Validate form data
    if (!validateFormData(data)) {
        showFormMessage('Veuillez remplir tous les champs requis.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer';
        return;
    }
    
    // Simulate email sending (replace with actual API call)
    EmailSending(data);
}

// Validate form data
function validateFormData(data) {
    return data.name && data.email && data.subject && data.message && isValidEmail(data.email);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simulate email sending
function EmailSending(data) {
    // In a real implementation, this would be an API call
    setTimeout(() => {
        console.log('Email data:', data);
        
        // Show success message
        showFormMessage(
            'Votre message a été envoyé avec succès! Nous vous répondrons dans les plus brefs délais.',
            'success'
        );
        
        // Reset form
        emailForm.reset();
        
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer';
        
        // Close dialog after 3 seconds
        setTimeout(() => {
            closeEmailDialog();
        }, 3000);
    }, 2000);

    const serviceID = 'service_ry4bk8e';
    const templateID = 'template_whb812l';

    emailjs.send(serviceID, templateID, data).then(()=>{
        alert('your email send sucessfully');
    })
}

// Show form message
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Initialize animations and observers
function initializeAnimations() {
    // Add staggered animation delays to trust items
    const trustItems = document.querySelectorAll('.trust-item');
    trustItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Setup intersection observer for product cards
    setupProductCardAnimations();
    
    // Setup gallery hover effects
    setupGalleryEffects();
}

// Setup product card animations on scroll
function setupProductCardAnimations() {
    const productCards = document.querySelectorAll('.product-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    productCards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
}

// Setup gallery effects
function setupGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Utility function to debounce scroll events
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

// Apply debouncing to scroll handler
const debouncedScrollHandler = debounce(handleScroll, 10);
window.removeEventListener('scroll', handleScroll);
window.addEventListener('scroll', debouncedScrollHandler);

// Keyboard accessibility
document.addEventListener('keydown', function(e) {
    // Close dialog with Escape key
    if (e.key === 'Escape' && emailDialog.classList.contains('active')) {
        closeEmailDialog();
    }
    
    // Open dialog with Ctrl+M or Cmd+M
    if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        openEmailDialog();
    }
});

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize to larger screen
    if (window.innerWidth > 768) {
        navMenu.classList.remove('show');
    }
}, 250));

// Prevent form submission on Enter in input fields (except textarea)
emailForm.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.type !== 'submit') {
        e.preventDefault();
        
        // Move to next form field
        const formElements = Array.from(this.elements);
        const currentIndex = formElements.indexOf(e.target);
        const nextElement = formElements[currentIndex + 1];
        
        if (nextElement && nextElement.type !== 'submit') {
            nextElement.focus();
        }
    }
});

// Add loading states and better error handling
function showLoading(show = true) {
    if (show) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Envoyer';
    }
}

// Enhanced form validation with real-time feedback
function setupRealTimeValidation() {
    const inputs = emailForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Ce champ est requis';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Veuillez entrer une adresse email valide';
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.style.borderColor = '#ea4335';
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'field-error';
        errorElement.style.cssText = 'color: #ea4335; font-size: 0.85rem; margin-top: 5px; display: block;';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
}

function clearFieldError(field) {
    field.style.borderColor = '';
    
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Initialize real-time validation
document.addEventListener('DOMContentLoaded', function() {
    setupRealTimeValidation();
});

// Console welcome message
console.log('%cMedical Cap Plus Website', 'color: #1a73e8; font-size: 24px; font-weight: bold;');
console.log('%cWebsite chargé avec succès! 🏥', 'color: #34a853; font-size: 16px;');