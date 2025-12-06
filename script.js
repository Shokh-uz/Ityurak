// Smooth scrolling for anchor links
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

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Parallax effect for hero section only
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        // Faqat hero section uchun parallax
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Boshqa sectionlarni parallax ta'siridan himoya qilish
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        aboutSection.style.transform = 'none';
        aboutSection.style.position = 'relative';
    }
    
    // Background color transition (tun → tong)
    const scrollPercentage = Math.min(scrolled / (document.documentElement.scrollHeight - window.innerHeight), 1);
    const body = document.body;
    
    // Update body background color based on scroll
    if (scrollPercentage > 0.1) {
        body.classList.add('scrolled');
    } else {
        body.classList.remove('scrolled');
    }
    
    // Update section backgrounds based on scroll
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
            // About section uchun hech qanday o'zgarish qilmaymiz
        if (section.classList.contains('about')) {
            section.style.backgroundColor = 'var(--soft-cream)';
            section.style.opacity = '1';
            section.style.visibility = 'visible';
            section.style.transform = 'none';
            return; // About section uchun kodni to'xtatamiz
        }
        
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const sectionScrollProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight));
            
            // Themes section uchun ham minimal o'zgarish
            if (section.classList.contains('themes')) {
                section.style.backgroundColor = 'var(--soft-cream)';
                section.style.opacity = '1';
                section.style.visibility = 'visible';
            }
            
            // Dark sections uchun gradient o'zgarishi
            if (section.classList.contains('why-love') || section.classList.contains('quotes') || section.classList.contains('impressions')) {
                const opacity = Math.max(0.8, Math.min(1, 0.8 + (sectionScrollProgress * 0.2)));
                const gradient = `linear-gradient(135deg, rgba(11, 29, 61, ${opacity}) 0%, rgba(51, 51, 51, ${opacity}) 100%)`;
                section.style.background = gradient;
            }
        }
    });
});

// Add rain effect to hero overlay
const heroOverlay = document.querySelector('.hero-overlay');
if (heroOverlay) {
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.style.position = 'absolute';
        drop.style.width = '2px';
        drop.style.height = Math.random() * 20 + 10 + 'px';
        drop.style.background = 'rgba(255, 255, 255, 0.3)';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.top = Math.random() * 100 + '%';
        drop.style.animation = `rainDrop ${Math.random() * 2 + 1}s linear infinite`;
        drop.style.animationDelay = Math.random() * 2 + 's';
        heroOverlay.appendChild(drop);
    }
}

// Add rain drop animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rainDrop {
        0% {
            transform: translateY(-100vh);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Accordion functionality for themes
document.addEventListener('DOMContentLoaded', () => {
    const themeItems = document.querySelectorAll('.theme-item');
    
    themeItems.forEach(item => {
        const header = item.querySelector('.theme-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            themeItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
    
    // Enhanced quote hover effect
    const memorableQuotes = document.querySelectorAll('.memorable-quote');
    memorableQuotes.forEach(quote => {
        quote.addEventListener('mouseenter', () => {
            quote.style.transform = 'translateY(-10px) scale(1.08)';
        });
        
        quote.addEventListener('mouseleave', () => {
            quote.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Character card animation on hover
    const characterCards = document.querySelectorAll('.character-card');
    characterCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const silhouette = card.querySelector('.character-silhouette');
            if (silhouette) {
                silhouette.style.transform = 'scale(1.15) rotate(-5deg)';
                silhouette.style.filter = 'brightness(1.3) drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4))';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const silhouette = card.querySelector('.character-silhouette');
            if (silhouette) {
                silhouette.style.transform = 'scale(1) rotate(0deg)';
                silhouette.style.filter = 'brightness(1) drop-shadow(0 5px 15px rgba(0, 0, 0, 0.3))';
            }
        });
    });
});

