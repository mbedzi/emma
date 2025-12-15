// Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Load Gallery Images
function loadGalleryImages() {
    const galleryGrid = document.getElementById('galleryGrid');
    const imageCount = 76; // From IMG-20251110-WA0025.jpg to IMG-20251110-WA0100.jpg
    const startNumber = 25;
    
    // Create array of image numbers
    const imageNumbers = [];
    for (let i = startNumber; i <= 100; i++) {
        imageNumbers.push(i);
    }
    
    // Shuffle array for random display
    const shuffled = imageNumbers.sort(() => 0.5 - Math.random());
    
    // Take first 24 images for better performance (can be adjusted)
    const selectedImages = shuffled.slice(0, 24);
    
    selectedImages.forEach(num => {
        const imageNum = num.toString().padStart(2, '0');
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = `images/IMG-20251110-WA00${imageNum}.jpg`;
        img.alt = `Emma Construction & Renovations project ${imageNum}`;
        img.loading = 'lazy';
        
        // Handle image load errors
        img.onerror = function() {
            this.style.display = 'none';
        };
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
        
        // Add click handler for lightbox effect (optional)
        galleryItem.addEventListener('click', () => {
            openLightbox(img.src, img.alt);
        });
    });
}

// Simple Lightbox
function openLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        cursor: pointer;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
        border-radius: 8px;
    `;
    
    lightbox.appendChild(img);
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener('click', () => {
        document.body.removeChild(lightbox);
    });
    
    // Close on Escape key
    const closeOnEscape = (e) => {
        if (e.key === 'Escape') {
            document.body.removeChild(lightbox);
            document.removeEventListener('keydown', closeOnEscape);
        }
    };
    document.addEventListener('keydown', closeOnEscape);
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Hide any previous messages
    formMessage.style.display = 'none';
    formMessage.className = 'form-message';
    
    // Disable submit button and show loading state
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // Set reply-to to the user's email
    const emailInput = document.getElementById('email');
    const replyToInput = contactForm.querySelector('input[name="_replyto"]');
    if (replyToInput) {
        replyToInput.value = emailInput.value;
    }
    
    // Get form data
    const formData = new FormData(contactForm);
    
    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Success
            formMessage.textContent = 'Thank you! Your message has been sent successfully. We will contact you soon.';
            formMessage.className = 'form-message form-message-success';
            formMessage.style.display = 'block';
            contactForm.reset();
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            // Error from Formspree
            const data = await response.json();
            throw new Error(data.error || 'Something went wrong');
        }
    } catch (error) {
        // Network error or other issue
        formMessage.textContent = 'Sorry, there was an error sending your message. Please try again or contact us directly at info@emmaconstruction.co.za';
        formMessage.className = 'form-message form-message-error';
        formMessage.style.display = 'block';
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and area categories
document.addEventListener('DOMContentLoaded', () => {
    loadGalleryImages();
    
    // Add fade-in animation to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Add fade-in animation to area categories
    const areaCategories = document.querySelectorAll('.area-category');
    areaCategories.forEach((category, index) => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(20px)';
        category.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(category);
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

