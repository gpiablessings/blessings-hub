/* Blessings Screen: lirik bergerak penuh layar dan hitung mundur sebelum ibadah */
'use strict';
// 3D sungguhan (layar-3d.js); kalau laptop tidak sanggup, diganti gaya ringan yang mirip
const GERAKD = [['3pesta', 'Pesta 3D'], ['3studio', 'Studio 3D'], ['3emas', 'Emas 3D']], tigaD = k => /^3/.test(k || ''), GANTI3 = { '3pesta': 'balon', '3studio': 'balok', '3emas': 'gema' };
let janji3; const muat3 = () => janji3 || (janji3 = new Promise(ok => { const s = document.createElement('script'); s.src = 'layar-3d.js'; s.onload = () => ok(true); s.onerror = () => { janji3 = null; ok(false); }; document.head.appendChild(s); }));
const GERAK3 = [['balok', 'Balok'], ['balon', 'Balon'], ['ayun', 'Ayun'], ['lipat', 'Lipat'], ['kubus', 'Kubus'], ['meriah', 'Meriah']];   // tulisan timbul
const GERAK = [['blok', 'Blok'], ['jalan', 'Jalan'], ['pita', 'Pita'], ['keliling', 'Keliling'], ['gema', 'Gema'], ['lompat', 'Lompat']];
const PALET_GERAK = { '3pesta': 'ungu', '3studio': 'merah', '3emas': 'navy', balok: 'navy', balon: 'ungu', ayun: 'laut', lipat: 'merah', kubus: 'navy', meriah: 'emas', blok: 'navy', jalan: 'merah', pita: 'emas', keliling: 'ungu', gema: 'terang', lompat: 'laut' };
// Ganti warna tiap slide: urutan palet yang tetap terbaca untuk gaya itu, dimulai dari warna yang dipilih
const PUTAR_CERIA = ['ungu', 'navy', 'laut'], PUTAR = { '3pesta': PUTAR_CERIA, balon: PUTAR_CERIA, ayun: PUTAR_CERIA, kubus: PUTAR_CERIA, '3emas': ['navy', 'merah', 'ungu', 'laut'] };
const gantiW = g => g.ganti === 'ya' || g.ganti !== 'tidak' && !!g.gerak;
function gayaKe(g, i) {
  if (!(i > 0) || !gantiW(g)) return g; const geser = (l, x) => { l = l.includes(x) ? l : [x].concat(l); return l[(l.indexOf(x) + i) % l.length]; };
  if (g.gerak) return Object.assign({}, g, { palet: geser(PUTAR[g.gerak] || ['navy', 'emas', 'merah', 'terang', 'laut', 'ungu'], g.palet) });
  const [a, b, c] = String(g.latar).split(':'); return a === 'gl' ? Object.assign({}, g, { latar: `gl:${b}:${geser(Object.keys(WARNA_GL), c)}` }) : g;
}
const KAT = [['semua', 'Semua'], ['p', 'Praise'], ['w', 'Worship'], ['n', 'Natal']], katGerak = k => k === 'gema' || k === 'keliling' || k === '3emas' ? 'w' : 'p';
// Tiap palet: dasar, tulisan redup di belakang, tulisan utama, aksen, tulisan di atas aksen
const PALET = { navy: ['#0c1a4a', '#1b2d6b', '#ffffff', '#f2c14e', '#0c1a4a'], merah: ['#a3182a', '#bd3242', '#fff6e8', '#f7cf6b', '#5d0a16'], emas: ['#f0bb45', '#e2a92f', '#101c4c', '#a3182a', '#fff6e8'], terang: ['#f3f5fb', '#dfe4f3', '#0c1a4a', '#b3202f', '#ffffff'], ungu: ['#33176b', '#472686', '#ffffff', '#ff9d6e', '#2a0f5a'], laut: ['#04494f', '#0d5f66', '#ffffff', '#9be8c4', '#04383d'] };
const paletDari = k => PALET[k] || PALET.navy;
const gayaPalet = k => { const p = paletDari(k); return `--d:${p[0]};--r:${p[1]};--t:${p[2]};--a:${p[3]};--ta:${p[4]}`; };
const detakDari = b => Math.min(200, Math.max(40, +b || 90));
function isiGerak(d, baris, g, esc) {
  const tiga = GERAK3.some(x => x[0] === g.gerak), m = tiga || GERAK.some(x => x[0] === g.gerak) ? g.gerak : 'blok', kata = baris.join(' ').split(/\s+/).filter(Boolean), fr = esc(kata.join(' ')), pj = Math.max(4, kata.join(' ').length); let blk = '', i = 0;
  const kt = (w, b) => { const n = i++, hr = m === 'ayun' ? [...w].map((c, h) => `<b data-t="${esc(c)}" style="--h:${n * 2 + h}">${esc(c)}</b>`).join('') : esc(w); return `<span class="kt" style="--i:${urutKe(g, n, b, kata.length)};--w:${n}">${tiga ? `<span class="k3 u${n % 4}${n % 2 ? ' gj' : ''}" data-t="${esc(w)}">${hr}</span>` : hr}</span>`; }, isi = baris.map((b, bi) => `<span class="ln">${b.split(/\s+/).filter(Boolean).map(w => kt(w, bi)).join(' ')}</span>`).join('');
  const ulang = n => Array(Math.ceil(n / (pj + 3)) + 1).fill(fr).join('<i></i>') + '<i></i>', jalur = (n, k) => { const u = ulang(n), pan = (pj + 3) * (Math.ceil(n / (pj + 3)) + 1); return `<div class="gr" style="--n:${k};--pn:${pan}"><span>${u}</span><span>${u}</span></div>`; };
  if (m === 'jalan') blk = [0, 1, 2, 3, 4].map(k => jalur(34, k)).join('');
  if (m === 'pita') blk = [0, 1].map(k => jalur(50, k)).join('');
  if (m === 'keliling') blk = `<svg viewBox="-800 -450 1600 900" preserveAspectRatio="xMidYMid slice">${[[365, 96], [520, 118], [700, 140]].map(([r, f], k) => { const kl = 2 * Math.PI * r, n = Math.max(1, Math.round(kl / (f * .5 * (pj + 3)))), id = 'lk' + Math.random().toString(36).slice(2, 8); return `<g class="lk" style="--n:${k}"><path id="${id}" fill="none" d="M0 ${-r}A${r} ${r} 0 1 1 -0.1 ${-r}"/><text font-size="${f}"><textPath href="#${id}" textLength="${Math.round(kl - 4)}" lengthAdjust="${pj * n * f * .42 > kl ? 'spacingAndGlyphs' : 'spacing'}">${Array(n).fill(fr).join(' \u2726 ')} \u2726 </textPath></text></g>`; }).join('')}</svg>`;
  if (m === 'gema') blk = [0, 1, 2, 3].map(k => `<div class="gm" style="--n:${k}">${isi}</div>`).join('');
  if (m === 'lompat') blk = '<b></b><b></b>';
  if (m === 'balon') blk = Array.from({ length: 14 }, (_, k) => `<b style="--n:${k};left:${(k * 37 + 5) % 100}%;width:${3 + k * 5 % 7}cqh"></b>`).join('');
  if (m === 'balok') blk = '<u></u>'; if (m === 'meriah') blk = '<s></s>'; if (m === 'ayun') blk = '<b></b><b></b><b></b>';
  d.classList.add('lb', 'lb-' + m); if (tiga) d.classList.add('l3'); d.style.cssText += ';' + gayaPalet(g.palet) + `;--jd:${Math.round(Math.min(70, 800 / kata.length))}ms`;
  d.innerHTML = `<div class="bk" aria-hidden="true">${blk}</div>` + (m === 'blok' ? `<div class="bl" data-kata="${esc(JSON.stringify(kata))}" data-ptg="${baris.map(b => b.split(/\s+/).filter(Boolean).length).join()}"></div>` : `<div class="fit" data-maks="${{ pita: .2, lompat: .24, keliling: .19, balok: .25, balon: .22, ayun: .22, lipat: .21, kubus: .17, meriah: .23 }[m] || .21}" data-min=".035">${isi}</div>`);
}
// Blok: kata dibagi ke beberapa baris, tiap baris dilebarkan sampai memenuhi layar
const ukurH = (() => { let c; return (t, f) => { c = c || document.createElement('canvas').getContext('2d'); c.font = f; return c.measureText(t).width; }; })();
function pasGerak(pg, d) {
  const gm = d.querySelectorAll('.gm'); if (gm.length) { const f = d.querySelector('.fit').style.fontSize; gm.forEach(x => x.style.fontSize = f); }
  const el = d.querySelector('.bl'); if (!el) return; const kata = JSON.parse(el.dataset.kata).map(w => w.toUpperCase()), W = pg.clientWidth * .92, H = pg.clientHeight * (pg.classList.contains('adn') ? .8 : .9); if (!W || !kata.length) return;
  let jm = 0; const ptg = new Set((el.dataset.ptg || '').split(',').map(n => jm += +n)), F = '100px "BS Anton"', lb = b => ukurH(b.join(' '), F), sela = .045, T = .87; let pilih = null;   // T = tinggi huruf besar Anton dibanding ukuran hurufnya
  for (let n = 1; n <= Math.min(6, kata.length); n++) {
    const N = kata.length, pj = kata.map(w => w.length + 1), tot = pj.reduce((a, b) => a + b, 0), memo = {};   // bagi kata serata mungkin
    const bagi = (i, k) => { const key = i + '|' + k; if (memo[key]) return memo[key]; if (k === 1) { const s = pj.slice(i).reduce((a, b) => a + b, 0); return memo[key] = { c: (s - tot / n) ** 2, b: [kata.slice(i)] }; } let best = null, s = 0; for (let j = i + 1; j <= N - k + 1; j++) { s += pj[j - 1]; let lw = 0; for (let q = i + 1; q < j; q++) if (ptg.has(q)) lw = 1; const r = bagi(j, k - 1), c = r.c + (s - tot / n) ** 2 + lw * 60; if (!best || c < best.c) best = { c, b: [kata.slice(i, j)].concat(r.b) }; } return memo[key] = best; };
    const b = bagi(0, n).b, f = b.map(x => Math.min(W / lb(x) * 100, H * .62)), tg = f.reduce((a, x) => a + x * T, 0) + H * sela * (n - 1), s = Math.min(1, H / tg), luas = b.reduce((a, x, i) => a + lb(x) * f[i] / 100 * s * f[i] * s * T, 0);
    if (!pilih || luas > pilih.luas) pilih = { luas, b, f: f.map(x => x * s) };
  }
  let i = 0; const ak = pilih.f.indexOf(Math.max(...pilih.f)); el.innerHTML = pilih.b.map((x, k) => `<div class="bs${k === ak && pilih.b.length > 1 ? ' utm' : ''}" style="--k:${k};--s:${k % 2 ? 1 : -1};font-size:${pilih.f[k].toFixed(1)}px"><span>${x.map(w => w.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))).join(' ')}</span></div>`).join(''); el.style.gap = pg.clientHeight * .9 * sela + 'px';
}
/* Hitung mundur di layar jemaat. Dihitung dari jam selesainya, jadi semua jendela selalu sama */
const MUNDUR = [['angka', 'Angka besar'], ['logo', 'Logo gereja'], ['elegan', 'Elegan']];
const isiMundur = (sl, esc) => `<div class="md md-${MUNDUR.some(x => x[0] === sl.gaya) ? sl.gaya : 'angka'}" data-akhir="${+sl.akhir}" data-lama="${+sl.lama}" data-tutup="${esc(sl.tutup)}" style="${gayaPalet(sl.palet)}">${sl.gaya === 'logo' ? '<img class="lg" src="logo-gpia.png" alt="">' : ''}<div class="mj">${esc(sl.judul)}</div><div class="ma"></div><div class="mg"><i></i></div>${sl.sub ? `<div class="ms2">${esc(sl.sub)}</div>` : ''}</div>`;
function detikMundur() {
  document.querySelectorAll('.md').forEach(e => {
    const s = Math.ceil((+e.dataset.akhir - Date.now()) / 1000), a = e.querySelector('.ma'), t = s <= 0 ? e.dataset.tutup : s <= 10 ? String(s) : s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') : String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    e.querySelector('.mg i').style.transform = `scaleX(${Math.min(1, Math.max(0, s / (+e.dataset.lama || 1)))})`; if (a.dataset.t === t) return; a.dataset.t = t; e.classList.toggle('hampir', s <= 10 && s > 0); e.classList.toggle('usai', s <= 0);
    if (s <= 0) a.textContent = t; else a.innerHTML = [...t].map(c => `<span${c === ':' ? ' class="tt2"' : ''}>${c}</span>`).join('');
  });
}
setInterval(detikMundur, 200);
