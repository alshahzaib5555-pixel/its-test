// Initialize Lucide Icons
lucide.createIcons();

// --- HEADER SCROLL EFFECT ---
const header = document.getElementById('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// --- REVEAL ANIMATIONS ON SCROLL ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Once revealed, unobserve to optimize
            revealOnScroll.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15, // Trigger when 15% of element is visible
    rootMargin: "0px 0px -50px 0px" // Slight offset for better feel
});

revealElements.forEach(el => {
    revealOnScroll.observe(el);
});

// --- MOBILE MENU TOGGLE ---
const mobileBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

const toggleMenu = (show) => {
    if (mobileNav) {
        mobileNav.classList.toggle('active', show);
        document.body.style.overflow = show ? 'hidden' : ''; // Prevent body scroll when menu is open
    }
};

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => toggleMenu(true));
}

if (mobileNavClose) {
    mobileNavClose.addEventListener('click', () => toggleMenu(false));
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

// --- CURSOR FOLLOWER (Advanced Aesthetic) ---
const createCursor = () => {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 40px;
        height: 40px;
        background: radial-gradient(circle, rgba(249, 212, 35, 0.5) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        mix-blend-mode: screen;
        filter: blur(4px);
        border: 1px solid rgba(249, 212, 35, 0.1);
    `;
    document.body.appendChild(cursor);

    window.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add scale effect on hoverable elements
    document.querySelectorAll('a, button, .glass-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
            cursor.style.background = 'radial-gradient(circle, rgba(249, 212, 35, 0.8) 0%, transparent 70%)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(249, 212, 35, 0.5) 0%, transparent 70%)';
        });
    });
}

// Run cursor if not mobile
if (window.innerWidth > 1024) {
    createCursor();
}

// --- SMOOTH SCROLL OFFSET ADJUSTMENT ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        
        // Safety check: if targetId is only '#', do nothing
        if (targetId === '#' || !targetId) return;

        e.preventDefault();
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});
