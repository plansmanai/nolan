/* Nolan Architecture: the red line under "nolan" carries you between pages. Following a link to another page of the
   site sends the line off to the right; the next page opens with it drawing in from the left (nolan.css). No panel or
   screen movement. Skipped for reduced motion, new tabs, modified clicks, mail/phone links and anchors. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var html = document.documentElement;

  // Back/forward restores a page from memory with the line already sent off: bring it back.
  window.addEventListener('pageshow', function (e) { if (e.persisted) html.classList.remove('nl-leave'); });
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
    html.classList.add('nl-leave');
    setTimeout(function () { location.href = url.href; }, 380);
  });
})();
