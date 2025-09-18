document.addEventListener("DOMContentLoaded", function() {
        // Typing effect for hero section
        const words = ["Youtuber", "Web Developer", "Video Editor"];
        const typingTextElement = document.getElementById("typing-text");
        let wordIndex = 0, charIndex = 0;
        function type() { if (!typingTextElement) return; const currentWord = words[wordIndex]; if (charIndex < currentWord.length) { typingTextElement.textContent += currentWord.charAt(charIndex); charIndex++; setTimeout(type, 100); } else { setTimeout(erase, 1500); } }
        function erase() { if (!typingTextElement) return; const currentWord = words[wordIndex]; if (charIndex > 0) { typingTextElement.textContent = currentWord.substring(0, charIndex - 1); charIndex--; setTimeout(erase, 50); } else { wordIndex = (wordIndex + 1) % words.length; setTimeout(type, 500); } }
        type();

        // GENERAL: Animate on scroll
        const animateSections = document.querySelectorAll(".animate-on-scroll, .fade-in-up, .edu-card");
        const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible', 'visible'); observer.unobserve(entry.target); } }); }, { threshold: 0.1 });
        animateSections.forEach(section => observer.observe(section));

        // Custom cursor
        const customCursor = document.getElementById('custom-cursor');
        if (customCursor) { document.addEventListener('mousemove', (e) => { customCursor.style.left = e.clientX + 'px'; customCursor.style.top = e.clientY + 'px'; }); const hoverTargets = document.querySelectorAll('a, button, .skill-card, .card'); hoverTargets.forEach(target => { target.addEventListener('mouseenter', () => customCursor.style.transform = 'translate(-50%, -50%) scale(1.8)'); target.addEventListener('mouseleave', () => customCursor.style.transform = 'translate(-50%, -50%) scale(1)'); }); }

        // Theme toggle
        const themeToggleBtn = document.getElementById('theme-toggle');
        if (themeToggleBtn) { const themeIcon = themeToggleBtn.querySelector('i'); const body = document.body; if (localStorage.getItem('theme') === 'dark') { body.classList.add('dark-theme'); themeIcon.classList.replace('fa-moon', 'fa-sun'); } themeToggleBtn.addEventListener('click', () => { body.classList.toggle('dark-theme'); if (body.classList.contains('dark-theme')) { themeIcon.classList.replace('fa-moon', 'fa-sun'); localStorage.setItem('theme', 'dark'); } else { themeIcon.classList.replace('fa-sun', 'fa-moon'); localStorage.setItem('theme', 'light'); } }); }

        // Mobile menu toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navbarLinks = document.querySelector('.navbar-links');
        if (menuToggle && navbarLinks) { menuToggle.addEventListener('click', () => { navbarLinks.classList.toggle('active'); const icon = menuToggle.querySelector('i'); icon.classList.toggle('fa-bars'); icon.classList.toggle('fa-times'); }); document.querySelectorAll('.navbar-links a').forEach(link => { link.addEventListener('click', () => { navbarLinks.classList.remove('active'); const icon = menuToggle.querySelector('i'); icon.classList.add('fa-bars'); icon.classList.remove('fa-times'); }); }); }

        // About section reveal animation
        const aboutContent = document.querySelector('#about .about-content');
        if (aboutContent) { const aboutObserver = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { aboutContent.classList.add('is-visible'); aboutObserver.unobserve(aboutContent); } }); }, { threshold: 0.3 }); aboutObserver.observe(aboutContent); }

        // Project Cards Z-Index Stacking
        const stackProjectCards = Array.from(document.querySelectorAll('.stack-project-card'));
        if (stackProjectCards.length > 0) {
            const projStackObserver = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (window.innerWidth > 768) {
                            if (entry.isIntersecting) {
                                stackProjectCards.forEach(card => card.style.zIndex = 1);
                                entry.target.style.zIndex = 10;
                            }
                        }
                    });
                },
                { threshold: 0.5 }
            );
            stackProjectCards.forEach(card => projStackObserver.observe(card));
        }

        // Skill Card Flip on Mobile
        const skillCards = document.querySelectorAll('#skills .card');
        skillCards.forEach(card => {
            card.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    this.classList.toggle('is-flipped');
                }
            });
        });

        // Certifications Carousel Logic
        const certsTrack = document.getElementById('certs-carousel-track');
        const certsCards = document.querySelectorAll('#certifications .carousel-card');
        const prevCertBtn = document.querySelector('#certifications .prev-btn');
        const nextCertBtn = document.querySelector('#certifications .next-btn');
        const certsDotsContainer = document.getElementById('certs-dots-container');
        let currentCertIndex = 0;
        
        function updateCertsCarousel() {
            if (certsCards.length === 0) return;
            const cardWidth = certsCards[0].offsetWidth;
            certsTrack.style.transform = `translateX(${-currentCertIndex * cardWidth}px)`;
            updateCertsDots();
        }

        function updateCertsDots() {
            certsDotsContainer.innerHTML = '';
            certsCards.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (index === currentCertIndex) {
                    dot.classList.add('active');
                }
                dot.addEventListener('click', () => {
                    currentCertIndex = index;
                    updateCertsCarousel();
                });
                certsDotsContainer.appendChild(dot);
            });
        }
        
        nextCertBtn.addEventListener('click', () => {
            currentCertIndex = (currentCertIndex + 1) % certsCards.length;
            updateCertsCarousel();
        });

        prevCertBtn.addEventListener('click', () => {
            currentCertIndex = (currentCertIndex - 1 + certsCards.length) % certsCards.length;
            updateCertsCarousel();
        });
        
        window.addEventListener('resize', updateCertsCarousel);
        updateCertsCarousel();
    });


// nikalna hai toh nikalooo neeche wala



    // Scroll animation for sections
    document.addEventListener("DOMContentLoaded", function() {
        const sections = document.querySelectorAll(".animate-on-scroll");
        const observerOptions = {
            root: null,
            rootMargin: "0px",
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });
    });