/* Nolan Architecture: page-to-page transition. Following a link to another page of the site sweeps a chalk panel
   across the screen behind a red leading edge (the header's oxide line, carried across); the next page opens with the
   panel sliding away to the right. Skipped for reduced motion, new tabs, modified clicks, mail/phone links and anchors. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var html = document.documentElement;

  // Back/forward restores a page from memory with the panel still drawn: clear it.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { var w = document.querySelector('.nt-wipe'); if (w) w.remove(); html.classList.remove('nt-in'); }
  });
  // Arrival: the panel (drawn by CSS from the first paint) slides off, then the class is cleared.
  if (html.classList.contains('nt-in')) setTimeout(function () { html.classList.remove('nt-in'); }, 900);
  if (reduce) return;

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto|tel|sms|javascript):/i.test(href)) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault();
    var w = document.createElement('div');
    w.className = 'nt-wipe';
    document.body.appendChild(w);
    try { sessionStorage.setItem('nt', '1'); } catch (err) {}
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('go'); }); });
    setTimeout(function () { location.href = url.href; }, 560);
  });
})();
