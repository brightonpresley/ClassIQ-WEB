// slideshow.js - For any image carousels or slideshows
class Slideshow {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.slides = this.container.querySelectorAll('.slide');
        this.currentSlide = 0;
        this.interval = options.interval || 5000;
        this.autoPlay = options.autoPlay !== false;
        
        this.init();
    }
    
    init() {
        // Create navigation if needed
        this.createNavigation();
        
        // Start autoplay if enabled
        if (this.autoPlay) {
            this.startAutoPlay();
        }
        
        // Add event listeners for manual navigation
        this.addEventListeners();
    }
    
    createNavigation() {
        const prevBtn = document.createElement('button');
        const nextBtn = document.createElement('button');
        
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        
        prevBtn.className = 'slideshow-btn slideshow-prev';
        nextBtn.className = 'slideshow-btn slideshow-next';
        
        this.container.appendChild(prevBtn);
        this.container.appendChild(nextBtn);
    }
    
    addEventListeners() {
        const prevBtn = this.container.querySelector('.slideshow-prev');
        const nextBtn = this.container.querySelector('.slideshow-next');
        
        prevBtn.addEventListener('click', () => this.previousSlide());
        nextBtn.addEventListener('click', () => nextSlide());
        
        // Pause on hover
        this.container.addEventListener('mouseenter', () => this.pauseAutoPlay());
        this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.updateSlides();
    }
    
    previousSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.updateSlides();
    }
    
    updateSlides() {
        this.slides.forEach((slide, index) => {
            slide.style.display = index === this.currentSlide ? 'block' : 'none';
        });
    }
    
    startAutoPlay() {
        if (this.autoPlay) {
            this.autoPlayInterval = setInterval(() => this.nextSlide(), this.interval);
        }
    }
    
    pauseAutoPlay() {
        clearInterval(this.autoPlayInterval);
    }
}

// Initialize slideshows when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const slideshowElements = document.querySelectorAll('[data-slideshow]');
    slideshowElements.forEach(element => {
        new Slideshow(element.id, {
            interval: element.dataset.interval || 5000,
            autoPlay: element.dataset.autoplay !== 'false'
        });
    });
});