 
 // DOM Elements
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const body = document.body;

// Theme Management
let currentTheme = localStorage.getItem('theme') || 'light';
body.className = `${currentTheme}-mode`;
updateThemeIcon();

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    body.className = `${currentTheme}-mode`;
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Update navbar background immediately if scrolled
    const navbar = document.querySelector('.navbar');
    const scrolled = window.pageYOffset;
    if (scrolled > 100) {
        handleNavbarScroll();
    }
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    if (anchor) {
        anchor.addEventListener('click', function (e) {
            try {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                // Close mobile menu if open
                if (navMenu) navMenu.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            } catch (error) {
                console.warn('Smooth scroll error:', error);
            }
        });
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes to elements
function addAnimationClasses() {
    try {
        // Hero section animations
        const heroText = document.querySelector('.hero-text');
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroText) heroText.classList.add('slide-in-left');
        if (heroVisual) heroVisual.classList.add('slide-in-right');
        
        // Section headers
        document.querySelectorAll('.section-header').forEach(header => {
            if (header) header.classList.add('fade-in');
        });
        
        // About section
        const aboutText = document.querySelector('.about-text');
        const aboutImage = document.querySelector('.about-image');
        
        if (aboutText) aboutText.classList.add('slide-in-left');
        if (aboutImage) aboutImage.classList.add('slide-in-right');
        
        // Skills categories
        document.querySelectorAll('.skill-category').forEach((category, index) => {
            if (category) {
                category.classList.add('fade-in');
                category.style.transitionDelay = `${index * 0.1}s`;
            }
        });
        
        // Project cards
        document.querySelectorAll('.project-card').forEach((card, index) => {
            if (card) {
                card.classList.add('scale-in');
                card.style.transitionDelay = `${index * 0.1}s`;
            }
        });
        
        // Contact items
        document.querySelectorAll('.contact-item').forEach((item, index) => {
            if (item) {
                item.classList.add('slide-in-left');
                item.style.transitionDelay = `${index * 0.1}s`;
            }
        });
        
        // Stats items
        document.querySelectorAll('.stat-item').forEach((item, index) => {
            if (item) {
                item.classList.add('scale-in');
                item.style.transitionDelay = `${index * 0.1}s`;
            }
        });
    } catch (error) {
        console.warn('Animation classes error:', error);
    }
}

// Observe elements for animations
function observeElements() {
    try {
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
        animatedElements.forEach(el => {
            if (el && observer) {
                observer.observe(el);
            }
        });
    } catch (error) {
        console.warn('Element observation error:', error);
    }
}

// Enhanced Counter Animation
function animateCounters() {
    try {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        counters.forEach(counter => {
            if (counter) {
                const target = parseInt(counter.getAttribute('data-target'));
                if (!isNaN(target)) {
                    const increment = target / 100;
                    let current = 0;
                    
                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            counter.textContent = Math.ceil(current) + '+';
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + '+';
                        }
                    };
                    
                    updateCounter();
                }
            }
        });
    } catch (error) {
        console.warn('Counter animation error:', error);
    }
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe stats section for counter animation
const statsSection = document.querySelector('.about-stats');
if (statsSection && counterObserver) {
    try {
        counterObserver.observe(statsSection);
    } catch (error) {
        console.warn('Counter observer error:', error);
    }
}

// Skill item interactions
document.querySelectorAll('.skill-item').forEach(item => {
    if (item) {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
        });
    }
});

// Project card interactions
document.querySelectorAll('.project-card').forEach(card => {
    if (card) {
        card.classList.add('scale-in');
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }
});

// Photo hover effects
const photoFrame = document.querySelector('.photo-frame');
if (photoFrame) {
    photoFrame.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(5deg)';
        this.style.boxShadow = '0 20px 40px rgba(0, 255, 198, 0.3)';
    });
    
    photoFrame.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.boxShadow = 'none';
    });
}

// Floating icons interaction
document.querySelectorAll('.floating-icon').forEach((icon, index) => {
    if (icon) {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.color = 'var(--accent-tertiary)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.color = 'var(--accent-primary)';
        });
    }
});

// Skills scroll animation pause on hover
const skillsScrollContainer = document.querySelector('.skills-scroll-container');
if (skillsScrollContainer) {
    const scrollTrack = skillsScrollContainer.querySelector('.skills-scroll-track');
    
    if (scrollTrack) {
        skillsScrollContainer.addEventListener('mouseenter', function() {
            scrollTrack.style.animationPlayState = 'paused';
        });
        
        skillsScrollContainer.addEventListener('mouseleave', function() {
            scrollTrack.style.animationPlayState = 'running';
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    try {
        if (!message) return;
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 12px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            backdrop-filter: blur(10px);
        `;
        
        // Set background color based on type
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #00FFC6, #00D4AA)';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #FF5E5E, #FF3B3B)';
        } else {
            notification.style.background = 'linear-gradient(135deg, #9B5DE5, #7C3AED)';
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(0)';
            }
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 3000);
    } catch (error) {
        console.warn('Notification error:', error);
    }
}

// Parallax effect for hero section
function handleParallax() {
    try {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        }
    } catch (error) {
        console.warn('Parallax error:', error);
    }
}

// Enhanced typing animation for hero title
function typeWriter(element, text, speed = 100) {
    try {
        if (!element || !text) return;
        
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length && element) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    } catch (error) {
        console.warn('Typewriter error:', error);
    }
}

// Initialize typing animation when page loads
window.addEventListener('load', function() {
    try {
        const heroTitle = document.querySelector('.hero-title .gradient-text');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 150);
        }
    } catch (error) {
        console.warn('Typewriter initialization error:', error);
    }
});

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.pageYOffset;
    
    if (scrolled > 100) {
        if (currentTheme === 'dark') {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'var(--glass-bg)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = 'none';
    }
}

// Event Listeners
if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}
if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
}

// Scroll event listeners
window.addEventListener('scroll', () => {
    try {
        handleParallax();
        handleNavbarScroll();
    } catch (error) {
        console.warn('Scroll handler error:', error);
    }
});

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    try {
        addAnimationClasses();
        observeElements();
    } catch (error) {
        console.warn('Animation initialization error:', error);
    }
});

// Preloader (optional)
window.addEventListener('load', function() {
    try {
        // Remove preloader if exists
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                if (preloader.parentNode) {
                    preloader.style.display = 'none';
                }
            }, 300);
        }
    } catch (error) {
        console.warn('Preloader error:', error);
    }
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

// Debounced scroll handlers
const debouncedParallax = debounce(handleParallax, 10);
const debouncedNavbarScroll = debounce(handleNavbarScroll, 10);

window.addEventListener('scroll', () => {
    try {
        debouncedParallax();
        debouncedNavbarScroll();
    } catch (error) {
        console.warn('Debounced scroll handler error:', error);
    }
});

// Add some interactive effects
document.querySelectorAll('.btn').forEach(button => {
    if (button) {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }
});

// Add ripple effect to buttons
function createRipple(event) {
    try {
        const button = event.currentTarget;
        if (!button) return;
        
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    } catch (error) {
        console.warn('Ripple effect error:', error);
    }
}

// Add ripple animation styles
const rippleStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

const rippleStyleSheet = document.createElement('style');
rippleStyleSheet.textContent = rippleStyles;
document.head.appendChild(rippleStyleSheet);

// Add ripple effect to primary buttons
document.querySelectorAll('.btn-primary').forEach(button => {
    if (button) {
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.addEventListener('click', createRipple);
    }
});

// Create particles periodically
setInterval(createParticle, 3000);

// Add error handling for particle creation
function createParticle() {
    const particlesContainer = document.querySelector('.particles-container');
    if (!particlesContainer) return;
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
        }
    }, 20000);
}

// Contact Form Handling
function handleContactForm() {
    try {
        const form = document.querySelector('.contact-form .form');
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            try {
                e.preventDefault();
                
                const formData = new FormData(form);
                const name = form.querySelector('#name')?.value || '';
                const email = form.querySelector('#email')?.value || '';
                const message = form.querySelector('#message')?.value || '';
                
                // Basic validation
                if (!name || !email || !message) {
                    showNotification('Please fill in all fields', 'error');
                    return;
                }
                
                if (!isValidEmail(email)) {
                    showNotification('Please enter a valid email address', 'error');
                    return;
                }
                
                // Clear any previous validation states
                form.querySelectorAll('input, textarea').forEach(input => {
                    if (input) input.classList.remove('error', 'success');
                });
                
                // Add success states
                const nameField = form.querySelector('#name');
                const emailField = form.querySelector('#email');
                const messageField = form.querySelector('#message');
                
                if (nameField) nameField.classList.add('success');
                if (emailField) emailField.classList.add('success');
                if (messageField) messageField.classList.add('success');
                
                // Simulate form submission (replace with actual form handling)
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                
                // Reset form
                form.reset();
                
                // Add success animation
                const submitBtn = form.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
                    submitBtn.style.background = 'var(--accent-primary)';
                    
                    setTimeout(() => {
                        if (submitBtn) {
                            submitBtn.innerHTML = 'Send Message';
                            submitBtn.style.background = '';
                        }
                    }, 3000);
                }
            } catch (error) {
                console.warn('Form submission error:', error);
                showNotification('An error occurred while submitting the form. Please try again.', 'error');
            }
        });
    } catch (error) {
        console.warn('Contact form initialization error:', error);
    }
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize contact form
handleContactForm();

// Add real-time validation feedback
function addRealTimeValidation() {
    try {
        const form = document.querySelector('.contact-form .form');
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('blur', function() {
                    validateField(this);
                });
                
                input.addEventListener('input', function() {
                    if (this.classList.contains('error')) {
                        validateField(this);
                    }
                });
            }
        });
    } catch (error) {
        console.warn('Real-time validation error:', error);
    }
}

function validateField(field) {
    try {
        if (!field) return false;
        
        const value = field.value.trim();
        
        // Remove previous states
        field.classList.remove('error', 'success');
        
        if (!value) {
            field.classList.add('error');
            return false;
        }
        
        if (field.type === 'email' && !isValidEmail(value)) {
            field.classList.add('error');
            return false;
        }
        
        field.classList.add('success');
        return true;
    } catch (error) {
        console.warn('Field validation error:', error);
        return false;
    }
}

// Initialize real-time validation
addRealTimeValidation();

// Console welcome message
console.log(`
%c🚀 Welcome to Samia's Python Developer Portfolio!
%c
%cThis is a modern 2025-style portfolio website with:
%c• Glassmorphism & Neumorphism effects
%c• Dark/Light mode toggle
%c• Smooth scroll animations
%c• Responsive design
%c• Interactive elements
%c• Live scrolling skills animation
%c• Floating icons around your photo
%c• Particle animations
%c
%cBuilt with ❤️ for Python developers
`,
'color: #00FFC6; font-size: 20px; font-weight: bold;',
'',
'color: #9B5DE5; font-size: 14px;',
'color: #FF5E5E; font-size: 12px;',
'color: #FF5E5E; font-size: 12px;',
'color: #FF5E5E; font-size: 12px;',
'color: #FF5E5E; font-size: 12px;',
'color: #FF5E5E; font-size: 12px;',
'color: #FF5E5E; font-size: 12px;',
'color: #00FFC6; font-size: 12px;',
'color: #00FFC6; font-size: 12px;',
'color: #00FFC6; font-size: 12px;',
'',
'color: #00FFC6; font-size: 12px; font-weight: bold;'
);