/* Pointer feedback for the Figma site shell. */
(function () {
  function init() {
    var menu = document.querySelector('.serk-mobile-menu');
    if (menu) {
      menu.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' || !menu.open) return;
        menu.open = false;
        menu.querySelector('summary').focus();
      });
      menu.addEventListener('click', function (event) {
        if (event.target.closest('nav a')) menu.open = false;
      });
    }

    // Adaptive crystal glass dock tone (switches smoothly between dark & light surfaces)
    var dock = document.querySelector('#serk-global-header .serk-nav-desktop');
    if (dock) {
      var dockTimer = 0;
      function parseRgb(str) {
        var m = str && str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (!m) return null;
        return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
      }
      function updateDockTone() {
        dockTimer = 0;
        if (!dock.offsetWidth || !dock.offsetHeight) return;
        // Layout position, so the tone is right even while the dock is tucked away.
        var cx = innerWidth / 2;
        var cy = dock.offsetTop + dock.offsetHeight / 2;
        var stack = document.elementsFromPoint(cx, cy);
        var bg = null;
        for (var i = 0; i < stack.length; i++) {
          var el = stack[i];
          if (dock === el || dock.contains(el) || el.id === 'serk-cursor-halo') continue;
          var style = getComputedStyle(el);
          if (style.pointerEvents === 'none') continue;
          var c = parseRgb(style.backgroundColor);
          if (c && c.a >= 0.45) {
            bg = c;
            break;
          }
        }
        if (!bg) bg = parseRgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
        var lum = 0.2126 * bg.r + 0.7152 * bg.g + 0.0722 * bg.b;
        dock.classList.toggle('serk-dock-light', lum > 140);
      }
      function scheduleDockTone() {
        if (!dockTimer) dockTimer = requestAnimationFrame(updateDockTone);
      }
      window.addEventListener('scroll', scheduleDockTone, { passive: true });

      // Tuck the dock away while reading down the page; bring it back on scroll up.
      var lastY = window.scrollY;
      window.addEventListener('scroll', function () {
        var y = Math.max(0, window.scrollY);
        if (y < 80) dock.classList.remove('serk-dock-hidden');
        else if (Math.abs(y - lastY) < 6) return;
        else dock.classList.toggle('serk-dock-hidden', y > lastY);
        lastY = y;
      }, { passive: true });

      window.addEventListener('resize', scheduleDockTone, { passive: true });
      updateDockTone();
      setTimeout(updateDockTone, 250);
    }

    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    var halo = document.createElement('div');
    halo.className = 'serk-cursor-halo';
    halo.setAttribute('aria-hidden', 'true');
    document.body.appendChild(halo);

    var hero = document.querySelector('.serk-figma-hero');
    var pointer;
    var frame = 0;

    function draw() {
      frame = 0;
      var x = pointer.clientX;
      var y = pointer.clientY;
      halo.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
      halo.style.opacity = '1';
      halo.classList.toggle('halo-active', Boolean(pointer.target.closest('a, button, summary')));
      if (hero) {
        hero.style.setProperty('--global-rx', ((0.5 - y / innerHeight) * 8) + 'deg');
        hero.style.setProperty('--global-ry', ((x / innerWidth - 0.5) * 10) + 'deg');
      }
    }

    document.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse') return;
      pointer = event;
      if (!frame) frame = requestAnimationFrame(draw);
    }, { passive: true });

    document.documentElement.addEventListener('pointerleave', function () {
      cancelAnimationFrame(frame);
      frame = 0;
      halo.style.opacity = '0';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
