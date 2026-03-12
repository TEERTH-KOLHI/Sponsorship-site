document.addEventListener('DOMContentLoaded', () => {
    // Logic for sections is now loaded directly
    // Initialize interactive elements
    initStatsCounter();
    initThemeToggler();
    initMobileMenu();
    initPlanSelection();

    // Animate on scroll (simple fade-in for hero)
    // Other animations can be added here
});

function initThemeToggler() {
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const sunIcon = toggleBtn.querySelector('.icon-sun');
    const moonIcon = toggleBtn.querySelector('.icon-moon');

    // Default is light mode
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark-mode') {
        body.classList.add('dark-mode');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        // Light mode is default
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    toggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            localStorage.setItem('theme', 'light-mode');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    });
}

function initMobileMenu() {
    const menuBtn = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const iconMenu = menuBtn.querySelector('.icon-menu');
    const iconClose = menuBtn.querySelector('.icon-close');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            if (isOpen) {
                iconMenu.style.display = 'none';
                iconClose.style.display = 'block';
            } else {
                iconMenu.style.display = 'block';
                iconClose.style.display = 'none';
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                iconMenu.style.display = 'block';
                iconClose.style.display = 'none';
            });
        });
    }
}

function initPlanSelection() {
    const planButtons = document.querySelectorAll('.plan-btn');
    const modal = document.getElementById('checkout-modal');

    if (!modal || planButtons.length === 0) return;

    const closeBtn = modal.querySelector('.modal-close');
    const planNameEl = document.getElementById('modal-plan-name');
    const planStrongEl = document.getElementById('modal-plan-strong');
    const contactLink = document.getElementById('modal-contact-link');
    const packageSelect = document.getElementById('package');

    // Open Modal
    planButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent scrolling to top
            const plan = btn.getAttribute('data-plan');
            if (plan) {
                // Capitalize first letter
                const formattedPlan = plan.charAt(0).toUpperCase() + plan.slice(1);
                planNameEl.textContent = formattedPlan;
                planStrongEl.textContent = formattedPlan + " Plan";

                // If they click contact, auto-select dropdown still
                contactLink.addEventListener('click', () => {
                    if (packageSelect) packageSelect.value = plan;
                    modal.classList.remove('active');
                }, { once: true });

                modal.classList.add('active');
            }
        });
    });

    // Close Modal
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close on clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

function initStatsCounter() {
    // Basic Intersection Observer for stats
    const stats = document.querySelectorAll('.stat-number');

    if (stats.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-target'));
                animateValue(target, 0, endValue, 2000);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString() + "+";
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
