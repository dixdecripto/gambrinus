/* Gran Caffè Gambrinus · v5 · navigazione, entrate e parallasse leggera. Lo scorrimento resta sempre libero. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      var wide = window.matchMedia('(min-width:1000px)');
      var onWide = function () { if (wide.matches) setOpen(false); };
      if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
    }
  }

  /* entrate: testi, titoli a righe, archi, filetti */
  var items = [].slice.call(document.querySelectorAll('[data-r],.mask,.arch,.rule'));
  var showAll = function () { items.forEach(function (el) { el.classList.add('in'); }); };
  if (!('IntersectionObserver' in window) || calm) { showAll(); }
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.01 });
    items.forEach(function (el) { io.observe(el); });
    /* rete di sicurezza: niente resta nascosto se l'osservatore non scatta */
    var sweep = function () {
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0) el.classList.add('in');
      });
    };
    window.addEventListener('load', function () { setTimeout(sweep, 1200); });
    window.addEventListener('scroll', function () { clearTimeout(sweep.t); sweep.t = setTimeout(sweep, 400); }, { passive: true });
  }

  /* barra e parallasse: un solo requestAnimationFrame per scorrimento, pochi pixel */
  var moving = calm ? [] : [].slice.call(document.querySelectorAll('.arch .win img'));
  var solid = false, ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset, vh = window.innerHeight;
    if (bar) { var s = y > 40; if (s !== solid) { solid = s; bar.classList.toggle('solid', s); } }
    for (var i = 0; i < moving.length; i++) {
      var host = moving[i].parentNode, r = host.getBoundingClientRect();
      if (r.bottom < -40 || r.top > vh + 40) continue;
      var k = ((r.top + r.height / 2) - vh / 2) / vh;
      if (k > 0.7) k = 0.7; else if (k < -0.7) k = -0.7;
      moving[i].style.transform = 'translate3d(0,' + (-k * r.height * 0.08).toFixed(1) + 'px,0)';
    }
  }
  function ask() { if (!ticking) { ticking = true; window.requestAnimationFrame(frame); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();
})();
