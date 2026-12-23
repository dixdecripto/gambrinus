/* Gran Caffè Gambrinus · home v5 · navigazione, entrate, parallasse leggero. La pagina scorre sempre libera. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bar = document.querySelector('.bar'), toggle = document.querySelector('.toggle'), sheet = document.getElementById('sheet');
  function setOpen(open) {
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
  }

  /* entrate: una volta sola */
  var items = [].slice.call(document.querySelectorAll('[data-r],[data-a],.ln,.dates li'));
  var show = function (el) { el.classList.add('in'); };
  if ('IntersectionObserver' in window && !calm) {
    /* gli archi partono chiusi da una maschera: si osserva il loro contenitore, che ha sempre una misura visibile */
    var owner = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { (owner.get(en.target) || [en.target]).forEach(show); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.01 });
    items.forEach(function (el) {
      var t = el.hasAttribute('data-a') ? el.parentNode : el;
      if (t !== el) { owner.set(t, (owner.get(t) || []).concat(el)); }
      io.observe(t);
    });
    window.addEventListener('load', function () {
      setTimeout(function () { items.forEach(function (el) { var r = (el.hasAttribute('data-a') ? el.parentNode : el).getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) show(el); }); }, 1400);
    });
  } else items.forEach(show);

  /* i loro video: la copertina è nostra, il video parte da YouTube solo quando lo si tocca */
  [].forEach.call(document.querySelectorAll('.play'), function (b) {
    b.addEventListener('click', function () {
      if (b.classList.contains('on')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.v + '?autoplay=1&rel=0&playsinline=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label');
      b.classList.add('on'); b.appendChild(f);
    });
  });

  /* barra piena dopo il primo scorrimento + parallasse dentro gli archi (pochi punti percentuali, solo transform) */
  var par = [].slice.call(document.querySelectorAll('[data-p]')), solid = null, tick = false;
  function frame() {
    tick = false;
    var y = window.scrollY || window.pageYOffset, s = y > 40, h = innerHeight;
    if (s !== solid) { solid = s; bar.classList.toggle('solid', s); }
    if (calm) return;
    for (var i = 0; i < par.length; i++) {
      var el = par[i], r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -80 || r.top > h + 80) continue;
      var k = ((r.top + r.height / 2) - h / 2) / h;            // da -0,5 a 0,5 attraverso lo schermo
      el.style.transform = 'translate3d(0,' + (k * -parseFloat(el.dataset.p)).toFixed(2) + '%,0)';
    }
  }
  function ask() { if (!tick) { tick = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  frame();
})();
