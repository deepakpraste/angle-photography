/* ==========================================================================
   DEEPAK PHOTOGRAPHY - STATS COUNTER JAVASCRIPT
   Smooth Number Animation on Intersection Scroll
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStatsCounter();
});

function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let hasAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
      const duration = 2000; // 2 seconds
      const frameDuration = 1000 / 60; // 60fps
      const totalFrames = Math.round(duration / frameDuration);
      let frame = 0;

      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out quadratic
        const currentCount = Math.round(target * (1 - Math.pow(1 - progress, 2)));
        
        counter.textContent = `${currentCount}+`;

        if (frame === totalFrames) {
          clearInterval(timer);
          counter.textContent = `${target}+`;
        }
      }, frameDuration);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) {
    observer.observe(statsSection);
  }
}
