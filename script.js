// Theme Toggle Functionality
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Set initial theme
        this.setTheme(this.currentTheme);
        
        // Add event listener
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });

        // Add keyboard support
        this.themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggleTheme();
            }
        });
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        // Update toggle button icon
        const icon = this.themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fas fa-moon';
            icon.setAttribute('aria-label', 'Switch to light mode');
        } else {
            icon.className = 'fas fa-sun';
            icon.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
        
        // Add animation effect
        this.themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            this.themeToggle.style.transform = 'rotate(0deg)';
        }, 300);
    }
}

// Pricing Toggle Functionality
class PricingManager {
    constructor() {
        this.billingToggle = document.getElementById('billingToggle');
        this.priceElements = document.querySelectorAll('.amount');
        this.init();
    }

    init() {
        this.billingToggle.addEventListener('change', () => {
            this.updatePricing();
        });
    }

    updatePricing() {
        const isAnnual = this.billingToggle.checked;
        
        this.priceElements.forEach(element => {
            const monthlyPrice = element.getAttribute('data-monthly');
            const annualPrice = element.getAttribute('data-annual');
            
            if (isAnnual) {
                element.textContent = annualPrice;
                element.style.color = '#06b6d4'; // Highlight annual pricing
            } else {
                element.textContent = monthlyPrice;
                element.style.color = ''; // Reset to default
            }
        });

        // Add animation effect
        this.priceElements.forEach(element => {
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        });
    }
}

// Smooth Scrolling for Navigation Links
class SmoothScroller {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Mobile Navigation
class MobileNavigation {
    constructor() {
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.init();
    }

    init() {
        this.hamburger.addEventListener('click', () => {
            this.toggleMenu();
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.hamburger.contains(e.target) && !this.navMenu.contains(e.target)) {
                this.closeMenu();
            }
        });

        // Close menu when pressing Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.navMenu.classList.toggle('active');
        this.hamburger.classList.toggle('active');
        
        // Animate hamburger
        const spans = this.hamburger.querySelectorAll('span');
        if (this.hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    closeMenu() {
        this.navMenu.classList.remove('active');
        this.hamburger.classList.remove('active');
        
        const spans = this.hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.observeElements();
        this.addScrollEffects();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const elementsToAnimate = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card, .section-header');
        elementsToAnimate.forEach(el => observer.observe(el));
    }

    addScrollEffects() {
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }

            // Dark theme navbar
            if (document.documentElement.getAttribute('data-theme') === 'dark') {
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(15, 23, 42, 0.98)';
                } else {
                    navbar.style.background = 'rgba(15, 23, 42, 0.95)';
                }
            }
        });
    }
}

// Interactive Features
class InteractiveFeatures {
    constructor() {
        this.init();
    }

    init() {
        this.addButtonEffects();
        this.addCardEffects();
        this.addFormValidation();
        this.addLoadingStates();
    }

    addButtonEffects() {
        const buttons = document.querySelectorAll('button');
        
        buttons.forEach(button => {
            // Ripple effect
            button.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                button.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    addCardEffects() {
        const cards = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    addFormValidation() {
        // Add form validation for any forms that might be added later
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        });
    }

    handleFormSubmit(form) {
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Show loading state
        if (submitButton) {
            submitButton.classList.add('loading');
            submitButton.textContent = 'Sending...';
        }
        
        // Simulate form submission
        setTimeout(() => {
            if (submitButton) {
                submitButton.classList.remove('loading');
                submitButton.textContent = 'Success!';
                submitButton.style.background = '#10b981';
            }
            
            // Reset form
            setTimeout(() => {
                form.reset();
                if (submitButton) {
                    submitButton.textContent = 'Submit';
                    submitButton.style.background = '';
                }
            }, 2000);
        }, 1500);
    }

    addLoadingStates() {
        const ctaButtons = document.querySelectorAll('.primary-button, .cta-button');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (!button.classList.contains('loading')) {
                    button.classList.add('loading');
                    const originalText = button.textContent;
                    button.textContent = 'Loading...';
                    
                    setTimeout(() => {
                        button.classList.remove('loading');
                        button.textContent = originalText;
                    }, 2000);
                }
            });
        });
    }
}

// Statistics Counter Animation
class StatisticsCounter {
    constructor() {
        this.stats = document.querySelectorAll('.stat-number');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.stats.forEach(stat => observer.observe(stat));
    }

    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const suffix = element.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 50;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }
}

// Performance Optimizations
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.lazyLoadImages();
        this.debounceScrollEvents();
    }

    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    debounceScrollEvents() {
        let scrollTimeout;
        
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }
            
            scrollTimeout = setTimeout(() => {
                // Handle scroll events here
            }, 100);
        });
    }
}

// Accessibility Enhancements
class AccessibilityEnhancer {
    constructor() {
        this.init();
    }

    init() {
        this.addSkipLinks();
        this.enhanceKeyboardNavigation();
        this.addARIALabels();
    }

    addSkipLinks() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1001;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    enhanceKeyboardNavigation() {
        // Add keyboard navigation for interactive elements
        const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
        
        interactiveElements.forEach(element => {
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && element.tagName !== 'BUTTON') {
                    e.preventDefault();
                    element.click();
                }
            });
        });
    }

    addARIALabels() {
        // Add ARIA labels for better screen reader support
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', 'Toggle dark mode');
        }
        
        const billingToggle = document.getElementById('billingToggle');
        if (billingToggle) {
            billingToggle.setAttribute('aria-label', 'Toggle between monthly and annual billing');
        }
    }
}

// SmartWatch Interactive Features
class SmartWatchFeatures {
    constructor() {
        this.watchScreen = document.querySelector('.watch-screen');
        this.watchTime = document.querySelector('.watch-time');
        this.heartRate = document.querySelector('.stat-item:first-child span');
        this.steps = document.querySelector('.stat-item:last-child span');
        this.init();
    }

    init() {
        this.updateTime();
        this.simulateHeartRate();
        this.simulateSteps();
        this.addWatchInteractions();
    }

    updateTime() {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit'
            });
            if (this.watchTime) {
                this.watchTime.textContent = timeString;
            }
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    simulateHeartRate() {
        if (!this.heartRate) return;
        
        setInterval(() => {
            const baseRate = 72;
            const variation = Math.floor(Math.random() * 20) - 10;
            const newRate = Math.max(60, Math.min(100, baseRate + variation));
            this.heartRate.textContent = `${newRate} BPM`;
        }, 3000);
    }

    simulateSteps() {
        if (!this.steps) return;
        
        let currentSteps = 8432;
        setInterval(() => {
            const increment = Math.floor(Math.random() * 5) + 1;
            currentSteps += increment;
            this.steps.textContent = currentSteps.toLocaleString();
        }, 5000);
    }

    addWatchInteractions() {
        if (!this.watchScreen) return;
        
        this.watchScreen.addEventListener('click', () => {
            this.watchScreen.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.watchScreen.style.transform = 'scale(1)';
            }, 150);
        });

        // Add hover effects
        this.watchScreen.addEventListener('mouseenter', () => {
            this.watchScreen.style.filter = 'brightness(1.1)';
        });

        this.watchScreen.addEventListener('mouseleave', () => {
            this.watchScreen.style.filter = 'brightness(1)';
        });
    }
}

// Initialize all classes when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new PricingManager();
    new SmoothScroller();
    new MobileNavigation();
    new ScrollAnimations();
    new InteractiveFeatures();
    new StatisticsCounter();
    new PerformanceOptimizer();
    new AccessibilityEnhancer();
    new SmartWatchFeatures();
    
    console.log('SmartWatch Pro landing page initialized successfully! ⌚');
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .skip-link:focus {
        top: 6px !important;
    }
    
    /* Mobile menu styles */
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: var(--background-primary);
            flex-direction: column;
            padding: 20px;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
            border-bottom: 1px solid var(--border-color);
        }
        
        .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(style);

