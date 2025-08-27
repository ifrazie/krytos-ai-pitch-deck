// CSP-Safe Enhanced Presentation Features (No Live Threat Feed)
// No external dependencies, no eval(), no string-based function execution

class CSPSafeEnhancements {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupAnimatedCounters();
        this.createParticleSystem();
        this.setupInteractiveElements();
        this.addVisualEffects();
        this.enhance3DTransitions();
    }
    
    // Animated counters without external libraries
    setupAnimatedCounters() {
        const counters = [
            { id: 'shortage-counter', target: 4.8, suffix: '', duration: 2000 },
            { id: 'filled-counter', target: 72, suffix: '', duration: 1500 },
            { id: 'tam-counter', target: 25.4, suffix: '', duration: 2500 },
            { id: 'sam-counter', target: 15, suffix: '', duration: 2000 },
            { id: 'som-counter', target: 150, suffix: '', duration: 1800 }
        ];
        
        counters.forEach(counter => {
            const element = document.getElementById(counter.id);
            if (element) {
                this.observeAndAnimate(element, counter);
            }
        });
    }
    
    observeAndAnimate(element, config) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(element, config);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    }
    
    animateCounter(element, { target, duration, suffix }) {
        const start = 0;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * easeOut;
            
            element.textContent = current.toFixed(1) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    // Simple particle system without external libraries
    createParticleSystem() {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.3;
        `;
        
        const ctx = canvas.getContext('2d');
        document.body.appendChild(canvas);
        
        const particles = [];
        const particleCount = 30;
        
        // Resize canvas
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Create particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
        
        // Animate particles
        const animateParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Bounce off edges
                if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1;
                if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1;
                
                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(79, 209, 199, ${particle.opacity})`;
                ctx.fill();
            });
            
            requestAnimationFrame(animateParticles);
        };
        
        animateParticles();
    }
    
    // Interactive elements without external dependencies
    setupInteractiveElements() {
        // Add hover effects to cards
        const cards = document.querySelectorAll('.stat-card, .benefit-card, .market-card, .member-card');
        
        cards.forEach(card => {
            // Create overlay
            const overlay = document.createElement('div');
            overlay.className = 'interactive-overlay';
            overlay.innerHTML = '<span>💡 Click for details</span>';
            overlay.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(45deg, rgba(79, 209, 199, 0.9), rgba(129, 230, 217, 0.9));
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
                border-radius: inherit;
                cursor: pointer;
                color: #1a365d;
                font-weight: bold;
            `;
            
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(overlay);
            
            // Hover effects
            card.addEventListener('mouseenter', () => {
                overlay.style.opacity = '1';
                card.style.transform = 'translateY(-5px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                overlay.style.opacity = '0';
                card.style.transform = 'translateY(0) scale(1)';
            });
            
            // Click handler
            card.addEventListener('click', () => {
                this.showInfoModal(card);
            });
        });
        
        // Add progressive disclosure to description cards
        this.setupProgressiveDisclosure();
    }
    
    setupProgressiveDisclosure() {
        const descriptionCards = document.querySelectorAll('.description-card');
        
        descriptionCards.forEach(card => {
            // Skip description cards that are on the "Our Solution" slide (slide-3)
            const solutionSlide = document.getElementById('slide-3');
            if (solutionSlide && solutionSlide.contains(card)) {
                return; // Skip adding "Read More" functionality to solution slide cards
            }
            
            const originalText = card.textContent;
            const shortText = originalText.substring(0, 80) + '...';
            
            card.innerHTML = `
                <div class="short-text">${shortText}</div>
                <div class="full-text" style="display: none;">${originalText}</div>
                <button class="expand-toggle" style="
                    background: none;
                    border: 1px solid #4fd1c7;
                    color: #4fd1c7;
                    padding: 4px 8px;
                    border-radius: 4px;
                    cursor: pointer;
                    margin-top: 8px;
                    font-size: 12px;
                ">Read More</button>
            `;
            
            const shortTextEl = card.querySelector('.short-text');
            const fullTextEl = card.querySelector('.full-text');
            const toggleBtn = card.querySelector('.expand-toggle');
            
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                if (fullTextEl.style.display === 'none') {
                    shortTextEl.style.display = 'none';
                    fullTextEl.style.display = 'block';
                    toggleBtn.textContent = 'Read Less';
                } else {
                    shortTextEl.style.display = 'block';
                    fullTextEl.style.display = 'none';
                    toggleBtn.textContent = 'Read More';
                }
            });
        });
    }
    
    showInfoModal(card) {
        const modal = document.createElement('div');
        modal.className = 'info-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const content = document.createElement('div');
        content.style.cssText = `
            background: linear-gradient(135deg, #1a365d 0%, #2d3748 100%);
            padding: 2rem;
            border-radius: 12px;
            max-width: 500px;
            color: white;
            transform: scale(0.8);
            transition: transform 0.3s ease;
            border: 1px solid rgba(79, 209, 199, 0.3);
        `;
        
        const cardTitle = card.querySelector('h3')?.textContent || 'Information';
        const cardText = card.querySelector('p')?.textContent || 'Additional details about this item.';
        
        content.innerHTML = `
            <h3 style="color: #4fd1c7; margin-bottom: 1rem;">${cardTitle}</h3>
            <p style="margin-bottom: 1.5rem; line-height: 1.6;">${cardText}</p>
            <div style="text-align: center;">
                <button class="close-modal" style="
                    background: #4fd1c7;
                    color: #1a365d;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: bold;
                ">Close</button>
            </div>
        `;
        
        modal.appendChild(content);
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            content.style.transform = 'scale(1)';
        }, 10);
        
        // Close handlers
        const closeBtn = content.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => modal.remove());
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Close on escape
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
    
    // Visual effects without external libraries
    addVisualEffects() {
        // Add mouse parallax effect
        this.setupMouseParallax();
        
        // Add slide entrance animations
        this.enhanceSlideAnimations();
    }
    

    
    setupMouseParallax() {
        document.addEventListener('mousemove', (e) => {
            const mouseX = (e.clientX / window.innerWidth) - 0.5;
            const mouseY = (e.clientY / window.innerHeight) - 0.5;
            
            const cards = document.querySelectorAll('.stat-card, .benefit-card, .market-card');
            cards.forEach((card, index) => {
                const speed = (index % 3 + 1) * 2;
                const currentTransform = card.style.transform || '';
                
                if (!currentTransform.includes('scale')) {
                    card.style.transform = `translateX(${mouseX * speed}px) translateY(${mouseY * speed}px)`;
                }
            });
        });
    }
    
    enhanceSlideAnimations() {
        // Override the original presentation's animateSlideContent method
        if (window.presentation) {
            const originalAnimate = window.presentation.animateSlideContent.bind(window.presentation);
            
            window.presentation.animateSlideContent = () => {
                originalAnimate();
                this.addEnhancedSlideAnimations();
            };
        }
    }
    
    addEnhancedSlideAnimations() {
        const currentSlide = document.getElementById(`slide-${window.presentation?.currentSlide || 1}`);
        if (!currentSlide) return;
        
        const elements = currentSlide.querySelectorAll('.stat-card, .benefit-card, .market-card, .member-card, .year-card');
        
        elements.forEach((element, index) => {
            element.style.transform = 'translateY(30px) rotateX(15deg)';
            element.style.opacity = '0';
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                element.style.transform = 'translateY(0) rotateX(0deg)';
                element.style.opacity = '1';
            }, index * 100);
        });
    }
    
    // Enhanced 3D transitions without external libraries
    enhance3DTransitions() {
        const slides = document.querySelectorAll('.slide');
        slides.forEach(slide => {
            slide.style.transformStyle = 'preserve-3d';
            slide.style.perspective = '1000px';
        });
        
        // Add 3D hover effects to cards
        const cards = document.querySelectorAll('.stat-card, .benefit-card, .market-card, .member-card');
        cards.forEach(card => {
            card.style.transformStyle = 'preserve-3d';
            card.style.transition = 'transform 0.3s ease';
            
            card.addEventListener('mouseenter', () => {
                if (!card.style.transform.includes('scale')) {
                    card.style.transform = 'translateZ(10px) rotateY(5deg) rotateX(5deg)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (!card.style.transform.includes('scale')) {
                    card.style.transform = 'translateZ(0) rotateY(0deg) rotateX(0deg)';
                }
            });
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for the main presentation to initialize
    setTimeout(() => {
        new CSPSafeEnhancements();
    }, 100);
});