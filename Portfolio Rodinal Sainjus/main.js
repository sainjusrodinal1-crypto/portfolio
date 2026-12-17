/* Portfolio Rodinal Sainjus — logique et effets (aucune dépendance) */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, B = document.body;
const S = window.SITE, SK = window.SKILLS, P = window.PROJECTS, PA = window.PATH, E5 = window.E5;
const pad = n => String(n).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Rend cliquables les adresses https:// d’un texte déjà échappé (sources de veille)
const linkify = s => s.replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);

/* ---------- Remplissage du contenu ---------- */
$$('[data-short]').forEach(e => e.textContent = S.short);
$$('[data-name]').forEach(e => e.textContent = S.name);
$('[data-role]').textContent = S.role;
$('[data-about]').textContent = S.about;
$('#facts').innerHTML = S.facts.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('');
const rows = $$('.row');
rows.forEach((r, i) => r.textContent = S.rows[i] || '');
const lead = $('#lead');
lead.innerHTML = S.lead.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ');
const lw = $$('#lead span');
$('#soc').innerHTML = S.socials.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('');
const ml = $('#ml'); ml.href = 'mailto:' + S.email; ml.textContent = S.email;

// Lettres du nom (apparition floue, lettre par lettre)
let li_ = 0;
$$('.mark > span').forEach(l => {
  l.innerHTML = [...l.textContent].map(c => `<span aria-hidden="true" style="--i:${li_++}">${c}</span>`).join('');
});

// Compétences
const trk = $('#trk');
trk.innerHTML = SK.map(([a, b, c, t, d], i) =>
  `<div class="it${d ? ' ck' : ''}" style="--c:${c};--t:${t}"${d ? ` role="button" tabindex="0" data-s="${i}" aria-label="Voir mes réalisations : ${esc(a)}"` : ''}>${d && d.img ? `<img src="${esc(d.img)}" alt="" aria-hidden="true">` : ''}<em>${pad(i + 1)}</em>${esc(a)}<small>${esc(b)}</small>${d ? '<span class="more">Voir mes réalisations →</span>' : ''}</div>`).join('');
$('#st').textContent = pad(SK.length);
const its = $$('.it');

// Projets : cylindre + index
const cyl = $('#cyl'), idx = $('#idx'), N = P.length, STEP = 360 / N;
cyl.innerHTML = P.map((p, i) =>
  `<button class="w" data-i="${i}" style="--a:${i * STEP}deg;--c:${p.bg};--t:${p.fg}" aria-label="Ouvrir le projet ${esc(p.title)}"><u>${pad(i + 1)}</u><b>${esc(p.title)}</b><i>${esc(p.cat)}</i></button>`).join('');
idx.innerHTML = P.map((p, i) => `<li><button data-i="${i}">${pad(i + 1)} · ${esc(p.title)}</button></li>`).join('');
const ws = $$('.w'), lis = $$('.idx li');

// Parcours
$('#path').innerHTML = PA.map(([t, d, x], i) =>
  `<details class="rv"${i === 0 ? ' open' : ''}><summary><span>${esc(t)}<em>${esc(d)}</em></span></summary><p>${linkify(esc(x))}</p></details>`).join('');

// E5
$('#e5i').innerHTML = E5.info.map(([k, v]) => `<span>${k ? `<b>${esc(k)} :</b> ` : ''}${k ? esc(v) : v}</span>`).join('');
let th = `<thead><tr><th scope="col">Réalisations professionnelles</th>${E5.blocks.map(b => `<th scope="col">${esc(b)}</th>`).join('')}</tr></thead><tbody>`;
const cols = E5.blocks.length + 1;
E5.rows.forEach(r => {
  if (r.group) th += `<tr class="grp"><td colspan="${cols}">${r.group}</td></tr>`;
  else if (r.sub) th += `<tr class="sub"><td colspan="${cols}">${r.sub}</td></tr>`;
  else th += `<tr><th scope="row">${esc(r[0])}</th>${E5.blocks.map((_, j) => r[1].includes(j) ? '<td class="y">✓</td>' : '<td class="m">—</td>').join('')}</tr>`;
});
$('#e5t').insertAdjacentHTML('beforeend', th + '</tbody>');
$('#e5d').innerHTML = E5.details.map(([t, l]) =>
  `<details class="rv"><summary><span>${esc(t)}</span></summary><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('');

// Preuves par compétence (documents du Drive)
$('#e5p').innerHTML = E5.blocks.map((b, i) => {
  const L = (E5.proofs || []).filter(p => p.b === i);
  const body = L.length
    ? `<ul>${L.map(p => `<li><b>${esc(p.sub)}</b> — <a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.doc)}</a><br>${esc(p.proof)}${p.res ? `<small>À noter : ${esc(p.res)}</small>` : ''}</li>`).join('')}</ul>`
    : '<p>Aucune preuve explicite pour l’instant.</p>';
  return `<details class="rv"><summary><span>B1.${i + 1} — ${esc(b)}<em>${L.length ? L.length + ' preuve(s)' : 'À compléter'}</em></span></summary>${body}</details>`;
}).join('');

// Fichiers (CV + Excel)
const cv = window.ASSET_CV || S.cv, xl = window.ASSET_XLSX || S.xlsx;
$('#cvd').href = cv; $('#cvo').href = cv; $('#cvp').href = cv; $('#xlb').href = xl;
$('#cvi').src = window.ASSET_CV_PREVIEW || S.cvPreview;

/* ---------- Chargement ---------- */
const ld = $('#ld'), ln = $('#ln'), lb = $('#lb'); let n = 0;
const start = () => { B.classList.add('go'); ld.classList.add('x'); };
if (RM) start();
else {
  const iv = setInterval(() => {
    n = Math.min(100, n + 3 + (Math.random() * 6 | 0));
    ln.textContent = pad(n); lb.style.transform = `scaleX(${n / 100})`;
    if (n >= 100) { clearInterval(iv); setTimeout(start, 250); }
  }, 40);
}

/* ---------- Champ de lignes (canvas) ---------- */
function field() {
  const c = $('#cv'), d = Math.min(1.5, devicePixelRatio || 1);
  const w = c.width = innerWidth * 1.12 * d, h = c.height = innerHeight * 1.12 * d, x = c.getContext('2d');
  const s = getComputedStyle(document.documentElement), bg = s.getPropertyValue('--bone').trim(), fg = s.getPropertyValue('--ink').trim();
  x.fillStyle = bg; x.fillRect(0, 0, w, h); x.lineCap = 'round'; x.strokeStyle = fg;
  const V = [[.2, .35, .2], [.8, .6, .2], [.45, .92, .15], [.6, .1, .12]].map(([a, b, r]) => [a * w, b * h, r * Math.max(w, h)]);
  const NN = innerWidth < 700 ? 1300 : 2600;
  for (let n = 0; n < NN; n++) {
    let px = Math.random() * w, py = Math.random() * h; x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 30; k++) {
      let vx = Math.cos(Math.sin(px * .004 / d) * 3 + py * .003 / d), vy = Math.sin(Math.cos(py * .005 / d) * 3 + px * .002 / d);
      for (const [cx, cy, r] of V) { const dx = px - cx, dy = py - cy, m = Math.exp(-(dx * dx + dy * dy) / (r * r)) * 3, l = Math.hypot(dx, dy) || 1; vx += -dy / l * m; vy += dx / l * m; }
      const l = Math.hypot(vx, vy) || 1; px += vx / l * 5 * d; py += vy / l * 5 * d; x.lineTo(px, py);
    }
    x.globalAlpha = .15 + Math.random() * .4; x.lineWidth = (.6 + Math.random() * 1.6) * d; x.stroke();
  }
}
field();

/* ---------- Contour vivant autour du monogramme ---------- */
const bp = $('#bp'), bd = $('#bd'); let t = 0, prox = 0, pxt = 0, ax = 0;
function blob() {
  t += .012; prox += (pxt - prox) * .08; const M = 96, Q = [];
  for (let i = 0; i < M; i++) {
    const a = i / M * 6.2832;
    const k = 1 + .04 * Math.sin(3 * a + 2 * t) + .028 * Math.sin(5 * a - 3 * t) + .016 * Math.sin(7 * a + t) + .09 * prox * Math.pow(Math.max(0, Math.cos(a - ax)), 2);
    Q.push([(130 + 112 * k * Math.cos(a)).toFixed(1), (130 + 112 * k * Math.sin(a)).toFixed(1)]);
  }
  bp.setAttribute('d', 'M' + Q.map(q => q.join(',')).join('L') + 'Z');
  const q = Q[Math.floor(t * 14) % M]; bd.setAttribute('cx', q[0]); bd.setAttribute('cy', q[1]);
}
blob();

/* ---------- Cylindre de projets : défilement + glisser + clavier ---------- */
let wp = 0, off = 0, cur = -1, moved = 0, dr = null;
const TURN = STEP * (N - 1);
function cylUpdate() {
  const rot = -wp * TURN + off, k = ((Math.round(-rot / STEP) % N) + N) % N;
  cyl.style.transform = `translateZ(calc(var(--R) * -1)) rotateX(-6deg) rotateY(${rot}deg)`;
  if (k !== cur) {
    cur = k;
    ws.forEach((e, i) => { e.classList.toggle('on', i === k); e.tabIndex = i === k ? 0 : -1; });
    lis.forEach((e, i) => e.classList.toggle('on', i === k));
    $('#ll').textContent = P[k].title; $('#lc').textContent = P[k].cat; $('#lnum').textContent = pad(k + 1) + ' / ' + pad(N);
  }
}
const snap = () => { off = Math.round((-wp * TURN + off) / STEP) * STEP + wp * TURN; };
const wst = $('#wst');
wst.addEventListener('pointerdown', e => { dr = { x: e.clientX, o: off }; moved = 0; });
addEventListener('pointermove', e => {
  if (!dr) return; const dx = e.clientX - dr.x;
  if (Math.abs(dx) > 6) { moved = 1; cyl.classList.add('dg'); }
  if (moved) { off = dr.o + dx * .4; cylUpdate(); }
});
addEventListener('pointerup', () => {
  if (!dr) return; dr = null;
  if (moved) { snap(); cyl.classList.remove('dg'); cylUpdate(); setTimeout(() => moved = 0, 60); }
});
wst.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault(); snap(); off += e.key === 'ArrowRight' ? -STEP : STEP; cylUpdate(); ws[cur].focus({ preventScroll: true });
  }
});
$$('[data-i]').forEach(b => b.addEventListener('click', e => { if (!moved) openP(+b.dataset.i, e); }));

/* ---------- Fiche projet (ouverture circulaire) ---------- */
const pm = $('#pm'); let opener;
function showM(e) {
  opener = document.activeElement;
  const x = e && e.clientX ? e.clientX : innerWidth / 2, y = e && e.clientY ? e.clientY : innerHeight / 2;
  pm.style.setProperty('--ox', x + 'px'); pm.style.setProperty('--oy', y + 'px');
  pm.classList.add('o'); B.classList.add('lock'); pm.setAttribute('aria-hidden', 'false'); $('#px').focus();
}
// Fiche d’une compétence : illustration, réalisations et liens vers les preuves
function openS(i, e) {
  const [a, b, c, , d] = SK[i]; if (!d) return;
  $('#pa').style.setProperty('--bg', `repeating-linear-gradient(90deg,rgba(127,127,127,.12) 0 1px,transparent 1px 36px),repeating-linear-gradient(0deg,rgba(127,127,127,.12) 0 1px,transparent 1px 36px),${c}`);
  $('#pa').innerHTML = d.img ? `<img class="sk" src="${esc(d.img)}" alt="Illustration : ${esc(a)}">` : '';
  $('#py').textContent = 'Compétence ' + pad(i + 1); $('#pt').textContent = a; $('#pd').textContent = d.desc;
  $('#pl').textContent = 'Outils : ' + b; $('#pnn').textContent = '';
  $('#pls').innerHTML = (d.links || []).map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('');
  showM(e);
}
// Les cartes sont inclinées en 3D : le navigateur envoie le clic à la bande (#trk) et non à la carte.
// On retrouve donc la carte placée sous le pointeur à partir de sa position à l’écran.
const cardAt = (x, y) => $$('.it.ck').find(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
const skS = $('#skills');
skS.addEventListener('click', e => { const c = cardAt(e.clientX, e.clientY); if (c) openS(+c.dataset.s, e); });
skS.addEventListener('pointermove', e => { trk.style.cursor = cardAt(e.clientX, e.clientY) ? 'pointer' : ''; });
$$('.it.ck').forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openS(+el.dataset.s); } }));
function openP(i, e) {
  const p = P[i];
  $('#pa').style.setProperty('--bg', `repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 1px,transparent 1px 36px),repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 1px,transparent 1px 36px),radial-gradient(circle at 70% 30%,#3d4dff,${p.bg} 70%)`);
  $('#pa').innerHTML = p.img ? `<img src="${esc(p.img)}" alt="Schéma illustrant le projet ${esc(p.title)}">` : '<span>Image du projet à venir</span>';
  $('#py').textContent = pad(i + 1) + ' — ' + p.cat; $('#pt').textContent = p.title; $('#pd').textContent = p.desc;
  $('#pl').textContent = p.tools ? 'Outils : ' + p.tools : '';
  $('#pnn').textContent = p.tools ? '' : 'Ce projet sera ajouté bientôt.';
  $('#pls').innerHTML = '';
  showM(e);
}
function closeP() { pm.classList.remove('o'); B.classList.remove('lock'); pm.setAttribute('aria-hidden', 'true'); opener && opener.focus(); }
$('#px').onclick = closeP;
addEventListener('keydown', e => { if (e.key === 'Escape' && pm.classList.contains('o')) closeP(); });

/* ---------- Effets liés au défilement (lissés) ---------- */
let T, ly = scrollY, dirty = 1;
const rev = $('#rev'), card = $('#card'), facts = $$('#facts li'), orb = $('.orb'), tll = $('#tll'), sb = $('#sb'), sn = $('#sn');
function measure() {
  const y = scrollY, g = e => { const b = e.getBoundingClientRect(); return [b.top + y, b.height]; };
  T = { pin: g($('#pin')), strip: g($('#skills')), works: g($('#works')), lead: g(lead), rows: rows.map(g), tl: g($('.tl-wrap')) };
  const o = orb.getBoundingClientRect(), r = rev.getBoundingClientRect();
  rev.style.setProperty('--ox', ((o.left - r.left + o.width / 2) / r.width * 100) + '%');
  rev.style.setProperty('--oy', ((o.top - r.top + o.height / 2) / r.height * 100) + '%');
  dirty = 1;
}
let lastSk = -1;
function fx() {
  const H = innerHeight, W = innerWidth;
  $('#pg').style.transform = `scaleX(${cl(ly / (document.documentElement.scrollHeight - H))})`;
  // Révélation « À propos »
  let p = cl((ly - T.pin[0]) / (T.pin[1] - H));
  rev.style.clipPath = `circle(${cl(p * 1.6) * 150}vmax at var(--ox) var(--oy))`;
  card.style.setProperty('--o', cl((p - .4) / .25)); card.style.setProperty('--s', .8 + .2 * cl((p - .4) / .4));
  facts.forEach((f, i) => f.style.setProperty('--o', cl((p - .55 - i * .07) / .2)));
  // Bande de compétences
  p = cl((ly - T.strip[0]) / (T.strip[1] - H)); const tx = -p * (trk.offsetWidth - W);
  trk.style.transform = `translateX(${tx}px)`; sb.style.transform = `scaleX(${p})`;
  let best = 0, bd_ = 1e9;
  its.forEach((e, i) => {
    const d = (e.offsetLeft + tx + e.offsetWidth / 2 - W / 2) / W;
    if (Math.abs(d) < bd_) { bd_ = Math.abs(d); best = i; }
    e.style.transform = `translateZ(${-Math.abs(d) * 160}px) rotateY(${-d * 28}deg) rotateZ(${d * 3}deg)`;
  });
  if (best !== lastSk) { lastSk = best; sn.textContent = pad(best + 1); }
  // Lignes de mots
  rows.forEach((e, i) => { const d = (T.rows[i][0] + T.rows[i][1] / 2 - ly - H / 2) / H; e.style.transform = `translateX(${(i % 2 ? 1 : -1) * d * 32}vw)`; });
  const q = cl((ly + H * .85 - T.lead[0]) / (H * .5));
  lw.forEach((e, i) => e.style.opacity = .18 + .82 * cl(q * lw.length * 1.2 - i));
  // Frise
  tll.style.transform = `scaleY(${cl((ly + H * .6 - T.tl[0]) / T.tl[1])})`;
  // Cylindre
  wp = cl((ly - T.works[0]) / (T.works[1] - H)); cylUpdate();
}
const cu = $('#cu'); let cx = 0, cy = 0, tx_ = 0, ty_ = 0;
function loop() {
  requestAnimationFrame(loop);
  const d = scrollY - ly;
  if (Math.abs(d) > .05 || dirty) { ly = RM || Math.abs(d) < .5 ? scrollY : ly + d * .12; dirty = 0; fx(); }
  if (!RM && ly < innerHeight * 1.3) blob();
  cx += (tx_ - cx) * .2; cy += (ty_ - cy) * .2; cu.style.transform = `translate(${cx}px,${cy}px)`;
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { measure(); field(); }, 200); });
addEventListener('load', measure); measure(); loop();

/* ---------- Apparitions + lien actif ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.svc .k, .svc .h2, .svc .info, .svc .tw, .svc .dl, #cvp, .rv').forEach(e => { e.classList.add('rv'); io.observe(e); });
const navs = $$('header nav a');
const io2 = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
['about', 'skills', 'works', 'parcours', 'e5', 'cvs', 'contact'].forEach(id => io2.observe(id === 'about' ? $('#pin') : $('#' + id)));

/* ---------- Pointeur : curseur, lumière, inclinaison, bouton aimanté ---------- */
addEventListener('pointermove', e => {
  tx_ = e.clientX; ty_ = e.clientY;
  const o = orb.getBoundingClientRect(), a = e.clientX - (o.left + o.width / 2), b = e.clientY - (o.top + o.height / 2);
  ax = Math.atan2(b, a); pxt = cl(1 - Math.hypot(a, b) / (o.width * 1.4));
});
document.addEventListener('pointerover', e => cu.classList.toggle('h', !!e.target.closest('a,button,summary,input,textarea')));
$$('.hero,.talk').forEach(el => el.addEventListener('pointermove', e => {
  const b = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - b.left + 'px'); el.style.setProperty('--my', e.clientY - b.top + 'px');
}));
rev.addEventListener('pointermove', e => {
  card.style.setProperty('--ry', (e.clientX / innerWidth - .5) * 14 + 'deg'); card.style.setProperty('--rx', -(e.clientY / innerHeight - .5) * 14 + 'deg');
});
const magnet = (zone, el, r = 160) => zone.addEventListener('pointermove', e => {
  const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
  el.style.transform = Math.hypot(dx, dy) < r ? `translate(${dx * .25}px,${dy * .25}px)` : '';
});
magnet($('#contact'), $('#btn'));
$$('.dl a').forEach(a => magnet(a.parentElement, a, 110));

/* ---------- Thème + formulaire ---------- */
$('#th').onclick = () => { const h = document.documentElement; h.dataset.t = h.dataset.t === 'l' ? 'd' : 'l'; field(); };
$('#fm').addEventListener('submit', e => {
  e.preventDefault(); const nm = $('#fn').value, m = $('#fe').value, x = $('#fx').value;
  location.href = `mailto:${S.email}?subject=${encodeURIComponent('Contact portfolio : ' + nm)}&body=${encodeURIComponent(x + '\n\n' + nm + ' (' + m + ')')}`;
});
})();
