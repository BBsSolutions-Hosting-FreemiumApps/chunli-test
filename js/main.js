/**
 * Chunli - Traditionele Chinese Geneeskunde
 * Main JavaScript File
 * Handles mobile menu, animations, and form validation
 */

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navList = document.querySelector('.nav-list');

if (mobileMenuToggle && navList) {
    mobileMenuToggle.addEventListener('click', () => {
        const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
        mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        navList.classList.toggle('active');
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    });

    // Close menu when clicking a link
    navList.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            navList.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenuToggle.contains(e.target) && !navList.contains(e.target)) {
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            navList.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Skip if it's a link to the same page without hash
        if (this.href === window.location.href && !this.href.includes('#')) return;
        
        // Skip if it's an external link
        if (this.host !== window.location.host) return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            // Remove the observer after animation to improve performance
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Validate form
        let isValid = true;
        const requiredFields = contactForm.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#E74C3C';
            } else {
                field.style.borderColor = '';
            }
        });
        
        // Validate email format
        const emailField = contactForm.querySelector('#email');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                isValid = false;
                emailField.style.borderColor = '#E74C3C';
            }
        }
        
        if (!isValid) {
            // Show error message
            const errorMsg = document.createElement('div');
            errorMsg.className = 'form-error';
            errorMsg.textContent = 'Vul alle verplichte velden correct in.';
            errorMsg.style.cssText = 'color: #E74C3C; margin-top: 1rem; text-align: center;';
            
            if (!contactForm.querySelector('.form-error')) {
                contactForm.appendChild(errorMsg);
            }
            return;
        }
        
        // Remove any existing error messages
        const existingError = contactForm.querySelector('.form-error');
        if (existingError) {
            existingError.remove();
        }
        
        // Show loading state
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Verzenden...';
        submitBtn.disabled = true;
        
        // Simulate form submission (in a real implementation, this would be an actual API call)
        try {
            // Create a FormData object
            const formData = new FormData(contactForm);
            
            // In a real implementation, you would send this to your backend
            // For now, we'll just simulate a successful submission
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            const successMsg = document.createElement('div');
            successMsg.className = 'form-success';
            successMsg.innerHTML = '<strong>Bedankt!</strong> Je bericht is verzonden. Ik neem zo snel mogelijk contact met je op.';
            successMsg.style.cssText = 'background: #2D5A3D; color: white; padding: 1rem; border-radius: 0.5rem; margin-top: 1rem; text-align: center;';
            
            contactForm.reset();
            contactForm.appendChild(successMsg);
            
            // Scroll to the success message
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
        } catch (error) {
            // Show error message
            const errorMsg = document.createElement('div');
            errorMsg.className = 'form-error';
            errorMsg.textContent = 'Er is iets misgegaan. Probeer het later nog eens.';
            errorMsg.style.cssText = 'color: #E74C3C; margin-top: 1rem; text-align: center;';
            contactForm.appendChild(errorMsg);
        } finally {
            // Restore button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Clear error on input
    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
        field.addEventListener('input', () => {
            field.style.borderColor = '';
            const errorMsg = contactForm.querySelector('.form-error');
            if (errorMsg) {
                errorMsg.remove();
            }
        });
    });
}

// Header background on scroll
default:
const header = document.querySelector('.header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        header.style.backgroundColor = 'rgba(245, 241, 232, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    } else {
        header.style.backgroundColor = 'rgba(245, 241, 232, 0.95)';
        header.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// Add loading spinner styles dynamically
const style = document.createElement('style');
style.textContent = `
    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.8s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .fade-in-visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Add smooth scroll polyfill for older browsers
if ('scrollBehavior' in document.documentElement.style === false) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
    script.onload = () => {
        // Polyfill is loaded
        window.__forceSmoothScrollPolyfill__ = true;
    };
    document.head.appendChild(script);
}

// Console message
console.log('%c Chunli - Traditionele Chinese Geneeskunde ', 'background: #D87C63; color: white; font-size: 16px; padding: 5px 10px;');
console.log('%c Doorbraak oude patronen. Omarm jouw heelheid. ', 'color: #4A4A6A; font-size: 12px;');
