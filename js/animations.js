/* ==========================================================================
   ANGLE / DEEPAK PHOTOGRAPHY - ANIMATIONS SYSTEM JAVASCRIPT
   Scroll Reveal, 3D Tilt, Custom Lens Cursor, Scroll Progress, Shutter Micro-Interactions, Ambient Canvas
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initScrollProgress();
  initCustomCursor();
  init3DTilt();
  initAmbientCanvas();
  initShutterEffects();
});

/**
 * 1. SCROLL REVEAL (IntersectionObserver)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Optionally unobserve if we only want one-time animation
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 2. TOP SCROLL PROGRESS BAR
 */
function initScrollProgress() {
  let progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);
  }

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/**
 * 3. LUXURY CAMERA LENS CUSTOM CURSOR
 */
function initCustomCursor() {
  // Check if coarse pointer (touch device)
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let dot = document.querySelector('.cursor-dot');
  let ring = document.querySelector('.cursor-ring');

  if (!dot) {
    dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
  }
  if (!ring) {
    ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.appendChild(ring);
  }

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  }, { passive: true });

  // Smooth lerp for ring follower
  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderCursor);
  };
  requestAnimationFrame(renderCursor);

  // Hover states on interactive elements
  const hoverTargets = 'a, button, .portfolio-card, .service-card, .price-card, .tilt-card, input, select, textarea, .filter-btn';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.remove('cursor-hover');
    }
  });
}

/**
 * 4. 3D CARD TILT ON MOUSEMOVE
 */
function init3DTilt() {
  const cards = document.querySelectorAll('.tilt-card, .service-card, .portfolio-card, .pricing-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8; // Pitch max 8deg
      const rotateY = ((x - centerX) / centerX) * 8;  // Yaw max 8deg

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

      // Move shimmer glow spot
      const before = card.querySelector('::before');
      if (before) {
        card.style.setProperty('--shine-x', `${x}px`);
        card.style.setProperty('--shine-y', `${y}px`);
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/**
 * 5. AMBIENT BOKEH PARTICLES CANVAS
 */
function initAmbientCanvas() {
  let canvas = document.getElementById('ambient-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'ambient-canvas';
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  window.addEventListener('resize', resize);
  resize();

  class BokehParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height + height;
      this.size = Math.random() * 18 + 4;
      this.speedY = Math.random() * 0.4 + 0.1;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.alpha = Math.random() * 0.35 + 0.05;
      this.color = Math.random() > 0.4 ? '243, 207, 101' : '212, 175, 55';
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -30) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
      ctx.shadowBlur = 15;
      ctx.shadowColor = `rgba(${this.color}, 0.5)`;
      ctx.fill();
    }
  }

  const particleCount = Math.min(25, Math.floor(window.innerWidth / 50));
  for (let i = 0; i < particleCount; i++) {
    const p = new BokehParticle();
    p.y = Math.random() * height; // distribute initially
    particles.push(p);
  }

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  };

  animate();
}

/**
 * 6. CAMERA SHUTTER FLASH MICRO-INTERACTION
 */
function initShutterEffects() {
  let shutter = document.querySelector('.shutter-overlay');
  if (!shutter) {
    shutter = document.createElement('div');
    shutter.className = 'shutter-overlay';
    document.body.appendChild(shutter);
  }

  const triggerShutter = () => {
    shutter.classList.remove('flash');
    void shutter.offsetWidth; // Trigger reflow
    shutter.classList.add('flash');
  };

  // Add click listener to shutter buttons and CTA buttons
  document.querySelectorAll('.btn-gold, .shutter-btn, .portfolio-card, #header-book-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Don't interrupt navigation links if opening external tabs
      triggerShutter();
    });
  });
}
