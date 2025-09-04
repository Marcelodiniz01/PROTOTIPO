document.addEventListener('DOMContentLoaded', function() {
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const contactForm = document.getElementById('contactForm');
    const navbar = document.querySelector('.navbar');
    
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }
    
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    function smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - 80; 
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            smoothScroll(target);
        });
    });
    
    const heroButtons = document.querySelectorAll('.hero-buttons a');
    heroButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                smoothScroll(href);
            }
        });
    });
    
    function handleNavbarScroll() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.98)';
            navbar.style.borderBottom = '1px solid rgba(236, 112, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.borderBottom = '1px solid rgba(236, 112, 0, 0.1)';
        }
    }
    
    function setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                        
                        if (entry.target.classList.contains('skill-item')) {
                            animateSkillProgress(entry.target);
                        }
                        
                        if (entry.target.classList.contains('stat')) {
                            animateStatCounter(entry.target);
                        }
                        
                        if (entry.target.classList.contains('project-card')) {
                            entry.target.style.animationDelay = `${index * 0.2}s`;
                        }
                        
                    }, index * 150); 
                }
            });
        }, observerOptions);
        
        const revealElements = document.querySelectorAll('[data-reveal]');
        revealElements.forEach((element, index) => {
            observer.observe(element);
        });
        
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((item, index) => {
            observer.observe(item);
        });
        
        const stats = document.querySelectorAll('.stat');
        stats.forEach((stat, index) => {
            observer.observe(stat);
        });
        
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            observer.observe(card);
        });
    }
    
    function animateSkillProgress(skillItem) {
        if (skillItem.classList.contains('progress-animated')) return;
        skillItem.classList.add('progress-animated');
        
        const progressBar = skillItem.querySelector('.progress-bar');
        const progressFill = skillItem.querySelector('.progress-fill');
        const progressText = skillItem.querySelector('.progress-text');
        
        if (progressBar && progressFill) {
            const targetProgress = parseInt(progressBar.getAttribute('data-progress'));
            
            progressBar.style.boxShadow = '0 0 10px rgba(236, 112, 0, 0.3)';
            
            setTimeout(() => {
                progressFill.style.width = targetProgress + '%';
                progressFill.style.boxShadow = '0 0 15px rgba(236, 112, 0, 0.5)';
            }, 500);
            
            let currentProgress = 0;
            const increment = targetProgress / 100; 
            
            const counter = setInterval(() => {
                currentProgress += increment;
                if (currentProgress >= targetProgress) {
                    currentProgress = targetProgress;
                    clearInterval(counter);
                    progressFill.style.animation = 'glow 2s ease-in-out infinite';
                }
                if (progressText) {
                    progressText.textContent = Math.round(currentProgress) + '%';
                    progressText.style.color = '#EC7000';
                    progressText.style.fontWeight = '700';
                }
            }, 20); 
        }
    }
    
    function animateStatCounter(statElement) {
        if (statElement.classList.contains('counter-animated')) return;
        statElement.classList.add('counter-animated');
        
        const counter = statElement.querySelector('h3');
        const target = parseInt(counter.textContent);
        const increment = target / 80; 
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target + '+';
                clearInterval(timer);
                counter.style.animation = 'pulse 1s ease-in-out';
            } else {
                counter.textContent = Math.ceil(current) + '+';
            }
        }, 25);
    }
    
    let scrollTimeout;
    function handleScroll() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            handleNavbarScroll();
        }, 10);
    }
    
    window.addEventListener('scroll', handleScroll);
    
    function validateForm(formData) {
        const errors = [];
        
        if (!formData.name || formData.name.trim().length < 2) {
            errors.push('Nome deve ter pelo menos 2 caracteres');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            errors.push('Email deve ter um formato válido');
        }
        
        if (!formData.message || formData.message.trim().length < 10) {
            errors.push('Mensagem deve ter pelo menos 10 caracteres');
        }
        
        return errors;
    }
    
    function showFormMessage(message, isError = false) {

        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${isError ? 'error' : 'success'}`;
        messageDiv.textContent = message;
        
        messageDiv.style.padding = '1rem';
        messageDiv.style.borderRadius = '8px';
        messageDiv.style.marginTop = '1rem';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.fontWeight = '500';
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
        messageDiv.style.transition = 'all 0.3s ease';
        
        if (isError) {
            messageDiv.style.background = 'rgba(239, 68, 68, 0.1)';
            messageDiv.style.color = '#ef4444';
            messageDiv.style.border = '1px solid rgba(239, 68, 68, 0.3)';
        } else {
            messageDiv.style.background = 'rgba(236, 112, 0, 0.1)';
            messageDiv.style.color = '#EC7000';
            messageDiv.style.border = '1px solid rgba(236, 112, 0, 0.3)';
        }
        
        contactForm.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 100);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.opacity = '0';
                messageDiv.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    messageDiv.remove();
                }, 300);
            }
        }, 5000);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            const errors = validateForm(formData);
            
            if (errors.length > 0) {
                showFormMessage(errors.join('. '), true);
                return;
            }
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            submitButton.style.transform = 'scale(0.98)';
            submitButton.style.background = 'linear-gradient(135deg, #EC7000, #FF8C42)';
            
            setTimeout(() => {

                submitButton.textContent = originalText;
                submitButton.disabled = false;
                submitButton.style.transform = 'scale(1)';
                
                showFormMessage('Mensagem enviada com sucesso! Entrarei em contato em breve.');
                
                const inputs = contactForm.querySelectorAll('input, textarea');
                inputs.forEach((input, index) => {
                    setTimeout(() => {
                        input.style.transition = 'all 0.3s ease';
                        input.style.transform = 'scale(0.98)';
                        setTimeout(() => {
                            input.value = '';
                            input.style.transform = 'scale(1)';
                        }, 150);
                    }, index * 100);
                });
                
            }, 2000);
        });
    }
    

    function addButtonEffects() {
        const buttons = document.querySelectorAll('.btn, .social-link, .project-link');
        
        buttons.forEach(button => {

            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
                this.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                if (this.classList.contains('btn-primary')) {
                    this.style.boxShadow = '0 15px 35px rgba(236, 112, 0, 0.4)';
                }
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                if (this.classList.contains('btn-primary')) {
                    this.style.boxShadow = '0 10px 25px rgba(236, 112, 0, 0.3)';
                }
            });
            
            button.addEventListener('mousedown', function() {
                this.style.transform = 'translateY(0) scale(0.95)';
            });
            
            button.addEventListener('mouseup', function() {
                this.style.transform = 'translateY(-3px) scale(1)';
            });
        });
    }
    
    function addProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {

                this.style.boxShadow = '0 25px 50px rgba(236, 112, 0, 0.3)';
                this.style.borderColor = '#EC7000';
                
                const techTags = this.querySelectorAll('.tech-tag');
                techTags.forEach((tag, index) => {
                    setTimeout(() => {
                        tag.style.transform = 'translateY(-2px)';
                        tag.style.background = '#FF8C42';
                    }, index * 50);
                });
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
                this.style.borderColor = '#333333';
                
                const techTags = this.querySelectorAll('.tech-tag');
                techTags.forEach(tag => {
                    tag.style.transform = 'translateY(0)';
                    tag.style.background = '#EC7000';
                });
            });
        });
    }
    
    function addParallaxEffect() {
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            if (hero && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${rate * 0.5}px)`;
                heroImage.style.transform = `translateY(${rate * 0.8}px)`;
            }
        });
    }
    
    function addTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.innerHTML;
            heroTitle.innerHTML = '';
            heroTitle.style.opacity = '1';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                } else {

                    const cursor = document.createElement('span');
                    cursor.innerHTML = '|';
                    cursor.style.animation = 'blink 1s infinite';
                    cursor.style.color = '#EC7000';
                    heroTitle.appendChild(cursor);
                    

                    setTimeout(() => {
                        if (cursor.parentNode) {
                            cursor.remove();
                        }
                    }, 3000);
                }
            };
            
            setTimeout(typeWriter, 1000);
        }
    }
    
    function addBlinkAnimation() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes blink {
                0%, 50% { opacity: 1; }
                51%, 100% { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    function addFloatingParticles() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 4 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = Math.random() > 0.5 ? '#EC7000' : '#FF8C42';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = Math.random() * 0.5 + 0.2;
            particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
            particle.style.pointerEvents = 'none';
            
            hero.appendChild(particle);
        }
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0% { transform: translateY(100vh) rotate(0deg); }
                100% { transform: translateY(-100px) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    function addNavLinkRipple() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.style.position = 'absolute';
                ripple.style.background = 'rgba(236, 112, 0, 0.3)';
                ripple.style.borderRadius = '50%';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.pointerEvents = 'none';
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    function init() {
        setupIntersectionObserver();
        addButtonEffects();
        addProjectCardEffects();
        addParallaxEffect();
        addBlinkAnimation();
        addTypingEffect();
        addFloatingParticles();
        addNavLinkRipple();
        
        setTimeout(() => {
            handleScroll();
        }, 100);
        
        document.body.classList.add('loaded');
    }
    
    init();
    
    if (window.innerWidth <= 768) {

        window.removeEventListener('scroll', addParallaxEffect);
    }
    
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleGesture();
    });
    
    function handleGesture() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {

                console.log('Swipe up detected');
            } else {

                console.log('Swipe down detected');
            }
        }
    }
    
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    lazyLoadImages();
});

