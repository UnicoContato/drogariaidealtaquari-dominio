document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const privacyModal = document.getElementById('privacy-modal');
    const openPrivacyBtn = document.getElementById('open-privacy-modal');
    const closePrivacyBtn = document.getElementById('close-privacy-modal');
    const confirmPrivacyBtn = document.getElementById('confirm-privacy-modal');

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100 && currentScrollY > lastScrollY) {
            header.classList.add('header-hidden');
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMobileMenu(false);
            }
        } else {
            header.classList.remove('header-hidden');
        }

        lastScrollY = currentScrollY;
    }, { passive: true });

    function toggleMobileMenu(forceState) {
        const isHidden = mobileMenu.classList.contains('hidden');
        const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

        if (shouldOpen) {
            mobileMenu.classList.remove('hidden');
            menuIconOpen.classList.add('hidden');
            menuIconClose.classList.remove('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
        } else {
            mobileMenu.classList.add('hidden');
            menuIconOpen.classList.remove('hidden');
            menuIconClose.classList.add('hidden');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }

    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => toggleMobileMenu(false));
    });

    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    function openModal() {
        privacyModal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
    }

    function closeModal() {
        privacyModal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    }

    openPrivacyBtn.addEventListener('click', openModal);
    closePrivacyBtn.addEventListener('click', closeModal);
    confirmPrivacyBtn.addEventListener('click', closeModal);

    privacyModal.addEventListener('click', (e) => {
        if (e.target === privacyModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !privacyModal.classList.contains('hidden')) {
            closeModal();
        }
    });
});