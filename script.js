document.addEventListener("DOMContentLoaded", function () {

    /* =====================
       TYPING EFFECT
    ===================== */
    const words = ["Youtuber", "Web Developer", "Video Editor"];
    const typingTextElement = document.getElementById("typing-text");
    let wordIndex = 0, charIndex = 0;

    function type() {
        if (!typingTextElement) return;
        const currentWord = words[wordIndex];
        if (charIndex < currentWord.length) {
            typingTextElement.textContent += currentWord.charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 1500);
        }
    }
    function erase() {
        if (!typingTextElement) return;
        const currentWord = words[wordIndex];
        if (charIndex > 0) {
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        }
    }
    type();

    /* =====================
       NAVBAR: scroll shrink
    ===================== */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    /* =====================
       CUSTOM CURSOR
    ===================== */
    const customCursor = document.getElementById('custom-cursor');
    if (customCursor) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = e.clientX + 'px';
            customCursor.style.top = e.clientY + 'px';
        });
        const hoverTargets = document.querySelectorAll('a, button, .card, .edu-card, .stack-project-card');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => customCursor.classList.add('cursor-grow'));
            target.addEventListener('mouseleave', () => customCursor.classList.remove('cursor-grow'));
        });
    }

    /* =====================
       THEME TOGGLE
    ===================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');
        const body = document.body;
        // Default is light; dark-theme class = dark mode
        if (localStorage.getItem('theme') === 'dark') {
            body.classList.add('dark-theme');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            if (body.classList.contains('dark-theme')) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    /* =====================
       MOBILE MENU
    ===================== */
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');
    if (menuToggle && navbarLinks) {
        menuToggle.addEventListener('click', () => {
            navbarLinks.classList.toggle('active');
            document.body.style.overflow = navbarLinks.classList.contains('active') ? 'hidden' : '';
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
        document.querySelectorAll('.navbar-links a').forEach(link => {
            link.addEventListener('click', () => {
                navbarLinks.classList.remove('active');
                document.body.style.overflow = '';
                const icon = menuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            });
        });
    }

    /* =====================
       SCROLL REVEAL (all sections + edu cards)
    ===================== */
    const animateEls = document.querySelectorAll(".animate-on-scroll, .edu-card");
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible', 'visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animateEls.forEach(el => revealObserver.observe(el));

    /* =====================
       ABOUT SECTION REVEAL
    ===================== */
    const aboutContent = document.querySelector('#about .about-content');
    if (aboutContent) {
        const aboutObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    aboutContent.classList.add('is-visible');
                    aboutObserver.unobserve(aboutContent);
                }
            });
        }, { threshold: 0.2 });
        aboutObserver.observe(aboutContent);
    }

    /* =====================
       PROJECT CARDS Z-INDEX STACKING
    ===================== */
    const stackProjectCards = Array.from(document.querySelectorAll('.stack-project-card'));
    if (stackProjectCards.length > 0) {
        const projObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (window.innerWidth > 768 && entry.isIntersecting) {
                    stackProjectCards.forEach(c => c.style.zIndex = 1);
                    entry.target.style.zIndex = 10;
                }
            });
        }, { threshold: 0.5 });
        stackProjectCards.forEach(card => projObserver.observe(card));
    }

    /* =====================
       SKILL CARD FLIP (mobile tap)
    ===================== */
    const skillCards = document.querySelectorAll('#skills .card');
    skillCards.forEach(card => {
        card.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                this.classList.toggle('is-flipped');
            }
        });
    });

    /* =====================
       CERTIFICATIONS CAROUSEL
    ===================== */
    const certsTrack = document.getElementById('certs-carousel-track');
    const certsCards = document.querySelectorAll('#certifications .carousel-card');
    const prevCertBtn = document.querySelector('#certifications .prev-btn');
    const nextCertBtn = document.querySelector('#certifications .next-btn');
    const certsDotsContainer = document.getElementById('certs-dots-container');
    let currentCertIndex = 0;

    function updateCertsCarousel() {
        if (!certsCards.length) return;
        const cardWidth = certsCards[0].offsetWidth;
        certsTrack.style.transform = `translateX(${-currentCertIndex * cardWidth}px)`;
        updateCertsDots();
    }
    function updateCertsDots() {
        certsDotsContainer.innerHTML = '';
        certsCards.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === currentCertIndex) dot.classList.add('active');
            dot.addEventListener('click', () => { currentCertIndex = i; updateCertsCarousel(); });
            certsDotsContainer.appendChild(dot);
        });
    }
    if (nextCertBtn) {
        nextCertBtn.addEventListener('click', () => {
            currentCertIndex = (currentCertIndex + 1) % certsCards.length;
            updateCertsCarousel();
        });
    }
    if (prevCertBtn) {
        prevCertBtn.addEventListener('click', () => {
            currentCertIndex = (currentCertIndex - 1 + certsCards.length) % certsCards.length;
            updateCertsCarousel();
        });
    }
    window.addEventListener('resize', updateCertsCarousel);
    updateCertsCarousel();

    /* =====================
       SMOOTH SCROLL
    ===================== */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});