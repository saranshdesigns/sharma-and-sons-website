/**
 * SHARMA & SONS - Interactive Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Mobile Menu Toggle --- */
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
            // Animate hamburger to X
            const bars = menuToggle.querySelectorAll('.bar');
            if (nav.classList.contains('active')) {
                bars[0].style.transform = 'translateY(7px) rotate(45deg)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                menuToggle.click();
            }
        });
    });

    /* --- 2. Sticky Header --- */
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --- 3. Scroll Reveal Animations utilizing Intersection Observer --- */
    const revealElements = document.querySelectorAll('.reveal, .reveal-scale, .reveal-stagger');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('active');

            // If it's the counter section and it's staggered, start the counter
            if (entry.target.classList.contains('counters')) {
                startCounters();
            }

            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));


    /* --- 4. Counter Animation --- */
    let countersStarted = false;
    const counters = document.querySelectorAll('.counter-val');

    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // 60fps approx

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    /* --- 5. Smooth Scroll Fallback (Optional, since html {scroll-behavior: smooth} handles mostly) --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* --- Quote Form Submission to WhatsApp --- */
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const inputs = this.querySelectorAll('input, select, textarea');
            const data = {
                name: inputs[0].value,
                company: inputs[1].value,
                phone: inputs[2].value,
                email: inputs[3].value,
                requirement: inputs[4].options[inputs[4].selectedIndex].text,
                details: inputs[5].value
            };
            const message = `Hello Sharma & Sons,\n\nI would like to request a quote based on the following details:\n\n*Name:* ${data.name}\n*Company:* ${data.company}\n*Phone:* ${data.phone}\n*Email:* ${data.email}\n*Requirement:* ${data.requirement}\n\n*Details:*\n${data.details}\n\nPlease get back to me. Thank you!`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/919981517034?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
