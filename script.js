// ============= Dark Mode Toggle =============
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Check saved preference or default to dark mode
    const savedTheme = localStorage.getItem('theme') || 'dark-mode';
    htmlElement.classList.add(savedTheme);
    updateThemeIcon(savedTheme);
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        const currentTheme = htmlElement.classList.contains('dark-mode') ? 'dark-mode' : 'light-mode';
        const newTheme = currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
        
        htmlElement.classList.remove(currentTheme);
        htmlElement.classList.add(newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark-mode') {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
});

// ============= Smooth Scroll Navigation =============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============= Navbar Active Link =============
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Add shadow on scroll
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    // Update active nav link
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============= Intersection Observer for Animations =============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.skill-item, .project-card, .timeline-item, .info-box').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ============= Contact Form Handling =============
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const inputs = this.querySelectorAll('input, textarea');
        
        // Show success message
        const button = this.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="fas fa-check"></i><span>Pesan Terkirim!</span>';
        button.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
        
        // Reset form
        setTimeout(() => {
            this.reset();
            button.innerHTML = originalText;
            button.style.background = '';
        }, 2000);
        
        // You can add actual form submission here
        // Example: fetch API call to backend
        console.log('Form would be submitted with:', Object.fromEntries(formData));
    });
}

// ============= Scroll Progress Bar =============
window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.prepend(progressBar);
        
        const style = document.createElement('style');
        style.textContent = `
            .scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, #6366f1, #ec4899, #f59e0b);
                z-index: 9999;
                transition: width 0.1s ease;
            }
        `;
        document.head.appendChild(style);
    }
    
    progressBar.style.width = scrolled + '%';
});

// ============= Floating Animation =============
function addFloatingAnimation() {
    const elements = document.querySelectorAll('.social-icon, .btn, .skill-tag');
    elements.forEach((element, index) => {
        element.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatElement {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);
}

addFloatingAnimation();

// ============= Particle Mouse Follow =============
document.addEventListener('mousemove', function(e) {
    const circles = document.querySelectorAll('.circle');
    circles.forEach((circle, index) => {
        const speed = (index + 1) * 5;
        circle.style.transform = `translate(${e.clientX / speed}px, ${e.clientY / speed}px)`;
    });
});

// ============= Typewriter Effect for Hero Title =============
function typewriterEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    
    let index = 0;
    function type() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }
    
    // type();
}

// ============= Counter Animation =============
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = stat.textContent;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + '+';
                    }
                }, 30);
            }
        });
        
        observer.observe(stat);
    });
}

animateCounters();

// ============= Loading Animation =============
window.addEventListener('load', function() {
    // Remove loading state if needed
    document.body.style.opacity = '1';
});

// ============= Add some interactivity to project cards =============
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const image = this.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1.1)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const image = this.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// Add transition to project images
const style = document.createElement('style');
style.textContent = `
    .project-image {
        transition: transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// ============= Skill Bar Animation =============
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    bar.style.transition = 'width 1s ease-out';
    skillObserver.observe(bar);
});

// ============= Add ripple effect to buttons =============
document.querySelectorAll('.btn, .social-icon, .skill-tag').forEach(element => {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.position = 'absolute';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'rippleAnimation 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleAnimation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ============= Smooth Page Load =============
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0.7';
});

// ============= Add active state to nav links =============
document.querySelector('.nav-menu')?.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-link')) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.target.classList.add('active');
    }
});

// ============= Parallax Effect =============
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        const elements = heroSection.querySelectorAll('.circle, .blob');
        elements.forEach((element, index) => {
            element.style.transform = `translateY(${scrollPosition * (index + 0.5) * 0.1}px)`;
        });
    }
});

// ============= Easter Egg =============
const secretKeys = [];
const secretCode = ['a', 'r', 'd', 'u', 'i', 'n', 'o'];

document.addEventListener('keydown', function(e) {
    secretKeys.push(e.key.toLowerCase());
    
    if (secretKeys.length > secretCode.length) {
        secretKeys.shift();
    }
    
    if (secretKeys.join('') === secretCode.join('')) {
        createConfetti();
        secretKeys.length = 0;
    }
});

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = ['#6366f1', '#ec4899', '#f59e0b', '#06b6d4'][Math.floor(Math.random() * 4)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const duration = 2 + Math.random() * 1;
        confetti.style.animation = `fall ${duration}s linear forwards`;
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }
}

// Add fall animation
const fallStyle = document.createElement('style');
fallStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotateZ(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(fallStyle);

console.log('Portfolio website loaded successfully! 🚀');
console.log('Tip: Try typing "arduino" for a surprise! 😎');