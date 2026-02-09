// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ========== MOBILE NAV TOGGLE ==========
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
    });
});

// ========== TIMELINE SCROLL ANIMATION ==========
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
);

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// ========== FEATURE CARDS ANIMATION ==========
const cardObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    },
    { threshold: 0.1 }
);

document.querySelectorAll('.feature-card, .tech-card, .bonus-card, .deliverable-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    cardObserver.observe(card);
});

// ========== ACTIVE NAV LINK ==========
const sections = document.querySelectorAll('.section, .hero');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.style.color = '';
        item.style.background = '';
        if (item.getAttribute('href') === `#${current}`) {
            item.style.color = 'var(--text)';
            item.style.background = 'rgba(74, 144, 217, 0.12)';
        }
    });
});

// ========== SMOOTH REVEAL FOR CHALLENGE CARD ==========
const challengeObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    },
    { threshold: 0.1 }
);

const challengeCard = document.querySelector('.challenge-card');
if (challengeCard) {
    challengeCard.style.opacity = '0';
    challengeCard.style.transform = 'translateY(30px)';
    challengeCard.style.transition = 'all 0.7s ease';
    challengeObserver.observe(challengeCard);
}
