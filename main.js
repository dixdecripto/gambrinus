/* Gran Caffè Gambrinus · v4 · navigazione ed entrate. Nessuno scorrimento guidato: la pagina resta sempre libera. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var bar = document.querySelector('.bar');
  var toggle = document.querySelector('.toggle');
  var sheet = document.getElementById('sheet');

  function setOpen(open) {
    if (!toggle || !sheet) return;
    sheet.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.querySelector('span').textContent = open ? 'Chiudi' : 'Menu';
    root.classList.toggle('lock', open);
    if (open) sheet.removeAttribute('inert'); else sheet.setAttribute('inert', '');
  }
  if (toggle && sheet) {
    sheet.setAttribute('inert', '');
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('pageshow', function () { setOpen(false); });
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width:900px)');
      var onWide = function () { if (wide.matches) setOpen(false); };
      if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
    }
  }

  if (bar) {
    var solid = false;
    var onScroll = function () {
      var s = (window.scrollY || window.pageYOffset) > 60;
      if (s !== solid) { solid = s; bar.classList.toggle('solid', s); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  var items = [].slice.call(document.querySelectorAll('[data-r]'));
  var showAll = function () { items.forEach(function (el) { el.classList.add('in'); }); };
  if (!('IntersectionObserver' in window)) { showAll(); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  items.forEach(function (el) { io.observe(el); });
  /* rete di sicurezza: niente resta nascosto se l'osservatore non scatta */
  window.addEventListener('load', function () {
    setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
      });
    }, 1200);
  });
})();
