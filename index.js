document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons (in case someone misses it in HTML)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Dynamic Shop Status
    const updateShopStatus = () => {
        const badge = document.querySelector('.status-badge');
        const dot = document.querySelector('.dot');
        const now = new Date();
        const hour = now.getHours();
        const day = now.getDay(); // 0 is Sunday

        let isOpen = false;

        // Mon - Sat: 9 AM to 9 PM
        if (day >= 1 && day <= 6) {
            if (hour >= 9 && hour < 21) isOpen = true;
        }
        // Sunday: 10 AM to 4 PM
        else if (day === 0) {
            if (hour >= 10 && hour < 16) isOpen = true;
        }

        if (badge && dot) {
            badge.innerHTML = isOpen
                ? '<span class="dot"></span> Open Now'
                : '<span class="dot" style="background: #e74c3c;"></span> Closed';
            badge.style.color = isOpen ? 'var(--accent)' : '#e74c3c';
        }
    };
    updateShopStatus();

    // 3. Smooth Scroll for Navigation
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

    // 4. Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.service-card, .contact-info, .map-container');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // 5. Back to Top Logic
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 6. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    let isMenuOpen = false;

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            mobileMenu.classList.toggle('translate-y-[-150%]', !isMenuOpen);
            mobileMenu.classList.toggle('translate-y-0', isMenuOpen);
            menuIcon.setAttribute('data-lucide', isMenuOpen ? 'x' : 'menu');
            lucide.createIcons();
        });

        // Close menu when clicking links
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                isMenuOpen = false;
                mobileMenu.classList.add('translate-y-[-150%]');
                mobileMenu.classList.remove('translate-y-0');
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'bg-white');
            header.classList.remove('bg-white/80');
        } else {
            header.classList.remove('shadow-lg', 'bg-white');
            header.classList.add('bg-white/80');
        }
    });

    // CSS class to trigger visibility (dynamically injected into style or handled via style attribute)
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
