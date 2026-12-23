/* La macchina in mano — un progresso p (0→1) dato dall'inclinazione, o dal dito */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const soft = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body, scena = $('#scena'), tela = $('#tela'), c = tela.getContext('2d', { alpha: false });
const gesto = $('#gesto'), fine = $('#fine'), nota = $('#nota'), frasi = $$('.frase').map(el => ({ el, at: el.dataset.at.split(',').map(Number) }));

/* ---------- immagini ---------- */
const N = 44, RATIO = 1340 / 2400, X0 = 256 / 1280, X1 = 1049 / 1280;   // ritaglio dei fotogrammi sul quadro intero
const IMG = {}, SEQ = new Array(N);
const files = [['k1', 'assets/k1-macchina.webp']];
const nn = i => 'assets/leva/f' + String(i).padStart(2, '0') + '.webp';
for (let i = 0; i < N; i += 4) files.push([i, nn(i)]);
files.push(['k2', 'assets/k2-esploso.webp'], ['k3', 'assets/leva/sezione.webp'], ['blur', 'assets/leva/chicchi-sfocati.webp'], ['k5', 'assets/k5-chicchi.webp']);
const essential = files.length;
for (let i = 0; i < N; i++) if (i % 4) files.push([i, nn(i)]);

async function carica(url) {
  if (window.createImageBitmap && location.protocol !== 'file:') {
    try {
      const r = await fetch(url); if (!r.ok) throw 0;
      return await createImageBitmap(await r.blob());
    } catch (e) { /* si riprova con un'immagine normale */ }
  }
  const im = new Image(); im.src = url; await im.decode(); return im;
}
let done = 0, essDone = 0, ready = false, onReady = null;
const barra = $('.carico i');
async function uno(n) {
  const [k, url] = files[n]; let im = null;
  for (let t = 0; t < 4 && !im; t++) { try { im = await carica(url); } catch (e) { await new Promise(r => setTimeout(r, 500 * (t + 1))); } }
  if (im) { if (typeof k === 'number') SEQ[k] = im; else IMG[k] = im; dirty = true; }
  done++; if (n < essential) essDone++;
  barra.style.transform = `scaleX(${done / files.length})`;
  if (done === files.length || (essDone === essential && ripiego)) pronto();
}
let ripiego = false;                       // rete lenta: dopo 9 s bastano le immagini essenziali
setTimeout(() => { ripiego = true; if (essDone === essential) pronto(); }, 9000);
function pronto() { if (ready) return; ready = true; body.classList.add('pronta'); onReady?.(); }
let coda = 0;
async function operaio() { while (coda < files.length) await uno(coda++); }
const fotogramma = i => { for (let d = 0; d < N; d++) { if (SEQ[i - d]) return SEQ[i - d]; if (SEQ[i + d]) return SEQ[i + d]; } return null; };

/* ---------- il quadro e le inquadrature ---------- */
/* "mondo" = l'immagine intera della macchina, 0..1 su entrambi gli assi. La sezione è incastonata nel gruppo:
   così lo zoom entra davvero nel punto giusto. */
const K3 = { s: 1 / 3.35, x: .533, y: .61, u: .508, v: .60 };
const k3w = (u, v) => [K3.x + (u - K3.u) * K3.s, K3.y + (v - K3.v) * K3.s];
let W = 0, H = 0, D = 1, cams = null, dirty = true;
function misura() {
  W = scena.clientWidth; H = scena.clientHeight; D = Math.min(window.devicePixelRatio || 1, 2.5);
  tela.width = Math.round(W * D); tela.height = Math.round(H * D);
  const tall = W < H, cover = Math.max(W, H / RATIO);
  const [cx, cy] = k3w(tall ? .565 : .5, .575), [px, py] = k3w(.508, .578);
  // in verticale la macchina intera sta fra la testata e il titolo, senza toccarli
  const su = $('.casa').offsetTop + 44, spazio = Math.max(200, $('.titolo').offsetTop - 14 - su);
  const a = tall ? Math.min(W / .4, spazio / .89 / RATIO) : H * .98 / RATIO;
  const b = tall ? Math.min(W / .58, .62 * H / .92 / RATIO) : H * .98 / RATIO;
  const s = tall ? Math.max(W / .36, H * .74 / RATIO * .9) : cover;
  cams = {
    A: { w: a, x: .503, y: .5, sx: tall ? .5 : .64, sy: tall ? (su + spazio / 2) / H : .5 },
    B: { w: b, x: .5, y: .5, sx: tall ? .5 : .64, sy: tall ? .445 : .5 },
    C: { w: s / K3.s, x: cx, y: cy, sx: tall ? .5 : .6, sy: tall ? .44 : .5 },
    P: { w: s / K3.s * 3.6, x: px, y: py, sx: .5, sy: .5 },
  };
  dirty = true;
}
/* fra due inquadrature: scala logaritmica e centro coerente, uno zoom senza scivolate */
function fra(a, b, t) {
  const w = Math.exp(lerp(Math.log(a.w), Math.log(b.w), t));
  const u = Math.abs(a.w - b.w) < 1 ? t : (1 / w - 1 / a.w) / (1 / b.w - 1 / a.w);
  return { w, x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), sx: lerp(a.sx, b.sx, t), sy: lerp(a.sy, b.sy, t) };
}
function camera(p) {
  if (calm) return p < .4 ? fra(cams.A, cams.B, soft(seg(p, .05, .38))) : p < .64 ? cams.B : cams.C;
  if (p < .6) return fra(cams.A, cams.B, soft(seg(p, .05, .38)));
  if (p < .8) return fra(cams.B, cams.C, soft(seg(p, .59, .70)));
  return fra(cams.C, cams.P, soft(seg(p, .81, .93)));
}
let cam = null, ox = 0, oy = 0;
const sx = x => cam.sx * W + (x - cam.x) * cam.w + ox;
const sy = y => cam.sy * H + (y - cam.y) * cam.w * RATIO + oy;

const bordi = new Map();                   // prima e ultima riga, ammorbidite: allungandole non si vedono righe
function bordo(im) {
  if (!bordi.has(im)) {
    const f = y => { const b = document.createElement('canvas'); b.width = 40; b.height = 1; const g = b.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, y, im.width, 10, 0, 0, 40, 1); return b; };
    bordi.set(im, [f(0), f(im.height - 10)]);
  }
  return bordi.get(im);
}
function stendi(im, a) {                   // l'immagine più i suoi bordi, allungati fino a riempire lo schermo
  if (a <= .003) return; c.globalAlpha = a;
  const iw = im.width, ih = im.height, x = sx(0), y = sy(0), w = cam.w, h = w * RATIO;
  const [su, giu] = bordo(im);
  if (y > 0) c.drawImage(su, x, -1, w, y + 2);
  if (y + h < H) c.drawImage(giu, x, y + h - 1, w, H - y - h + 2);
  if (x > 0) c.drawImage(im, 0, 0, 2, ih, -1, y, x + 2, h);
  if (x + w < W) c.drawImage(im, iw - 2, 0, 2, ih, x + w - 1, y, W - x - w + 2, h);
  c.drawImage(im, x, y, w, h);
}
function strato(im, a, x0, y0, x1, y1) {
  if (!im || a <= .003) return; c.globalAlpha = a;
  c.drawImage(im, sx(x0), sy(y0), (x1 - x0) * cam.w, (y1 - y0) * cam.w * RATIO);
}
function chicchi(im, a, z, px, py) {
  if (!im || a <= .003) return; c.globalAlpha = a;
  const w = Math.max(W, H / RATIO) * z, h = w * RATIO, tall = W < H;
  const x = clamp(W / 2 - w * (tall ? .408 : .5) + px, W - w, 0), y = clamp(H * .42 - h * .52 + py, H - h, 0);
  c.drawImage(im, x, y, w, h);
}
/* una luce calda che scorre sui metalli quando il polso si muove */
const luce = document.createElement('canvas'); luce.width = luce.height = 128;
{ const l = luce.getContext('2d'), g = l.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,226,170,.62)'); g.addColorStop(.45, 'rgba(255,214,150,.2)'); g.addColorStop(1, 'rgba(255,210,140,0)'); l.fillStyle = g; l.fillRect(0, 0, 128, 128); }

/* ---------- i nomi dei pezzi: punto, fine della linea, testo e lato ---------- */
const PEZZI = [
  ["L'aquila", .419, .045, .392, .045, 1, .5], ['La leva', .621, .125, .648, .125, 0, .5],
  ['La cupola', .409, .19, .378, .19, 1, .5], ['Il manometro', .352, .32, .352, .298, .72, 1],
  ['La lancia vapore', .613, .288, .613, .262, .06, 1], ['Doccia\ne filtro', .73, .498, .73, .47, .5, 1],
  ['La molla', .36, .555, .322, .555, 1, .5], ['Il pistone', .333, .645, .322, .645, 1, .5],
  ['Il portafiltro', .645, .735, .645, .765, .2, 0],
].map((a, i) => ({ t: a[0], x: a[1], y: a[2], x2: a[3], y2: a[4], ax: a[5], ay: a[6], in: .405 + i * .006, out: .58 }))
.concat([
  ['Il pistone', .56, .455], ['Il caffè\npressato', .565, .575], ['La doccia', .575, .665], ["L'espresso", .515, .79],
].map((a, i) => { const [x, y] = k3w(a[1], a[2]), [x2, y2] = k3w(.632, a[2]); return { t: a[0], x, y, x2, y2, ax: 0, ay: .5, in: .69 + i * .008, out: .805 }; }));
PEZZI.forEach(q => { const e = document.createElement('span'); e.className = 'pezzo'; e.textContent = q.t; $('#pezzi').append(e); q.el = e; q.v = 0; });
function misuraNomi() { PEZZI.forEach(q => { q.w = q.el.offsetWidth; q.h = q.el.offsetHeight; q.el.style.textAlign = q.ax > .6 ? 'right' : 'left'; }); dirty = true; }
function nomi(p) {
  c.globalCompositeOperation = 'source-over'; c.lineWidth = 1;
  PEZZI.forEach(q => {
    const v = Math.min(soft(seg(p, q.in, q.in + .022)), 1 - seg(p, q.out - .018, q.out));
    if (v <= 0) { if (q.v > 0) { q.el.style.opacity = 0; q.v = 0; } return; }
    q.v = v;
    const x = sx(q.x), y = sy(q.y), x2 = sx(q.x2), y2 = sy(q.y2), ex = lerp(x, x2, v), ey = lerp(y, y2, v);
    c.globalAlpha = v * .55; c.strokeStyle = '#02090b'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
    c.globalAlpha = v; c.strokeStyle = '#d7c048'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
    c.fillStyle = '#d7c048'; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill();
    const oriz = q.ay === .5, gx = oriz ? (q.ax === 1 ? -5 : 5) : 0, gy = oriz ? 0 : (q.ay === 1 ? -4 : 4);
    const lx = clamp(x2 + gx - q.w * q.ax, 10, W - q.w - 10), ly = y2 + gy - q.h * q.ay;
    q.el.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`; q.el.style.opacity = seg(v, .35, 1);
  });
}

/* ---------- disegno ---------- */
let cur = 0, target = 0, rx = 0, rxT = 0, respiro = 0;
function disegna() {
  const p = cur; cam = camera(p);
  const quiete = 1 - seg(p, .02, .1);
  if (!calm) {
    cam.w *= 1 + .012 * Math.sin(respiro * .8) * quiete;
    ox = rx * W * .028; oy = 0;
  }
  c.setTransform(D, 0, 0, D, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#04191f'; c.fillRect(0, 0, W, H);

  // macchina → smontaggio → esploso
  const f = seg(p, .05, .40) * (N - 1), via = 1 - (calm ? seg(p, .60, .66) : seg(p, .645, .685));
  if (via > 0) {
    if (p >= .405 && IMG.k2) stendi(IMG.k2, via);
    else if (IMG.k1) {
      stendi(IMG.k1, 1);
      const on = seg(p, .045, .055);
      if (on > 0) {
        const i = Math.floor(f), r = soft(seg(f - i, .3, .7));
        strato(fotogramma(i), on, X0, 0, X1, 1);
        if (r > 0 && i + 1 < N) strato(fotogramma(i + 1), on * r, X0, 0, X1, 1);
      }
      if (IMG.k2) stendi(IMG.k2, seg(p, .392, .405));
    }
  }
  // dentro il gruppo
  const s3 = calm ? seg(p, .62, .68) : soft(seg(p, .628, .668));
  if (s3 > 0 && p < .92) { const [a, b] = k3w(0, 0), [d, e] = k3w(1, 1); strato(IMG.k3, s3, a, b, d, e); }
  // riflesso
  if (!calm && p < .9) {
    const r = Math.max(W, H * .6) * 1.15, lx = W * (.5 - rx * .62 + .16 * Math.sin(respiro * .5) * quiete), ly = H * lerp(.24, .5, p);
    c.globalCompositeOperation = 'overlay'; c.globalAlpha = 1 - seg(p, .84, .9); c.drawImage(luce, lx - r / 2, ly - r / 2, r, r); c.globalCompositeOperation = 'source-over';
  }
  // il chicco: prima sfocato, poi a fuoco
  const z = calm ? 1.04 : lerp(1.32, 1.04, soft(seg(p, .84, 1))), bx = calm ? 0 : rx * W * .05;
  if (p > .84) { chicchi(IMG.blur || IMG.k5, seg(p, .845, .89), z, bx, 0); chicchi(IMG.k5, soft(seg(p, .885, .935)), z, bx, 0); }

  nomi(p); c.globalAlpha = 1;
  frasi.forEach(({ el, at: [i, o] }) => { const v = Math.min(soft(seg(p, i, i + .03)), 1 - seg(p, o - .025, o)); el.style.opacity = v; el.style.transform = calm ? '' : `translateY(${(1 - v) * 18}px)`; });
  const e = soft(seg(p, .915, .955)); fine.style.opacity = e; fine.style.visibility = e > .02 ? 'visible' : 'hidden'; fine.style.pointerEvents = e > .5 ? 'auto' : 'none';
  if (!calm) fine.style.transform = `translateY(${(1 - e) * 24}px)`;
  nota.classList.toggle('inizio', p < .5); nota.style.opacity = .78 * Math.max(1 - seg(p, .03, .08), e);
  gesto.classList.toggle('on', viva() && target < .055 && p < .055);
}
const viva = () => body.dataset.state === 'sensore' || body.dataset.state === 'dito';

let prima = 0;
function giro(t) {
  const dt = Math.min(.05, (t - prima) / 1000 || .016); prima = t;
  const k = 1 - Math.exp(-dt / (calm ? .06 : .13)), v = cur;
  cur += (target - cur) * k; if (Math.abs(target - cur) < .0002) cur = target;
  const r = rx; rx += (rxT - rx) * (1 - Math.exp(-dt / .22)); if (Math.abs(rxT - rx) < .0005) rx = rxT;
  const quieto = cur > .1 || calm; if (!quieto) respiro += dt;
  if (cams && (dirty || cur !== v || rx !== r || !quieto)) { dirty = false; disegna(); }
  requestAnimationFrame(giro);
}

/* ---------- inclinazione ---------- */
/* L'assetto si ricava dalla gravità (non da beta e gamma crudi): stabile anche a telefono dritto.
   La finestra di 32° scorre con la mano: se il telefono passa a un'altra persona, non serve ricalibrare. */
const AMP = 32, FERMO = 2.5, RAD = Math.PI / 180;
let base = null, verso = 1, passo = null, campioni = [], ultimo = 0;
function assetto(e) {
  const b = e.beta * RAD, g = e.gamma * RAD, a = (screen.orientation?.angle ?? window.orientation ?? 0) * RAD;
  const ux = -Math.cos(b) * Math.sin(g), uy = Math.sin(b), uz = Math.cos(b) * Math.cos(g);
  return { beta: Math.atan2(ux * Math.sin(a) + uy * Math.cos(a), uz) / RAD, lato: ux * Math.cos(a) - uy * Math.sin(a) };
}
function calibra() { base = null; campioni = []; passo = null; }
function sensore(e) {
  if (e.beta == null || e.gamma == null) return;
  ultimo = performance.now();
  if (!viva()) return;
  if (body.dataset.state === 'dito') stato('sensore');
  const q = assetto(e);
  if (passo !== null) q.beta += 360 * Math.round((passo - q.beta) / 360);
  passo = q.beta;
  if (base === null) {                     // la posizione di partenza è la media dei primi istanti
    campioni.push([q.beta, ultimo]);
    if (campioni.length < 3 || ultimo - campioni[0][1] < 180) return;
    const m = campioni.reduce((s, x) => s + x[0], 0) / campioni.length;
    verso = m >= 36 ? -1 : 1;              // in mano: si inclina all'indietro; quasi piatto sul tavolo: si alza
    base = m - verso * (target > 0 ? target * AMP + FERMO : 0);
  }
  let d = (q.beta - base) * verso - FERMO;
  if (d < -FERMO) { base = q.beta; d = -FERMO; }
  if (d > AMP) { base += verso * (d - AMP); d = AMP; }
  target = clamp(d / AMP);
  if (!calm) rxT = clamp(q.lato / .5, -1, 1);
}
addEventListener('orientationchange', calibra);
document.addEventListener('visibilitychange', () => { if (!document.hidden) calibra(); });

/* ---------- dito, mouse, rotella, tasti ---------- */
function sposta(d) {
  const n = clamp(target + d);
  if (base !== null) base -= verso * (n - target) * AMP;   // col sensore attivo il dito sposta la finestra
  target = n;
}
let dito = null, mosso = 0;
scena.addEventListener('pointerdown', e => { if (!viva() || dito || e.button) return; dito = { id: e.pointerId, y: e.clientY, x: e.clientX, v: 0, t: e.timeStamp }; mosso = 0; });
addEventListener('pointermove', e => {
  if (!dito || e.pointerId !== dito.id) return;
  const dy = dito.y - e.clientY, dt = Math.max(1, e.timeStamp - dito.t);
  mosso += Math.abs(dy); dito.v = lerp(dito.v, dy / dt, .4); sposta(dy / (H * 1.05));
  if (base === null && !calm) rxT = clamp((e.clientX - dito.x) / (W * .6), -1, 1);
  dito.y = e.clientY; dito.t = e.timeStamp;
});
const lascia = e => { if (!dito || e.pointerId !== dito.id) return; if (e.timeStamp - dito.t < 60) sposta(clamp(dito.v * 130 / H, -.16, .16)); if (base === null) rxT = 0; dito = null; };
addEventListener('pointerup', lascia); addEventListener('pointercancel', lascia);
scena.addEventListener('click', e => { if (mosso > 10 && e.target.closest('a')) e.preventDefault(); }, true);
scena.addEventListener('dragstart', e => e.preventDefault());
scena.addEventListener('wheel', e => { e.preventDefault(); if (viva()) sposta(e.deltaY * (e.deltaMode ? 16 : 1) / 2600); }, { passive: false });
addEventListener('keydown', e => { if (!viva()) return; const d = { ArrowDown: .04, ArrowRight: .04, PageDown: .12, ArrowUp: -.04, ArrowLeft: -.04, PageUp: -.12 }[e.key]; if (d) { e.preventDefault(); sposta(d); } });
addEventListener('gesturestart', e => e.preventDefault());

/* ---------- la soglia ---------- */
function stato(s) {
  body.dataset.state = s;
  gesto.classList.toggle('dito', s === 'dito');
  if (s === 'sensore') $('#gesto b').textContent = 'Inclina il telefono';
  if (s === 'dito') $('#gesto b').textContent = 'Trascina verso l’alto';
  dirty = true;
}
let partita = false;
$('#soglia').addEventListener('click', async () => {
  if (partita) return; partita = true; stato('attesa');
  let ok = 'DeviceOrientationEvent' in window;
  try { if (ok && typeof DeviceOrientationEvent.requestPermission === 'function') ok = await DeviceOrientationEvent.requestPermission() === 'granted'; } catch (e) { ok = false; }
  if (ok) addEventListener('deviceorientation', sensore);
  const via = async () => {
    // si dà al sensore il tempo di farsi vivo: se tace, si passa al dito (e se arriva dopo, riprende lui)
    for (let i = 0; ok && i < 14 && !(ultimo && performance.now() - ultimo < 500); i++) await new Promise(r => setTimeout(r, 60));
    calibra(); stato(ok && ultimo ? 'sensore' : 'dito'); $('#soglia').blur();
  };
  ready ? via() : (onReady = via);
});

/* se si torna indietro da «Il rito completo» la pagina riparte pulita */
addEventListener('pageshow', e => { if (e.persisted) { calibra(); dirty = true; } });
addEventListener('resize', () => { misura(); misuraNomi(); });
new ResizeObserver(() => { if (scena.clientWidth !== W || scena.clientHeight !== H) { misura(); misuraNomi(); } }).observe(scena);
misura(); misuraNomi(); const rifai = () => { misura(); misuraNomi(); }; document.fonts?.ready.then(rifai); document.fonts?.load('20px Worcester').then(rifai, () => {});
if (matchMedia('(hover: hover) and (pointer: fine)').matches) $('.invito').textContent = 'Clicca, poi trascina';
requestAnimationFrame(giro);
uno(coda++).then(() => { for (let i = 0; i < 5; i++) operaio(); });
})();
