document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Toggle icon representation
            const icon = menuToggle.querySelector('i');
            if (icon) {
                const currentName = icon.getAttribute('data-lucide');
                if (currentName === 'menu') {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });

        // Close menu when clicking on nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }

    // ==========================================================================
    // Scroll Behavior & Active Links
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        let current = '';
        
        // Header blur/shadow on scroll
        if (window.scrollY > 20) {
            header.style.boxShadow = 'var(--shadow-md)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = 'none';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 120) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // Skills Tab Switcher
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            // Remove active states
            tabButtons.forEach(button => button.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Add active state to selected
            btn.classList.add('active');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
                
                // Animate bars inside the newly opened tab
                animateSkillBars(targetPane);
            }
        });
    });

    // ==========================================================================
    // Skills Bar Intersection Observer
    // ==========================================================================
    const skillsSection = document.querySelector('.skills');
    
    function animateSkillBars(container) {
        const skillBars = container.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            // Read target width from inline style attribute defined in HTML
            const style = bar.getAttribute('style');
            if (style && style.includes('width:')) {
                // Keep the width intact, layout handles animation on class change
                // Force a layout reflow to trigger CSS transitions
                bar.style.opacity = '1';
            }
        });
    }

    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activePane = document.querySelector('.tab-pane.active');
                    if (activePane) {
                        animateSkillBars(activePane);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(skillsSection);
    }

    // ==========================================================================
    // Projects Filter Logic
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            // Toggle active filter button
            filterButtons.forEach(button => button.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Apply a smooth scale transition effect
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================================================
    // Contact Form Handling & Validation
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Reset statuses
            let isFormValid = true;
            formStatus.className = 'form-status';
            formStatus.textContent = '';
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                const group = input.closest('.form-group');
                if (group) {
                    group.classList.remove('has-error');
                }
                
                // Check validity
                if (!input.checkValidity()) {
                    isFormValid = false;
                    if (group) {
                        group.classList.add('has-error');
                    }
                }
            });

            if (isFormValid) {
                // Disable button and show progress indicator
                formSubmitBtn.disabled = true;
                const originalText = formSubmitBtn.innerHTML;
                formSubmitBtn.innerHTML = `Sending... <span class="spinner"></span>`;
                
                // Simulate network latency (1.5 seconds)
                setTimeout(() => {
                    formStatus.classList.add('success');
                    formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                    
                    // Reset inputs and buttons
                    contactForm.reset();
                    formSubmitBtn.disabled = false;
                    formSubmitBtn.innerHTML = originalText;
                }, 1500);
            } else {
                formStatus.classList.add('error');
                formStatus.textContent = 'Please fill out all required fields correctly.';
            }
        });

        // Realtime check error clearing on input change
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                if (group && input.checkValidity()) {
                    group.classList.remove('has-error');
                }
            });
        });
    }
});
