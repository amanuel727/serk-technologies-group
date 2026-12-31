/**
 * SERK Technologies Group - Animated page headings
 * The first heading types itself once, then stays put. Headings further down
 * the page are always shown in full so they can be read at any moment.
 */
(function() {
  function init() {
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('.wpr-anim-text-type-clip').forEach(function(container, index) {
      if (container.getAttribute('data-serk-anim-running') === 'true') return;
      container.setAttribute('data-serk-anim-running', 'true');

      var b = container.querySelector('.wpr-anim-text-inner b');
      var cursor = container.querySelector('.wpr-anim-text-cursor');
      if (!b) return;
      var text = b.textContent.trim();
      b.classList.add('wpr-anim-text-visible');
      b.style.opacity = '1';

      if (index > 0 || reduced) {
        b.textContent = text;
        if (cursor) cursor.style.display = 'none';
        return;
      }

      container.setAttribute('aria-label', text);
      var shown = 0;
      (function step() {
        b.textContent = text.slice(0, ++shown);
        if (shown < text.length) setTimeout(step, 70);
      })();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
