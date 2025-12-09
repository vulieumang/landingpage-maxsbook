// Vintage Book Landing Page - Enhanced JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.wisdom-box, .values-list li, .notice-box, .contact-item, .footer-quote'
    );

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Add hover effect to book cover
    const bookCover = document.querySelector('.book-cover');
    if (bookCover) {
        bookCover.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        bookCover.addEventListener('mouseleave', function () {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    }

    // Add click effect to contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function () {
            const link = this.querySelector('a');
            if (link) {
                link.click();
            }
        });

        // Make keyboard accessible
        item.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const link = this.querySelector('a');
                if (link) {
                    link.click();
                }
            }
        });
    });

    // Add parallax effect to ornaments
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const ornaments = document.querySelectorAll('.cover-ornament');

        ornaments.forEach((ornament, index) => {
            const speed = index === 0 ? 0.5 : -0.5;
            ornament.style.transform = `translateX(-50%) translateY(${scrolled * speed}px)`;
        });
    });

    // Add typing effect to chapter titles (optional)
    const chapterTitles = document.querySelectorAll('.chapter-title');
    chapterTitles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.opacity = '1';

        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                title.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);
    });

    // Add smooth scroll for internal links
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

    // Add page turn sound effect (optional - commented out)
    // const pages = document.querySelectorAll('.page');
    // pages.forEach(page => {
    //     page.addEventListener('mouseenter', function() {
    //         // Play subtle page turn sound
    //     });
    // });

    // Mobile touch improvements
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');

        // Prevent double-tap zoom on buttons
        const buttons = document.querySelectorAll('.contact-item, .values-list li');
        buttons.forEach(button => {
            button.addEventListener('touchend', function (e) {
                e.preventDefault();
                this.click();
            }, { passive: false });
        });
    }

    // Add loading animation
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');

        // Fade in page wrapper
        const pageWrapper = document.querySelector('.page-wrapper');
        if (pageWrapper) {
            pageWrapper.style.opacity = '0';
            pageWrapper.style.transform = 'translateY(30px)';

            setTimeout(() => {
                pageWrapper.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                pageWrapper.style.opacity = '1';
                pageWrapper.style.transform = 'translateY(0)';
            }, 100);
        }
    });

    // Add print styles trigger
    window.addEventListener('beforeprint', function () {
        document.body.classList.add('printing');
    });

    window.addEventListener('afterprint', function () {
        document.body.classList.remove('printing');
    });

    console.log('📚 MAXS BOOK - Vintage Landing Page Loaded');
});
