/*
  Small motion helpers for the cat store sections.
  - [data-reveal]: fades and slides in when it scrolls into view. Elements already on screen when the
    page loads are left alone, and nothing is hidden if this script does not run.
  - [data-cat-count]: counts up to its number once.
  Does nothing for visitors who ask their device for reduced motion.
*/
(function () {
  if (window.catMotionReady) return;
  window.catMotionReady = true;

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) return;

  function start() {
    var viewport = window.innerHeight;

    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('cat-waiting');
          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    document.querySelectorAll('[data-reveal]').forEach(function (element, index) {
      if (element.getBoundingClientRect().top < viewport * 0.92) return;
      element.style.transitionDelay = (element.dataset.reveal || 0) * 90 + 'ms';
      element.classList.add('cat-waiting');
      reveal.observe(element);
    });

    document.querySelectorAll('[data-cat-count]').forEach(function (element) {
      var target = parseInt(element.dataset.catCount, 10);
      if (!target) return;
      var began = null;
      function step(time) {
        if (began === null) began = time;
        var progress = Math.min((time - began) / 1100, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }
      element.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
