/**
 * Premier Schools Exhibition Landing Page
 * Interactive JavaScript - Sliders, Form Handling, and Animations
 */

/* ========================================
   Utility Functions
   ======================================== */

/**
 * Check if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get mobile breakpoint
 */
const isMobile = () => {
  return window.matchMedia('(max-width: 768px)').matches;
};

/**
 * Add event listener with optional dependency on prefers-reduced-motion
 */
const addEventWithMotionCheck = (element, event, callback, skipMotionCheck = false) => {
  if (!skipMotionCheck && prefersReducedMotion()) return;
  if (element) element.addEventListener(event, callback);
};

/* ========================================
   School Categories Slider
   ======================================== */

class SchoolCategoriesSlider {
  constructor() {
    this.slider = document.querySelector('.school-categories__slider');
    this.track = document.querySelector('.school-categories__track');
    this.cards = document.querySelectorAll('.school-card');
    this.prevBtn = document.querySelector('.school-categories__prev');
    this.nextBtn = document.querySelector('.school-categories__next');
    this.dots = document.querySelectorAll('.school-categories__dot');
    this.currentIndex = 0;
    
    this.init();
  }

  init() {
    if (!isMobile() || this.cards.length === 0) return;
    
    this.attachEventListeners();
    this.enableTouchScroll();
  }

  attachEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.previousSlide());
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }
    
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && index > 0) {
          this.goToSlide(index - 1);
        } else if (e.key === 'ArrowRight' && index < this.cards.length - 1) {
          this.goToSlide(index + 1);
        }
      });
    });
  }

  nextSlide() {
    const next = (this.currentIndex + 1) % this.cards.length;
    this.goToSlide(next);
  }

  previousSlide() {
    const prev = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
    this.goToSlide(prev);
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateDisplay();
  }

  updateDisplay() {
    // Update dots
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('school-categories__dot--active', i === this.currentIndex);
      dot.setAttribute('aria-selected', i === this.currentIndex);
    });
    
    // Scroll to card
    const card = this.cards[this.currentIndex];
    if (this.slider && card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  enableTouchScroll() {
    if (!this.slider) return;
    
    let isScrolling = false;
    let startX = 0;
    let scrollLeft = 0;
    
    this.slider.addEventListener('mousedown', (e) => {
      isScrolling = true;
      startX = e.pageX - this.slider.offsetLeft;
      scrollLeft = this.slider.scrollLeft;
    });
    
    this.slider.addEventListener('mouseleave', () => {
      isScrolling = false;
    });
    
    this.slider.addEventListener('mouseup', () => {
      isScrolling = false;
    });
    
    this.slider.addEventListener('mousemove', (e) => {
      if (!isScrolling) return;
      e.preventDefault();
      const x = e.pageX - this.slider.offsetLeft;
      const walk = (x - startX) * 1;
      this.slider.scrollLeft = scrollLeft - walk;
    });
    
    // Touch support
    let touchStartX = 0;
    this.slider.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    });
    
    this.slider.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          this.nextSlide();
        } else {
          this.previousSlide();
        }
      }
    });
  }
}

/* ========================================
   Exhibition Slider
   ======================================== */

class ExhibitionSlider {
  constructor() {
    this.track = document.querySelector('.exhibitions__track');
    this.cards = document.querySelectorAll('.exhibition-card');
    this.prevBtn = document.querySelector('.exhibitions__prev');
    this.nextBtn = document.querySelector('.exhibitions__next');
    this.dots = document.querySelectorAll('.exhibitions__dot');
    this.currentIndex = 0;
    this.autoplayInterval = null;
    this.autoplayDelay = 6000;
    
    this.init();
  }

  init() {
    if (this.cards.length === 0) return;
    
    this.attachEventListeners();
    
    // Start autoplay on mobile only
    if (isMobile()) {
      this.startAutoplay();
    }
  }

  attachEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.previousSlide());
    }
    
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }
    
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && index > 0) {
          this.goToSlide(index - 1);
        } else if (e.key === 'ArrowRight' && index < this.cards.length - 1) {
          this.goToSlide(index + 1);
        }
      });
    });
    
    // Pause/play on hover and focus
    const container = document.querySelector('.exhibitions__container');
    if (container) {
      container.addEventListener('mouseenter', () => this.pauseAutoplay());
      container.addEventListener('mouseleave', () => this.startAutoplay());
      container.addEventListener('focusin', () => this.pauseAutoplay());
      container.addEventListener('focusout', () => this.startAutoplay());
    }
  }

  nextSlide() {
    const next = (this.currentIndex + 1) % this.cards.length;
    this.goToSlide(next);
  }

  previousSlide() {
    const prev = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
    this.goToSlide(prev);
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateDisplay();
    this.pauseAutoplay();
    this.startAutoplay();
  }

  updateDisplay() {
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('exhibitions__dot--active', i === this.currentIndex);
      dot.setAttribute('aria-selected', i === this.currentIndex);
    });
  }

  startAutoplay() {
    if (prefersReducedMotion() || !isMobile()) return;
    
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoplayDelay);
  }

  pauseAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
    }
  }
}

/* ========================================
   Form Handling
   ======================================== */

class FormHandler {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e, form));
      
      // Real-time validation feedback
      form.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('change', () => this.validateField(field));
      });
    });
  }

  validateField(field) {
    const isValid = field.checkValidity();
    
    if (field.value) {
      field.setAttribute('data-validated', 'true');
      field.setAttribute('aria-invalid', !isValid);
    }
  }

  handleSubmit(e, form) {
    e.preventDefault();
    
    // Validate all fields
    let isFormValid = true;
    form.querySelectorAll('input, select, textarea').forEach(field => {
      if (!field.checkValidity()) {
        isFormValid = false;
        this.validateField(field);
      }
    });
    
    if (isFormValid) {
      this.submitForm(form);
    } else {
      // Focus on first invalid field
      const firstInvalid = form.querySelector('input:invalid, select:invalid, textarea:invalid');
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  submitForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Log form data (in production, send to server)
    console.log('Form submitted:', data);
    
    // Show success message
    const successMsg = document.createElement('div');
    successMsg.setAttribute('role', 'alert');
    successMsg.setAttribute('aria-live', 'polite');
    successMsg.className = 'form__success';
    successMsg.textContent = 'Thank you! We will contact you soon.';
    
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.parentElement.insertBefore(successMsg, submitBtn.nextSibling);
    
    // Reset form
    setTimeout(() => {
      form.reset();
      successMsg.remove();
    }, 3000);
  }
}

/* ========================================
   Scroll Animations
   ======================================== */

class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    };
    
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      this.observerOptions
    );
    
    this.init();
  }

  init() {
    // Observe all cards and sections for scroll animations
    document.querySelectorAll('.school-card, .exhibition-card, .stats__item, .pre-schedule').forEach(el => {
      this.observer.observe(el);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !prefersReducedMotion()) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }
}

/* ========================================
   Accessibility Enhancements
   ======================================== */

class AccessibilityEnhancements {
  constructor() {
    this.init();
  }

  init() {
    this.enhanceSkipLinks();
    this.improveKeyboardNavigation();
    this.addAriaLiveRegions();
  }

  enhanceSkipLinks() {
    const skipLinks = document.querySelectorAll('.skip-to-content');
    skipLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.focus();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  improveKeyboardNavigation() {
    // Make all interactive elements keyboard accessible
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
      }
    });
    
    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-nav');
    });
  }

  addAriaLiveRegions() {
    // Create live regions for dynamic content
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
  }
}

/* ========================================
   Initialize Everything
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize school categories slider
  new SchoolCategoriesSlider();
  
  // Initialize exhibition slider
  new ExhibitionSlider();
  
  // Initialize form handling
  new FormHandler();
  
  // Initialize scroll animations
  new ScrollAnimations();
  
  // Initialize accessibility features
  new AccessibilityEnhancements();
  
  console.log('Premier Schools Exhibition Landing Page - Initialized');
});

/* ========================================
   Additional Utility Functions
   ======================================== */

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Print styles
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @media print {
      .header, .footer, .hero__controls, .hero__dots,
      .school-categories__controls, .school-categories__dots,
      .exhibitions__controls, .exhibitions__dots {
        display: none !important;
      }
      
      body {
        font-size: 12pt;
        color: #000;
      }
    }
  `;
  document.head.appendChild(style);
}

const slider = document.getElementById("slider");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () => {
  slider.scrollBy({
    left: 380,
    behavior: "smooth",
  });
});

prev.addEventListener("click", () => {
  slider.scrollBy({
    left: -380,
    behavior: "smooth",
  });
});