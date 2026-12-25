(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var main = d.getElementById('main');

  /* ---------- indice da telefono ---------- */
  var bar = d.querySelector('.bar'), apri = d.querySelector('.apri');
  if (bar && apri) {
    var chiudi = function (fuoco) {
      if (!bar.classList.contains('aperta')) return;
      bar.classList.remove('aperta');
      apri.setAttribute('aria-expanded', 'false');
      apri.setAttribute('aria-label', 'Apri l’indice delle pagine');
      if (fuoco) apri.focus();
    };
    apri.addEventListener('click', function () {
      if (bar.classList.contains('aperta')) { chiudi(); return; }
      bar.classList.add('aperta');
      apri.setAttribute('aria-expanded', 'true');
      apri.setAttribute('aria-label', 'Chiudi l’indice delle pagine');
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudi(true); });
    d.addEventListener('click', function (e) { if (!bar.contains(e.target)) chiudi(); });
    bar.addEventListener('focusout', function (e) { if (e.relatedTarget && !bar.contains(e.relatedTarget)) chiudi(); });
    bar.querySelector('nav').addEventListener('click', function (e) { if (e.target.closest('a')) chiudi(); });
    var largo = matchMedia('(min-width:900px)');
    var seLargo = function () { if (largo.matches) chiudi(); };
    if (largo.addEventListener) largo.addEventListener('change', seLargo); else if (largo.addListener) largo.addListener(seLargo);
  }

  /* ---------- comparsa dei blocchi ---------- */
  var st = [].slice.call(d.querySelectorAll('.st'));
  if ('IntersectionObserver' in window && !calmo) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    st.forEach(function (s) { io.observe(s); });
  } else st.forEach(function (s) { s.classList.add('in'); });

  /* ---------- video: parte al tocco ---------- */
  [].forEach.call(d.querySelectorAll('.v'), function (b) {
    b.addEventListener('click', function () {
      var f = d.createElement('iframe'), box = d.createElement('div');
      f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.v + '?autoplay=1&rel=0&playsinline=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = (b.getAttribute('aria-label') || 'Video').replace('Guarda il video: ', 'Video: ');
      /* il lettore prende il posto del bottone: un iframe dentro un <button> non è HTML valido e i suoi comandi possono non ricevere il tocco */
      box.className = b.className + ' on'; box.appendChild(f);
      b.parentNode.replaceChild(box, b);
      try { f.focus(); } catch (x) {}
    });
  });

  /* ---------- il filo di caffè ---------- */
  var svg = d.getElementById('filo');
  if (!svg || !main) return;
  var p1 = svg.querySelector('.f1'), p2 = svg.querySelector('.f2'), goccia = svg.querySelector('.goccia');
  var becco = d.getElementById('becco'), tz = d.getElementById('tz'), tazza = d.getElementById('tazza');
  var tot = 0, ys = [], ls = [], N = 500, arrivato = false, fineY = 0;

  function punti() {
    var m = main.getBoundingClientRect(), pts = [], r;
    function rel(x, y) { return [x - m.left, y - m.top]; }
    if (becco) { r = becco.getBoundingClientRect(); pts.push(rel(r.left + r.width * 0.245, r.top + r.height * 0.962)); }
    [].forEach.call(d.querySelectorAll('.k'), function (k) { r = k.getBoundingClientRect(); pts.push(rel(r.left, r.top)); });
    if (tz) { r = tz.getBoundingClientRect(); pts.push(rel(r.left + r.width * 0.457, r.top + r.height * 0.362)); }
    else { var fi = d.getElementById('fine'); if (fi) { r = fi.getBoundingClientRect(); pts.push(rel(r.left + r.width * 0.49, r.top + r.height * 0.36)); } }
    return pts;
  }
  function disegna() {
    var p = punti(); if (p.length < 2) return;
    var s = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1);
    for (var i = 1; i < p.length; i++) {
      var a = p[i - 1], b = p[i], h = (b[1] - a[1]) * 0.5;
      s += ' C' + a[0].toFixed(1) + ' ' + (a[1] + h).toFixed(1) + ',' + b[0].toFixed(1) + ' ' + (b[1] - h).toFixed(1) + ',' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
    }
    p1.setAttribute('d', s); p2.setAttribute('d', s);
    tot = p1.getTotalLength(); ys = []; ls = [];
    for (var j = 0; j <= N; j++) { var l = tot * j / N; ls.push(l); ys.push(p1.getPointAtLength(l).y); }
    fineY = p[p.length - 1][1];
    p1.style.strokeDasharray = p2.style.strokeDasharray = tot + ' ' + (tot + 20);
    scorri();
  }
  function lungAY(y) {
    if (y <= ys[0]) return 0; if (y >= ys[N]) return tot;
    var lo = 0, hi = N;
    while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (ys[mid] < y) lo = mid; else hi = mid; }
    var t = (y - ys[lo]) / ((ys[hi] - ys[lo]) || 1);
    return ls[lo] + (ls[hi] - ls[lo]) * t;
  }
  var inCoda = false;
  function scorri() {
    inCoda = false; if (!tot) return;
    var m = main.getBoundingClientRect();
    var y = calmo ? 1e9 : (-m.top + innerHeight * 0.7);
    var l = lungAY(y);
    p1.style.strokeDashoffset = p2.style.strokeDashoffset = (tot - l);
    var pt = p1.getPointAtLength(l);
    goccia.setAttribute('cx', pt.x); goccia.setAttribute('cy', pt.y);
    goccia.style.opacity = (l > 2 && l < tot - 1) ? 1 : 0;
    if (!arrivato && y >= fineY - 4) { arrivato = true; if (tazza) tazza.classList.add('arrivato'); if (window.__arriva) window.__arriva(); }
  }
  function chiedi() { if (!inCoda) { inCoda = true; requestAnimationFrame(scorri); } }
  addEventListener('scroll', chiedi, { passive: true });
  var tr; addEventListener('resize', function () { clearTimeout(tr); tr = setTimeout(disegna, 120); });
  addEventListener('load', disegna);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(disegna);
  if ('ResizeObserver' in window) new ResizeObserver(function () { clearTimeout(tr); tr = setTimeout(disegna, 120); }).observe(main);
  disegna();

  /* ---------- la tazzina: il caffè gira ---------- */
  var cv = d.getElementById('crema'), tocco = d.getElementById('tocco');
  if (!cv || !tz || !tocco) return;
  var W = 1400, H = 1050, CX = 640, CY = 394, RX = 178, RY = 85, K = RY / RX, ANELLI = 26;
  cv.width = W; cv.height = H;
  var cx = cv.getContext('2d');
  var torsione = 0, vel = 0, fatto = 0, giri = 0, attivo = false, visibile = false, ultimoT = 0;
  var capitoli = [['Il rito', 'caffe.html'], ['La famiglia', 'storia.html'], ['Il giornale', 'giornale.html'], ['Il menù', 'menu.html'], ['La leva in mano', 'leva.html']];
  var cap = d.getElementById('capitolo'), invito = d.getElementById('invito');
  var voci = [].slice.call(d.querySelectorAll('.sotto nav a'));
  function segna(i) { voci.forEach(function (a, n) { a.classList.toggle('qui', n === i); }); }
  segna(0);
  function cambia(i) {
    var c = capitoli[i % capitoli.length];
    segna(i % capitoli.length);
    if (calmo) { cap.textContent = c[0]; cap.href = c[1]; return; }
    cap.classList.add('via');
    setTimeout(function () { cap.textContent = c[0]; cap.href = c[1]; cap.classList.remove('via'); }, 300);
  }
  function quadro() {
    cx.clearRect(CX - RX - 4, CY - RY - 4, RX * 2 + 8, RY * 2 + 8);
    if (Math.abs(torsione) < 0.002) return;
    for (var i = 1; i <= ANELLI; i++) {
      var s = 1 - i / (ANELLI + 1), a = torsione * Math.pow(1 - s, 1.35);
      cx.save();
      cx.beginPath(); cx.ellipse(CX, CY, RX * s, RY * s, 0, 0, 6.2832); cx.clip();
      cx.translate(CX, CY); cx.scale(1, K); cx.rotate(a); cx.scale(1, 1 / K); cx.translate(-CX, -CY);
      cx.drawImage(tz, CX - RX - 20, CY - RX - 20, RX * 2 + 40, RX * 2 + 40, CX - RX - 20, CY - RX - 20, RX * 2 + 40, RX * 2 + 40);
      cx.restore();
    }
  }
  function passo(t) {
    var dt = Math.min(0.05, (t - ultimoT) / 1000 || 0.016); ultimoT = t;
    torsione += vel * dt;
    vel *= Math.pow(0.12, dt);
    if (!premuto) torsione *= Math.pow(0.82, dt);
    if (torsione > 11) torsione = 11; if (torsione < -11) torsione = -11;
    if (tz.complete && tz.naturalWidth) quadro();
    if (visibile && (Math.abs(vel) > 0.01 || Math.abs(torsione) > 0.004 || premuto)) requestAnimationFrame(passo);
    else attivo = false;
  }
  function sveglia() { if (!attivo && visibile) { attivo = true; ultimoT = performance.now(); requestAnimationFrame(passo); } }
  function spingi(da) {
    vel += da * 9; if (vel > 14) vel = 14; if (vel < -14) vel = -14;
    fatto += Math.abs(da);
    var g = Math.floor(fatto / 6.2832);
    if (g !== giri) { giri = g; cambia(g); }
    if (invito && fatto > 1.2 && !invito.dataset.ok) { invito.dataset.ok = 1; invito.textContent = 'A ogni giro, una pagina del Caffè.'; }
    sveglia();
  }
  var premuto = false, ultimoA = null;
  function angolo(e) {
    var r = tocco.getBoundingClientRect();
    return Math.atan2((e.clientY - (r.top + r.height / 2)) / (r.height / 2), (e.clientX - (r.left + r.width / 2)) / (r.width / 2));
  }
  function muovi(e) {
    var a = angolo(e);
    if (ultimoA !== null) { var da = a - ultimoA; if (da > Math.PI) da -= 6.2832; if (da < -Math.PI) da += 6.2832; if (Math.abs(da) < 1.2) spingi(da); }
    ultimoA = a;
  }
  tocco.addEventListener('pointerdown', function (e) {
    premuto = true; ultimoA = angolo(e);
    try { tocco.setPointerCapture(e.pointerId); } catch (x) {}
    inclina();
  });
  tocco.addEventListener('pointermove', function (e) { if (premuto || e.pointerType === 'mouse') muovi(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) {
    tocco.addEventListener(n, function (e) { if (n === 'pointerleave' && premuto) return; premuto = false; ultimoA = null; });
  });

  /* inclinando il telefono il caffè si muove */
  var chiesto = false, ultimaG = null;
  function ascolta() {
    addEventListener('deviceorientation', function (e) {
      if (e.gamma == null || !visibile) return;
      if (ultimaG !== null) { var dg = e.gamma - ultimaG; if (Math.abs(dg) > 0.4 && Math.abs(dg) < 40) { vel += dg * 0.09; sveglia(); } }
      ultimaG = e.gamma;
    });
  }
  function inclina() {
    if (chiesto || calmo) return; chiesto = true;
    var D = window.DeviceOrientationEvent;
    if (!D) return;
    if (typeof D.requestPermission === 'function') D.requestPermission().then(function (s) { if (s === 'granted') ascolta(); }).catch(function () {});
    else ascolta();
  }
  if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== 'function' && !calmo) { chiesto = true; ascolta(); }

  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visibile = es[0].isIntersecting; if (visibile && (vel || torsione)) sveglia(); }, { threshold: 0.15 }).observe(tazza);
  else visibile = true;
  window.__arriva = function () { if (!calmo) { vel = 7; visibile = true; sveglia(); } };
  if (arrivato) window.__arriva();
})();
