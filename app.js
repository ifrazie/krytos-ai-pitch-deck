class PitchDeckPresentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 9; // Updated from 8 to 9
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateProgress();
        this.updateNavigationButtons();
        this.setupKeyboardNavigation();
    }

    setupEventListeners() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.addEventListener('click', () => this.previousSlide());
        nextBtn.addEventListener('click', () => this.nextSlide());
    }

    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                this.previousSlide();
            } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                this.nextSlide();
            } else if (e.key === 'Home') {
                e.preventDefault();
                this.goToSlide(1);
            } else if (e.key === 'End') {
                e.preventDefault();
                this.goToSlide(this.totalSlides);
            }
        });
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides) {
            return;
        }

        // Hide current slide
        const currentSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.classList.remove('active');
            
            // Add transition class based on direction
            if (slideNumber > this.currentSlide) {
                currentSlideElement.classList.add('prev');
            } else {
                currentSlideElement.classList.remove('prev');
            }
        }

        // Update current slide
        this.currentSlide = slideNumber;

        // Show new slide
        const newSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (newSlideElement) {
            // Remove any previous transition classes
            newSlideElement.classList.remove('prev');
            
            // Add active class after a brief delay for smooth transition
            setTimeout(() => {
                newSlideElement.classList.add('active');
            }, 50);
        }

        // Update UI
        this.updateProgress();
        this.updateNavigationButtons();
        this.animateSlideContent();
    }

    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressPercentage = (this.currentSlide / this.totalSlides) * 100;
        
        if (progressFill) {
            progressFill.style.width = `${progressPercentage}%`;
        }
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 1;
        }

        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides;
            nextBtn.textContent = this.currentSlide === this.totalSlides ? 'Finish' : 'Next →';
        }
    }

    animateSlideContent() {
        const currentSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (!currentSlideElement) return;

        // Remove any existing animation classes
        const animatableElements = currentSlideElement.querySelectorAll('.stat-card, .benefit-card, .market-card, .member-card, .year-card, .weakness-card, .strategy-item, .description-card');
        animatableElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
        });

        // Animate elements in sequence
        animatableElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Method to get current slide info (useful for debugging)
    getCurrentSlideInfo() {
        return {
            current: this.currentSlide,
            total: this.totalSlides,
            progress: (this.currentSlide / this.totalSlides) * 100
        };
    }
}

// Enhanced slide transition effects
class SlideTransitionManager {
    constructor(presentation) {
        this.presentation = presentation;
        this.setupTransitionEffects();
    }

    setupTransitionEffects() {
        // Add smooth scrolling behavior for better UX
        document.documentElement.style.scrollBehavior = 'smooth';
        
        // Add loading animation for initial slide
        this.addLoadingAnimation();
    }

    addLoadingAnimation() {
        const titleSlide = document.getElementById('slide-1');
        if (titleSlide) {
            const companyName = titleSlide.querySelector('.company-name');
            const subtitle = titleSlide.querySelector('.subtitle');
            
            if (companyName) {
                companyName.style.opacity = '0';
                companyName.style.transform = 'translateY(30px)';
                setTimeout(() => {
                    companyName.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    companyName.style.opacity = '1';
                    companyName.style.transform = 'translateY(0)';
                }, 500);
            }
            
            if (subtitle) {
                subtitle.style.opacity = '0';
                subtitle.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    subtitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    subtitle.style.opacity = '1';
                    subtitle.style.transform = 'translateY(0)';
                }, 800);
            }
        }
    }
}

// Utility functions for better user experience
class PresentationUtils {
    static addTouchSupport(presentation) {
        let startX, startY, distX, distY;
        const threshold = 50; // Minimum distance for swipe
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchmove', (e) => {
            e.preventDefault(); // Prevent scrolling
        });
        
        document.addEventListener('touchend', (e) => {
            distX = e.changedTouches[0].clientX - startX;
            distY = e.changedTouches[0].clientY - startY;
            
            if (Math.abs(distX) > Math.abs(distY) && Math.abs(distX) > threshold) {
                if (distX > 0) {
                    presentation.previousSlide();
                } else {
                    presentation.nextSlide();
                }
            }
        });
    }
    
    static addFullscreenSupport() {
        const fullscreenBtn = document.createElement('button');
        fullscreenBtn.textContent = '⛶';
        fullscreenBtn.className = 'nav-btn';
        fullscreenBtn.style.position = 'fixed';
        fullscreenBtn.style.top = '20px';
        fullscreenBtn.style.right = '20px';
        fullscreenBtn.style.width = '40px';
        fullscreenBtn.style.height = '40px';
        fullscreenBtn.style.padding = '0';
        fullscreenBtn.style.fontSize = '18px';
        fullscreenBtn.title = 'Toggle Fullscreen';
        
        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        });
        
        document.body.appendChild(fullscreenBtn);
    }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PitchDeckPresentation();
    const transitionManager = new SlideTransitionManager(presentation);
    
    // Add touch support for mobile devices
    PresentationUtils.addTouchSupport(presentation);
    
    // Add fullscreen support
    PresentationUtils.addFullscreenSupport();
    
    // Add presentation mode detection
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F11') {
            e.preventDefault();
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else {
                document.exitFullscreen();
            }
        }
    });
    
    // Auto-hide cursor after inactivity in fullscreen
    let cursorTimer;
    const hideCursor = () => {
        document.body.style.cursor = 'none';
    };
    
    const showCursor = () => {
        document.body.style.cursor = 'default';
        clearTimeout(cursorTimer);
        cursorTimer = setTimeout(hideCursor, 3000);
    };
    
    document.addEventListener('mousemove', showCursor);
    document.addEventListener('keydown', showCursor);
    
    // Initialize cursor timer
    showCursor();
    
    // Add slide indicator dots (optional enhancement)
    const addSlideIndicators = () => {
        const indicatorContainer = document.createElement('div');
        indicatorContainer.className = 'slide-indicators';
        indicatorContainer.style.cssText = `
            position: fixed;
            bottom: 80px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            z-index: 1000;
        `;
        
        for (let i = 1; i <= presentation.totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = 'indicator-dot';
            dot.style.cssText = `
                width: 8px;
                height: 8px;
                border-radius: 50%;
                border: none;
                background: rgba(255, 255, 255, 0.3);
                cursor: pointer;
                transition: background 0.3s ease;
            `;
            
            if (i === 1) {
                dot.style.background = 'rgba(79, 209, 199, 0.8)';
            }
            
            dot.addEventListener('click', () => {
                presentation.goToSlide(i);
                updateIndicators();
            });
            
            indicatorContainer.appendChild(dot);
        }
        
        const updateIndicators = () => {
            const dots = indicatorContainer.querySelectorAll('.indicator-dot');
            dots.forEach((dot, index) => {
                if (index + 1 === presentation.currentSlide) {
                    dot.style.background = 'rgba(79, 209, 199, 0.8)';
                } else {
                    dot.style.background = 'rgba(255, 255, 255, 0.3)';
                }
            });
        };
        
        // Override the original goToSlide method to update indicators
        const originalGoToSlide = presentation.goToSlide.bind(presentation);
        presentation.goToSlide = function(slideNumber) {
            originalGoToSlide(slideNumber);
            updateIndicators();
        };
        
        document.body.appendChild(indicatorContainer);
    };
    
    // Add slide indicators
    addSlideIndicators();
    
    // Expose presentation globally for debugging
    window.presentation = presentation;
});