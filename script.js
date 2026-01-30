/* =============================================
   MAHARANA PRATAP - JAVASCRIPT ENHANCEMENTS
   ============================================= */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // Initialize all features
    initReadingProgress();
    initBackToTop();
    initActiveNavigation();
    initSmoothScroll();
    initSectionAnimations();

});

/**
 * Reading Progress Bar
 * Shows how far the user has scrolled down the page
 */
function initReadingProgress() {
    // Create progress bar if it doesn't exist
    const progressContainer = document.querySelector('.progress-container') || document.createElement('div');
    progressContainer.className = 'progress-container';

    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressContainer.appendChild(progressBar);

    if (!document.querySelector('.progress-container')) {
        document.body.prepend(progressContainer);
    }

    window.addEventListener('scroll', function () {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;

        const bar = document.querySelector('.progress-bar');
        if (bar) {
            bar.style.width = progress + '%';
        }
    });
}

/**
 * Back to Top Button
 * Appears when user scrolls down and scrolls back to top
 */
function initBackToTop() {
    // Create button if it doesn't exist
    let backToTopBtn = document.querySelector('.back-to-top');

    if (!backToTopBtn) {
        backToTopBtn = document.createElement('button');
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.innerHTML = '&#8679;'; // Up arrow symbol
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        document.body.appendChild(backToTopBtn);
    }

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Active Navigation Highlighting
 * Highlights the current section in the navigation based on scroll position
 */
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id], h2[id], h3[id], h4[id]');
    const navLinks = document.querySelectorAll('nav a');

    if (sections.length === 0 || navLinks.length === 0) {
        return;
    }

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 150; // Offset for header

        let currentSection = null;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section;
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (currentSection) {
                const linkHref = link.getAttribute('href');
                const sectionId = '#' + currentSection.id;

                if (linkHref === sectionId) {
                    link.classList.add('active');
                }
            }
        });
    }

    // Update on scroll
    window.addEventListener('scroll', updateActiveNav);

    // Update on page load
    updateActiveNav();
}

/**
 * Smooth Scroll for Anchor Links
 * Provides smooth scrolling when clicking navigation links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Section Animations on Scroll
 * Adds animation when sections come into view
 */
function initSectionAnimations() {
    const sections = document.querySelectorAll('section');

    if (sections.length === 0) {
        return;
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(function (section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

/**
 * Add Keyboard Navigation Support
 * Allows users to navigate using keyboard arrows
 */
document.addEventListener('keydown', function (e) {
    const currentScroll = window.scrollY;
    const windowHeight = window.innerHeight;

    // Down arrow - scroll down
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        window.scrollTo({
            top: currentScroll + windowHeight * 0.8,
            behavior: 'smooth'
        });
    }

    // Up arrow - scroll up
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        window.scrollTo({
            top: Math.max(0, currentScroll - windowHeight * 0.8),
            behavior: 'smooth'
        });
    }

    // Home key - scroll to top
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // End key - scroll to bottom
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({
            top: document.documentElement.scrollHeight,
            behavior: 'smooth'
        });
    }
});

/**
 * Print Page Function
 * Enhanced print functionality
 */
function printPage() {
    window.print();
}

// Expose print function globally
window.printPage = printPage;

