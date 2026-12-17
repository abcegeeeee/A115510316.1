/*!
 * bootstrap-footer-17 - Colorlib. No jQuery, no framework.
 * Behaviours: bootstrap-tooltip
 */
(function () {
  'use strict';

  /* Tooltips: Bootstrap 4's markup, placed above (or below if there is no room). */
  document.querySelectorAll('[data-toggle="tooltip"]').forEach(function (el) {
    var text = el.getAttribute('title') || el.getAttribute('data-original-title');
    if (!text) return;
    el.setAttribute('data-original-title', text);
    el.removeAttribute('title');
    var tip;
    function show() {
      hide();                                      // focus then hover must not stack two tips
      tip = document.createElement('div');
      tip.className = 'cl-tooltip cl-fade cl-bs-tooltip-top';
      tip.setAttribute('role', 'tooltip');
      tip.innerHTML = '<div class="cl-arrow"></div><div class="cl-tooltip-inner"></div>';
      tip.querySelector('.cl-tooltip-inner').textContent = text;
      tip.style.position = 'absolute'; tip.style.top = '0'; tip.style.left = '0';
      document.body.appendChild(tip);
      var r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
      var below = r.top - t.height < 4;
      if (below) tip.className = 'cl-tooltip cl-fade cl-bs-tooltip-bottom';
      var x = window.scrollX + r.left + r.width / 2 - t.width / 2;
      var y = window.scrollY + (below ? r.bottom : r.top - t.height);
      tip.style.transform = 'translate(' + Math.max(4, x) + 'px,' + y + 'px)';
      var arrow = tip.querySelector('.cl-arrow');
      arrow.style.left = (t.width / 2 - 6) + 'px';
      el.setAttribute('aria-describedby', 'tip-' + (tip.id = 'tip' + Math.random().toString(36).slice(2, 8)));
      tip.offsetHeight; tip.classList.add('cl-show');
    }
    function hide() { if (tip) { tip.remove(); tip = null; el.removeAttribute('aria-describedby'); } }
    el.addEventListener('mouseenter', show); el.addEventListener('focus', show);
    el.addEventListener('mouseleave', hide); el.addEventListener('blur', hide);
  });
})();
