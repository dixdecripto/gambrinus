/* La leva in mano — un progresso p (0→1) dato dall'inclinazione, o dal dito.
   Le immagini sono poche e ferme; il movimento dei pezzi è calcolato qui, rigido, senza fotogrammi intermedi.
   Arrivati in fondo la pagina si blocca (stato «fine»): il sensore non conta più finché non si tocca «Rifai». */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const soft = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body, scena = $('#scena'), tela = $('#tela'), c = tela.getContext('2d', { alpha: false });
const gesto = $('#gesto'), fine = $('#fine'), frasi = $$('.frase').map(el => ({ el, at: el.dataset.at.split(',').map(Number) }));

/* ---------- lo spazio del disegno ---------- */
/* Unità: i pixel dell'immagine del gruppo (1530 × 2720). Tutto il resto è riportato lì. */
const AX = 626;                                   // asse del gruppo
const GR = { x: 385, y: 120, w: 985, h: 2520 };   // dove stanno «gruppo» e «sezione»
const KE = 1.1, AXE = 627, EY = 1360, SY = 1400;  // i pezzi dell'esploso: scala, asse e centro
const ex = x => AX + (x - AXE) * KE, ey = y => SY + (y - EY) * KE;
/* pezzi dell'esploso: riquadro nell'immagine d'origine, centro da montato, nome, punto d'attacco del nome */
const PARTI = [
  { b: [495, 93, 662, 562], ya: 440, n: 'La leva', fx: .16, fy: .9 },
  { b: [447, 676, 419, 223], ya: 850, n: 'La calotta', fx: .02, fy: .78 },
  { b: [518, 923, 217, 322], ya: 1082, n: 'La molla', fx: .02, fy: .5, dentro: 1 },
  { b: [504, 1265, 244, 396], ya: 1445, n: 'Il pistone', fx: .02, fy: .8, dentro: 1 },
  { b: [458, 1679, 414, 372], ya: 1380, n: 'Il gruppo', fx: .02, fy: .5 },
  { b: [491, 2074, 271, 70], ya: 1800, n: 'La doccia', fx: .02, fy: .5, dentro: 1 },
  { b: [474, 2167, 304, 153], ya: 1880, n: 'Il filtro', fx: .02, fy: .4, dentro: 1 },
  { b: [472, 2340, 785, 287], ya: 2010, n: 'Il portafiltro', fx: .01, fy: .3 },
];
PARTI.forEach((q, i) => { const [x, y, w, h] = q.b; q.i = i; q.x = ex(x); q.w = w * KE; q.h = h * KE; q.ye = ey(y + h / 2); });
const ORDINE = [2, 3, 5, 6, 4, 1, 7, 0];          // prima i pezzi interni, poi quelli che li coprono
const EROE = { w: 1674, h: 1856, u: 653, v: 1172, k: 1.9, x: AX, y: 1950 };   // la macchina intera: il suo portafiltro cade sul gruppo
EROE.x0 = EROE.x - EROE.u * EROE.k; EROE.y0 = EROE.y - EROE.v * EROE.k;
const SEZ = [                                     // i nomi sulla sezione: testo, punto, lato
  ['La molla', 738, 1082, 1], ['Il pistone', 512, 1580, -1], ['La doccia', 492, 1802, -1],
  ['Il caffè', 500, 1925, -1], ["L'espresso", 716, 2200, 1],
];

/* ---------- immagini ---------- */
const IMG = {};
const files = [['eroe', 'eroe'], ['gruppo', 'gruppo'], ...PARTI.map((q, i) => ['p' + i, 'p' + i]), ['sezione', 'sezione'], ['sfocati', 'chicchi-sfocati'], ['chicchi', 'chicchi']]
  .map(([k, f]) => [k, 'assets/leva/' + f + '.webp?v=3']);
async function carica(url) {
  if (window.createImageBitmap && location.protocol !== 'file:') {
    try { const r = await fetch(url); if (!r.ok) throw 0; return await createImageBitmap(await r.blob()); } catch (e) { /* si riprova con un'immagine normale */ }
  }
  const im = new Image(); im.src = url; await im.decode(); return im;
}
let done = 0, ready = false, onReady = null, dirty = true;
const barra = $('.carico i');
async function uno(n) {
  const [k, url] = files[n]; let im = null;
  for (let t = 0; t < 4 && !im; t++) { try { im = await carica(url); } catch (e) { await new Promise(r => setTimeout(r, 500 * (t + 1))); } }
  if (im) { IMG[k] = im; dirty = true; }
  done++; barra.style.transform = `scaleX(${done / files.length})`;
  if (done === files.length) pronto();
}
function pronto() { if (ready) return; ready = true; body.classList.add('pronta'); onReady?.(); }
let coda = 0;
async function operaio() { while (coda < files.length) await uno(coda++); }

/* ---------- il quadro e le inquadrature ---------- */
let W = 0, H = 0, D = 1, cams = null, tall = true;
const fondo = document.createElement('canvas');
function misura() {
  W = scena.clientWidth; H = scena.clientHeight; D = Math.min(window.devicePixelRatio || 1, 3); tall = W < H * 1.05;
  tela.width = Math.round(W * D); tela.height = Math.round(H * D);
  // il fondo: il blu del Gambrinus che scurisce ai bordi, un filo d'oro in alto a sinistra
  fondo.width = Math.max(2, Math.round(W / 2)); fondo.height = Math.max(2, Math.round(H / 2));
  const f = fondo.getContext('2d'), R = Math.max(W, H) / 2;
  let g = f.createRadialGradient(fondo.width * (tall ? .5 : .62), fondo.height * .4, 0, fondo.width * (tall ? .5 : .62), fondo.height * .4, R * .82);
  g.addColorStop(0, '#016680'); g.addColorStop(.42, '#014658'); g.addColorStop(1, '#01202a');
  f.fillStyle = g; f.fillRect(0, 0, fondo.width, fondo.height);
  g = f.createRadialGradient(0, 0, 0, 0, 0, R * .9); g.addColorStop(0, 'rgba(215,192,72,.13)'); g.addColorStop(1, 'rgba(215,192,72,0)');
  f.fillStyle = g; f.fillRect(0, 0, fondo.width, fondo.height);

  const su = $('#testata').offsetHeight + 6, cx = tall ? W / 2 : W * .62, largo = tall ? W : W * .7;
  const tit = tall ? $('.titolo').getBoundingClientRect().top - 10 : H * .96, giu = tall ? H - Math.max(H * .2, 186) : H * .96, giuE = tall ? H - Math.max(H * .18, 180) : H * .97;
  const eh = EROE.h * EROE.k, ew = EROE.w * EROE.k;
  const sA = Math.min(largo * .98 / ew, Math.max(160, tit - su) / eh);
  const sG = Math.min(largo * .92 / 960, (giu - su) / 2500);
  const ye0 = ey(93), ye1 = ey(2627), sE = Math.min(largo * .9 / 1130, (giuE - su) / (ye1 - ye0 + 30));
  cams = {
    A: { s: sA, x: EROE.x0 + ew / 2, y: EROE.y0 + eh / 2, sx: cx, sy: su + Math.max(160, tit - su) / 2 },
    G: { s: sG, x: 877, y: 1379, sx: cx, sy: (su + giu) / 2 },
    E: { s: sE, x: 760, y: (ye0 + ye1) / 2, sx: cx, sy: (su + giuE) / 2 },
    P: { s: sG * 6.5, x: AX, y: 1925, sx: cx, sy: H * .45 },
  };
  dirty = true;
}
/* fra due inquadrature: scala logaritmica e centro coerente, uno zoom senza scivolate */
function fra(a, b, t) {
  const s = Math.exp(lerp(Math.log(a.s), Math.log(b.s), t));
  const u = Math.abs(a.s - b.s) < 1e-6 ? t : (1 / s - 1 / a.s) / (1 / b.s - 1 / a.s);
  return { s, x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), sx: lerp(a.sx, b.sx, t), sy: lerp(a.sy, b.sy, t) };
}
const apre = p => Math.min(soft(seg(p, .2, .43)), 1 - soft(seg(p, .6, .7)));   // quanto è aperto l'esploso
function camera(p) {
  if (p < .2) return fra(cams.A, cams.G, soft(seg(p, .035, .19)));
  if (p < .72) return fra(cams.G, cams.E, apre(p));
  return fra(cams.G, cams.P, soft(seg(p, .845, .945)));
}
let cam = null, ox = 0;
const sx = x => cam.sx + (x - cam.x) * cam.s + ox, sy = y => cam.sy + (y - cam.y) * cam.s;
function metti(im, a, x, y, w, h) { if (!im || a <= .004) return; c.globalAlpha = Math.min(1, a); c.drawImage(im, sx(x), sy(y), w * cam.s, h * cam.s); }
function ombra(x, y, rx, a) {                     // ombra a contatto, schiacciata
  if (a <= .004) return; const X = sx(x), Y = sy(y), R = rx * cam.s;
  c.save(); c.globalAlpha = a; c.translate(X, Y); c.scale(1, .16);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(0,10,14,.62)'); g.addColorStop(.55, 'rgba(0,10,14,.26)'); g.addColorStop(1, 'rgba(0,10,14,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.restore();
}
function copri(im, a, z) {                        // i chicchi: riempiono lo schermo
  if (!im || a <= .004) return; c.globalAlpha = Math.min(1, a);
  const w = Math.max(W, H) * z; c.drawImage(im, (W - w) / 2, H * .44 - w / 2, w, w);
}
/* una luce calda che scorre sui metalli quando il polso si muove */
const luce = document.createElement('canvas'); luce.width = luce.height = 128;
{ const l = luce.getContext('2d'), g = l.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,230,170,.5)'); g.addColorStop(.45, 'rgba(255,214,150,.16)'); g.addColorStop(1, 'rgba(255,210,140,0)'); l.fillStyle = g; l.fillRect(0, 0, 128, 128); }

/* ---------- i nomi dei pezzi ---------- */
const NOMI = PARTI.map((q, i) => ({ t: q.n, q, lato: -1, in: .425 + i * .007, out: .6 }))
  .concat(SEZ.map((a, i) => ({ t: a[0], x: a[1], y: a[2], lato: a[3], in: .745 + i * .009, out: .85 })));
NOMI.forEach(n => { const e = document.createElement('span'); e.className = 'pezzo'; e.textContent = n.t; $('#pezzi').append(e); n.el = e; n.v = 0; });
function misuraNomi() { NOMI.forEach(n => { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }); dirty = true; }
function nomi(p, pos) {
  c.globalCompositeOperation = 'source-over';
  const colS = sx(ex(447)) - 20, colD = sx(790) + 16, colL = sx(405) - 14;
  NOMI.forEach(n => {
    const v = Math.min(soft(seg(p, n.in, n.in + .025)), 1 - seg(p, n.out - .02, n.out));
    if (v <= 0) { if (n.v > 0) { n.el.style.opacity = 0; n.v = 0; } return; }
    n.v = v;
    let x, y, x2;
    if (n.q) { x = sx(n.q.x + n.q.w * n.q.fx); y = sy(pos[n.q.i] - n.q.h / 2 + n.q.h * n.q.fy); x2 = Math.min(colS, x - 14); }
    else { x = sx(n.x); y = sy(n.y); x2 = n.lato < 0 ? Math.min(colL, x - 14) : Math.max(colD, x + 14); }
    const xe = lerp(x, x2, v);
    c.globalAlpha = v * .5; c.strokeStyle = '#01141a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(xe, y); c.stroke();
    c.globalAlpha = v; c.strokeStyle = '#d7c048'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x, y); c.lineTo(xe, y); c.stroke();
    c.fillStyle = '#d7c048'; c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill();
    const lx = n.lato < 0 ? Math.max(8, x2 - 7 - n.w) : Math.min(W - n.w - 8, x2 + 7);
    n.el.style.transform = `translate(${lx.toFixed(1)}px,${(y - n.h / 2).toFixed(1)}px)`; n.el.style.opacity = seg(v, .35, 1);
  });
}

/* ---------- disegno ---------- */
let cur = 0, target = 0, rx = 0, rxT = 0, respiro = 0;
const pos = new Array(PARTI.length);
function disegna() {
  const p = cur; cam = camera(p);
  const quiete = 1 - seg(p, .02, .1);
  if (!calm) { cam.s *= 1 + .01 * Math.sin(respiro * .8) * quiete; ox = rx * W * .022 * (1 - seg(p, .9, .96)); } else ox = 0;
  c.setTransform(D, 0, 0, D, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.imageSmoothingQuality = 'high';
  c.drawImage(fondo, 0, 0, W, H);

  const t = p < .72 ? apre(p) : 0, viaTutto = 1 - seg(p, .9, .945);
  // la macchina intera
  const aE = 1 - seg(p, .1, .17);
  ombra(EROE.x0 + EROE.w * EROE.k * .5, EROE.y0 + EROE.h * EROE.k * .985, EROE.w * EROE.k * .56, aE * .9);
  metti(IMG.eroe, aE, EROE.x0, EROE.y0, EROE.w * EROE.k, EROE.h * EROE.k);
  // il gruppo chiuso, poi i pezzi, poi la sezione
  const aG = seg(p, .085, .15) * (1 - seg(t, .03, .3)), aS = soft(seg(p, .69, .735));
  ombra(AX, 2625, 300, Math.max(aG, aS) * viaTutto * (1 - seg(t, 0, .2)));
  if (aS < 1) metti(IMG.gruppo, aG * viaTutto, GR.x, GR.y, GR.w, GR.h);
  metti(IMG.sezione, aS * viaTutto, GR.x, GR.y, GR.w, GR.h);
  if (t > 0) {
    const m = soft(t);
    for (const i of ORDINE) {
      const q = PARTI[i]; pos[i] = lerp(q.ya, q.ye, m);
      metti(IMG['p' + i], seg(t, q.dentro ? .1 : .03, q.dentro ? .34 : .26), q.x, pos[i] - q.h / 2, q.w, q.h);
    }
  }
  // riflesso
  if (!calm && p < .93) {
    const r = Math.max(W, H * .6) * 1.1, lx = cam.sx - W * (rx * .5 - .14 * Math.sin(respiro * .5) * quiete), ly = H * lerp(.26, .46, p);
    c.globalCompositeOperation = 'overlay'; c.globalAlpha = (1 - seg(p, .86, .93)) * .8; c.drawImage(luce, lx - r / 2, ly - r / 2, r, r); c.globalCompositeOperation = 'source-over';
  }
  // il chicco: prima sfocato, poi a fuoco
  if (p > .87) { const z = calm ? 1.06 : lerp(1.34, 1.06, soft(seg(p, .87, 1))); copri(IMG.sfocati || IMG.chicchi, seg(p, .875, .915), z); copri(IMG.chicchi, soft(seg(p, .905, .95)), z); }

  nomi(p, pos); c.globalAlpha = 1;
  frasi.forEach(({ el, at: [i, o] }) => { const v = Math.min(soft(seg(p, i, i + .03)), 1 - seg(p, o - .025, o)); el.style.opacity = v; el.style.transform = calm ? '' : `translateY(${(1 - v) * 18}px)`; });
  const e = body.dataset.state === 'fine' ? 1 : soft(seg(p, .945, .985));
  fine.style.opacity = e; fine.style.visibility = e > .02 ? 'visible' : 'hidden';
  if (!calm) fine.style.transform = `translateY(${(1 - e) * 22}px)`;
  gesto.classList.toggle('on', viva() && target < .05 && p < .05 && !guida);
}
const viva = () => body.dataset.state === 'sensore' || body.dataset.state === 'dito';

/* ---------- il giro: avanza, si assesta, si blocca ---------- */
const VEL = .3;                                   // tutta la sequenza non dura mai meno di tre secondi e mezzo
let prima = 0, inFondo = 0, guida = false, modo = 'dito';
function giro(t) {
  const dt = Math.min(.05, (t - prima) / 1000 || .016); prima = t;
  const st = body.dataset.state, v = cur, r = rx;
  { const passo = (target - cur) * (1 - Math.exp(-dt / (guida ? .32 : calm ? .06 : .2))), tetto = guida || calm ? 1 : VEL * dt;   // lento: mai più di VEL al secondo, anche con un colpo di polso
    cur += Math.max(-tetto, Math.min(tetto, passo)); } if (Math.abs(target - cur) < .0004) cur = target;
  rx += (rxT - rx) * (1 - Math.exp(-dt / .3)); if (Math.abs(rxT - rx) < .0008) rx = rxT;
  if (viva()) {
    if (guida && cur < .012) { guida = false; calibra(); }
    // in fondo: se ci resta un quarto di secondo, la pagina si ferma lì
    inFondo = !guida && cur > .975 ? inFondo + dt : 0;
    if (inFondo > .25) ferma();
  }
  const fermo = cur > .1 || calm || st === 'fine'; if (!fermo) respiro += dt;
  if (cams && (dirty || cur !== v || rx !== r || !fermo)) { dirty = false; disegna(); }
  requestAnimationFrame(giro);
}
function ferma() {                                // il finale: niente sensore, niente dito, solo i link
  modo = body.dataset.state; inFondo = 0; target = 1; rxT = 0; dito = null;
  stato('fine'); fine.setAttribute('aria-hidden', 'false');
  clearTimeout(saluto); saluto = setTimeout(() => {                     // un attimo sul chicco, poi il congedo (anche con «riduci movimento»: il testo va letto)
    body.classList.add('saluto');
    if (document.activeElement === body) fine.focus({ preventScroll: true });   // chi usa la tastiera riparte dai link
  }, 2200);
}
let saluto = 0;
function rifai() {
  if (body.dataset.state !== 'fine') return;
  clearTimeout(saluto); body.classList.remove('saluto');
  if (fine.contains(document.activeElement)) document.activeElement.blur();
  fine.setAttribute('aria-hidden', 'true'); guida = true; target = 0; rxT = 0; calibra(); stato(modo);
}
$('#rifai').addEventListener('click', rifai);

/* ---------- inclinazione ---------- */
/* L'assetto si ricava dalla gravità (non da beta e gamma crudi): stabile anche a telefono dritto.
   La finestra di 40° scorre con la mano. Il segnale passa da un filtro (LISCIO) e da una zona morta (GIOCO):
   il tremito della mano resta sotto soglia e l'immagine sta ferma. */
const AMP = 40, FERMO = 2.5, GIOCO = .8, LISCIO = .09, RAD = Math.PI / 180;
let base = null, verso = 1, passo = null, campioni = [], ultimo = 0, filtro = null, tenuto = 0, latoF = 0;
function assetto(e) {
  const b = e.beta * RAD, g = e.gamma * RAD, a = (screen.orientation?.angle ?? window.orientation ?? 0) * RAD;
  const ux = -Math.cos(b) * Math.sin(g), uy = Math.sin(b), uz = Math.cos(b) * Math.cos(g);
  return { beta: Math.atan2(ux * Math.sin(a) + uy * Math.cos(a), uz) / RAD, lato: ux * Math.cos(a) - uy * Math.sin(a) };
}
function calibra() { base = null; campioni = []; passo = null; filtro = null; }
function sensore(e) {
  if (e.beta == null || e.gamma == null) return;
  const ora = performance.now(), dt = Math.min(.1, (ora - (ultimo || ora)) / 1000); ultimo = ora;
  if (!viva() || guida) return;
  if (body.dataset.state === 'dito') stato('sensore');
  const q = assetto(e);
  if (passo !== null) q.beta += 360 * Math.round((passo - q.beta) / 360);
  passo = q.beta;
  filtro = filtro === null ? q.beta : filtro + (q.beta - filtro) * (1 - Math.exp(-dt / LISCIO));
  if (base === null) {                     // la posizione di partenza è la media dei primi istanti
    campioni.push([q.beta, ora]);
    if (campioni.length < 3 || ora - campioni[0][1] < 180) return;
    const m = campioni.reduce((s, x) => s + x[0], 0) / campioni.length;
    verso = m >= 36 ? -1 : 1;              // in mano: si inclina all'indietro; quasi piatto sul tavolo: si alza
    base = m - verso * (target > 0 ? target * AMP + FERMO : 0); filtro = m; tenuto = target * AMP;
  }
  let d = (filtro - base) * verso - FERMO;
  if (d < -FERMO) { base = filtro; d = -FERMO; }
  if (d > AMP) { base += verso * (d - AMP); d = AMP; }
  // zona morta: il valore tenuto segue la mano solo quando esce dal gioco
  if (d > tenuto + GIOCO) tenuto = d - GIOCO; else if (d < tenuto - GIOCO) tenuto = d + GIOCO;
  const n = clamp((tenuto + GIOCO * (tenuto / AMP * 2 - 1)) / AMP);   // il gioco non ruba né l'inizio né la fine
  target = n > .94 ? 1 : n;                // vicino al fondo si va in fondo
  if (!calm) { latoF += (q.lato - latoF) * (1 - Math.exp(-dt / .12)); const l = clamp(latoF / .5, -1, 1); if (Math.abs(l - rxT) > .05) rxT = l; }
}
addEventListener('orientationchange', calibra);
document.addEventListener('visibilitychange', () => { if (!document.hidden) calibra(); });

/* ---------- dito, mouse, rotella, tasti ---------- */
function sposta(d) {
  if (!viva() || guida) return;
  const n = clamp(target + d);
  if (base !== null) { base -= verso * (n - target) * AMP; tenuto = n * AMP; }   // col sensore attivo il dito sposta la finestra
  target = n;
}
let dito = null;
scena.addEventListener('pointerdown', e => { if (!viva() || dito || e.button || e.target.closest('a,button')) return; dito = { id: e.pointerId, y: e.clientY, x: e.clientX, v: 0, t: e.timeStamp }; });
addEventListener('pointermove', e => {
  if (!dito || e.pointerId !== dito.id) return;
  const dy = dito.y - e.clientY, dt = Math.max(1, e.timeStamp - dito.t);
  dito.v = lerp(dito.v, dy / dt, .4); sposta(dy / (H * 1.05));
  if (base === null && !calm) rxT = clamp((e.clientX - dito.x) / (W * .6), -1, 1);
  dito.y = e.clientY; dito.t = e.timeStamp;
});
const lascia = e => {
  if (!dito || e.pointerId !== dito.id) return;
  if (e.timeStamp - dito.t < 60) sposta(clamp(dito.v * 130 / H, -.16, .16));
  if (target > .94) sposta(1);              // lasciato vicino al fondo: va in fondo e si ferma
  if (base === null) rxT = 0; dito = null;
};
addEventListener('pointerup', lascia); addEventListener('pointercancel', lascia);
scena.addEventListener('dragstart', e => e.preventDefault());
scena.addEventListener('wheel', e => { e.preventDefault(); sposta(e.deltaY * (e.deltaMode ? 16 : 1) / 2600); if (target > .94) sposta(1); }, { passive: false });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { location.href = 'index.html'; return; }
  const d = { ArrowDown: .04, ArrowRight: .04, PageDown: .12, ArrowUp: -.04, ArrowLeft: -.04, PageUp: -.12 }[e.key];
  if (d && viva()) { e.preventDefault(); sposta(d); if (target > .94) sposta(1); }
});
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

/* tornando indietro da un link la pagina riparte pulita, mai bloccata a metà */
addEventListener('pageshow', e => { if (e.persisted) { calibra(); dirty = true; } });
const rimisura = () => { misura(); misuraNomi(); };
addEventListener('resize', rimisura);
new ResizeObserver(() => { if (scena.clientWidth !== W || scena.clientHeight !== H) rimisura(); }).observe(scena);
rimisura(); document.fonts?.ready.then(rimisura); document.fonts?.load('20px Worcester').then(rimisura, () => {});
if (matchMedia('(hover: hover) and (pointer: fine)').matches) $('.invito').textContent = 'Clicca, poi trascina';
requestAnimationFrame(giro);
uno(coda++).then(() => { for (let i = 0; i < 5; i++) operaio(); });
/* per le prove: stato leggibile da fuori, nessun effetto sulla pagina */
window.__leva = { get p() { return cur; }, get target() { return target; }, get rx() { return rx; }, get stato() { return body.dataset.state; } };
})();
