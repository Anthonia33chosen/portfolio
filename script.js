// Enhanced Animation System
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const element = entry.target;
            const animationClass = element.dataset.animation || 'fade-in-up';
            const delay = element.dataset.delay || (index * 0.1);
            
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `all 0.8s ease-out ${delay}s`;
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 100);
            
            // Add specific animation classes
            if (animationClass === 'fade-in-left') {
                element.style.transform = 'translateX(-30px)';
                setTimeout(() => {
                    element.style.transform = 'translateX(0)';
                }, 100);
            } else if (animationClass === 'fade-in-right') {
                element.style.transform = 'translateX(30px)';
                setTimeout(() => {
                    element.style.transform = 'translateX(0)';
                }, 100);
            } else if (animationClass === 'scale-in') {
                element.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                }, 100);
            }
            
            animationObserver.unobserve(element);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Apply animations to elements
document.addEventListener('DOMContentLoaded', () => {
    // Animate sections
    document.querySelectorAll('section').forEach(section => {
        section.dataset.animation = 'fade-in-up';
        animationObserver.observe(section);
    });
    
    // Animate project cards with stagger
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.dataset.animation = 'fade-in-up';
        card.dataset.delay = index * 0.2;
        animationObserver.observe(card);
    });
    
    // Animate skill tags with stagger
    document.querySelectorAll('.skill-tag').forEach((tag, index) => {
        tag.dataset.animation = 'scale-in';
        tag.dataset.delay = index * 0.1;
        animationObserver.observe(tag);
    });
    
    // Animate about content
    document.querySelector('.about-text')?.setAttribute('data-animation', 'fade-in-left');
    document.querySelector('.skills')?.setAttribute('data-animation', 'fade-in-right');
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = heroSection ? heroSection.offsetTop : 0;
        const speed = 0.5;
        
        if (heroSection && scrolled < parallax + heroSection.offsetHeight) {
            heroSection.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });
    
    // Floating animation for hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        heroTitle.classList.add('float-animation');
    }
    
    // Ripple effect for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Magnetic effect for buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Dark Mode Toggle Functionality
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const htmlElement = document.documentElement;
const toggleLabel = document.querySelector('.toggle-label');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);
updateToggleLabel();

// Update toggle button appearance based on current theme
function updateToggleButton() {
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    // The CSS handles showing/hiding the icons based on data-theme attribute
}

function updateToggleLabel() {
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    toggleLabel.textContent = isDark ? 'Dark' : 'Light';
}

// Initialize toggle button appearance
updateToggleButton();

// Toggle dark mode
darkModeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleLabel();
    
    // Add haptic feedback simulation (visual pulse)
    darkModeToggle.style.transform = 'scale(0.95)';
    setTimeout(() => {
        darkModeToggle.style.transform = '';
    }, 150);
    
    // Add a smooth transition effect
    htmlElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
});

// Add keyboard navigation for dark mode toggle
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + D to toggle dark mode
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        darkModeToggle.click();
    }
    
    // Alt + T for quick toggle
    if (e.altKey && e.key === 't') {
        e.preventDefault();
        darkModeToggle.click();
    }
});

// Add touch support for mobile devices
let touchStartX = 0;
let touchEndX = 0;

darkModeToggle.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

darkModeToggle.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchEndX - touchStartX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe right - go to light mode
            if (htmlElement.getAttribute('data-theme') === 'dark') {
                darkModeToggle.click();
            }
        } else {
            // Swipe left - go to dark mode
            if (htmlElement.getAttribute('data-theme') === 'light') {
                darkModeToggle.click();
            }
        }
    }
}

// Add system theme detection
if (window.matchMedia) {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme based on system preference if no saved preference
    if (!localStorage.getItem('theme')) {
        const systemTheme = darkModeQuery.matches ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', systemTheme);
        updateToggleLabel();
    }
    
    // Listen for system theme changes
    darkModeQuery.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            htmlElement.setAttribute('data-theme', newTheme);
            updateToggleLabel();
        }
    });
}

// Add animation on page load for the toggle
window.addEventListener('load', () => {
    darkModeToggle.style.animation = 'fadeInRight 0.8s ease-out 1s forwards, pulse 2s ease-in-out 3s';
});

// Smooth scrolling for navigation links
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

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px var(--shadow)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Add intersection observer for fade-in animations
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

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add typing effect to hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        // Uncomment the line below to enable typing effect
        // typeWriter(heroTitle, originalText, 100);
    }
});

// Add active state to navigation based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--accent)';
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Add keyboard navigation for dark mode toggle
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + D to toggle dark mode
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        darkModeToggle.click();
    }
});

// Add print styles adjustment
window.addEventListener('beforeprint', () => {
    // Ensure light mode for printing
    htmlElement.setAttribute('data-theme', 'light');
});

window.addEventListener('afterprint', () => {
    // Restore saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
});

// Add loading animation removal
document.addEventListener('DOMContentLoaded', () => {
    // Remove any loading animations if they exist
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.display = 'none';
    }
});

// Add error handling for image loading (if you add real images later)
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        const placeholder = this.nextElementSibling;
        if (placeholder && placeholder.classList.contains('image-placeholder')) {
            placeholder.style.display = 'flex';
        }
    });
});
