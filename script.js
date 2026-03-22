document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    const heroSection = document.querySelector('.hero');

    // Initially set text to white for the hero background
    navbar.classList.add('transparent-text');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.classList.remove('transparent-text');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.add('transparent-text');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    let isMenuOpen = false;

    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('active');
            // Change hamburger to X (simplified here, in a real app might use a separate SVG/class)
            navbar.classList.remove('transparent-text'); // Ensure visibility over menu
        } else {
            mobileMenu.classList.remove('active');
            if (window.scrollY <= 50) {
                navbar.classList.add('transparent-text');
            }
        }
    });

    // Close menu when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            isMenuOpen = false;
        });
    });

    // --- Basic Cart Interaction ---
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent triggering a potential card click
            cartCount++;
            cartCountElement.textContent = cartCount;

            // Simple visual feedback
            const originalText = btn.textContent;
            btn.textContent = 'Added';
            btn.style.backgroundColor = 'var(--color-accent)';
            btn.style.color = 'var(--color-white)';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 1000);
        });
    });
});
