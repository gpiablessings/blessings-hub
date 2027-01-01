/* Ayat emas: kartu bergambar berisi satu ayat, untuk disimpan dan dibagikan. Semua digambar di HP, tidak ada yang dikirim ke mana pun. */
self.EMAS = (() => {
  'use strict';
  let H = 1920;   // tinggi lembar: 1920 untuk gambar, mengikuti layar HP saat dibaca
  const W = 1080, JUDUL = 'Walk in His Word', GAYA = [['malam', 'Malam', '#101a44'], ['safir', 'Safir', '#1c4fae'], ['fajar', 'Fajar', 'linear-gradient(#173273 30%,#5f8fd0 62%,#f0cf94 74%,#1b3c7c 76%)']];
  const SERIF = '"Cormorant Garamond",Georgia,serif', SANS = 'Figtree,system-ui,sans-serif';
  const acak = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const kanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const gbr = {}; const gambar = u => gbr[u] = gbr[u] || new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
  // Lembaran emas: kilau miring yang tidak rata, ditambah serat halus
  const simpan = {};
  function emas(nada) {
    if (simpan[nada]) return simpan[nada];
    const P = { terang: ['#cf9f45', '#f3d98f', '#fff4c9', '#e6bd62', '#c8953a', '#f7e2a0', '#fffbe6', '#dcb055'], tua: ['#7c5212', '#a9771f', '#c99a3e', '#8d6118', '#6f480e', '#b18128', '#d0a449', '#835815'], penuh: ['#c08a2c', '#e2b552', '#f7e09a', '#d9a842', '#b9832a', '#eac666', '#fbeab2', '#cf9c3a'] }[nada];
    const H = 1920, c = kanvas(W, H), x = c.getContext('2d'), r = acak(nada.length * 977 + 3), l = x.createLinearGradient(0, 0, W * .9, H);
    for (let i = 0; i <= 15; i++) l.addColorStop(Math.min(1, Math.max(0, i / 15 + (r() - .5) * .03)), P[i % 8]); x.fillStyle = l; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { const a = r() * W, b = r() * H, q = 180 + r() * 420, g = x.createRadialGradient(a, b, 0, a, b, q); g.addColorStop(0, r() > .5 ? 'rgba(255,250,220,.2)' : 'rgba(110,66,8,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(a - q, b - q, q * 2, q * 2); }
    for (let i = 0; i < 5200; i++) { x.fillStyle = r() > .5 ? 'rgba(255,252,230,.10)' : 'rgba(96,56,6,.07)'; x.fillRect(r() * W, r() * H, 1 + r() * 2, 4 + r() * 46); }
    return simpan[nada] = c;
  }
  // Gambar apa saja, lalu isi dengan lembaran emas
  function foil(x, nada, lukis) { const c = kanvas(W, H), y = c.getContext('2d'); y.fillStyle = y.strokeStyle = '#000'; lukis(y); y.globalCompositeOperation = 'source-in'; y.drawImage(emas(nada), 0, 0, W, H); x.drawImage(c, 0, 0); }
  function bintang(y, a, b, r) { y.beginPath(); for (let i = 0; i < 16; i++) { const s = i * Math.PI / 8, q = i % 2 ? r * .085 : i % 8 === 0 ? r : i % 4 === 0 ? r * .74 : r * .34; y.lineTo(a + Math.sin(s) * q, b - Math.cos(s) * q); } y.closePath(); y.fill(); }
  function bingkai(y) {   // garis ganda dengan sudut melengkung ke dalam
    const g = (m, k, w) => { y.lineWidth = w; y.beginPath(); y.moveTo(m + k, m); y.lineTo(W - m - k, m); y.arc(W - m, m, k, Math.PI, Math.PI / 2, true); y.lineTo(W - m, H - m - k); y.arc(W - m, H - m, k, -Math.PI / 2, Math.PI, true); y.lineTo(m + k, H - m); y.arc(m, H - m, k, 0, -Math.PI / 2, true); y.lineTo(m, m + k); y.arc(m, m, k, Math.PI / 2, 0, true); y.closePath(); y.stroke(); };
    g(52, 58, 5); g(70, 58, 1.8); for (const a of [66, W - 66]) for (const b of [66, H - 66]) bintang(y, a, b, 24);
  }
  function baris(x, t, lebar) { const o = []; let b = ''; for (const k of t.split(' ')) { if (b && x.measureText(b + ' ' + k).width > lebar) { o.push(b); b = k; } else b = b ? b + ' ' + k : k; } o.push(b); return o; }
  // Baris dibuat seimbang: lebar dipersempit selama jumlah barisnya tetap
  function susun(x, t, maks) { let f = 112, l; for (; f > 46; f -= 2) { x.font = `700 ${f}px ${SERIF}`; l = baris(x, t, 800); if (l.length * f * 1.14 <= maks && l.every(b => x.measureText(b).width <= 800)) break; } const n = l.length; for (let w = 790; w > 300; w -= 10) { const c = baris(x, t, w); if (c.length > n || c.some(b => x.measureText(b).width > w)) break; l = c; } return { f, l }; }
  // bagian: kosong = semuanya (gambar diam), atau satu lapis saja untuk latar yang bergerak
  const GUNUNG = [[1645, 90, '#3f6cae', '#5f8ac4'], [1672, 80, '#1f4789', '#2c5a9f'], [1735, 80, '#122e66', '#193a78'], [1810, 60, '#081a44', '#0e2455']];
  function sinar(x, a0, b0) { const r = acak(41); x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 13; i++) { const a = Math.PI * (.06 + .88 * (i + (r() - .5) * .5) / 12), q = .02 + r() * .04, l = x.createRadialGradient(a0, b0, 120, a0, b0, 1650); l.addColorStop(0, 'rgba(150,190,255,.022)'); l.addColorStop(.5, 'rgba(150,190,255,.013)'); l.addColorStop(1, 'rgba(150,190,255,0)'); x.fillStyle = l; for (let m = 1; m <= 7; m++) { const e = q * m / 4; x.beginPath(); x.moveTo(a0, b0); x.lineTo(a0 + Math.cos(a - e) * 2100, b0 + Math.sin(a - e) * 2100); x.lineTo(a0 + Math.cos(a + e) * 2100, b0 + Math.sin(a + e) * 2100); x.fill(); } } x.restore(); }
  function gunung(x, n) { const r = acak(41); GUNUNG.forEach(([y, a, c1, c2], k) => { let p = [[0, y + (r() - .5) * a], [W, y + (r() - .5) * a]], q = a * 1.5; for (let k = 0; k < 8; k++) { const o = []; for (let i = 0; i < p.length - 1; i++) o.push(p[i], [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2 + (r() - .5) * q]); o.push(p[p.length - 1]); p = o; q *= .48; } if (n != null && n !== k) return; x.save(); x.translate(0, H - 1920); const l = x.createLinearGradient(0, y - a, 0, y + 190); l.addColorStop(0, c1); l.addColorStop(1, k < 3 ? c2 : c1); x.fillStyle = l; x.beginPath(); x.moveTo(0, 1920); p.forEach(v => x.lineTo(v[0], v[1])); x.lineTo(W, 1920); x.fill(); x.restore(); }); }
  function alas(x, gaya, bg, dasar) {
    let l;
    if (gaya === 'malam') { x.fillStyle = '#0a0e24'; x.fillRect(0, 0, W, H); if (bg) { const k = Math.max(W / bg.width, H / bg.height); x.drawImage(bg, (W - bg.width * k) / 2, 0, bg.width * k, bg.height * k); } l = x.createLinearGradient(0, 0, 0, H); l.addColorStop(0, 'rgba(8,12,34,.55)'); l.addColorStop(.3, 'rgba(8,12,34,.66)'); l.addColorStop(.72, 'rgba(8,12,34,.6)'); l.addColorStop(1, 'rgba(8,12,34,.7)'); x.fillStyle = l; x.fillRect(0, 0, W, H); }
    if (gaya === 'safir') { l = x.createRadialGradient(W / 2, 620, 60, W / 2, 860, 1300); l.addColorStop(0, '#2a63c9'); l.addColorStop(.45, '#153f96'); l.addColorStop(1, '#07194a'); x.fillStyle = l; x.fillRect(0, 0, W, H); if (!dasar) sinar(x, W / 2, 200); }
    if (gaya === 'fajar') { x.save(); x.fillStyle = '#08153d'; x.fillRect(0, 0, W, H); x.translate(0, H - 1920); l = x.createLinearGradient(0, 0, 0, 1700); [[0, '#08153d'], [.45, '#12307a'], [.8, '#2453a3'], [.905, '#3a69b0'], [.945, '#7f9cc6'], [.975, '#e3c596'], [1, '#ffe9bd']].forEach(([a, b]) => l.addColorStop(a, b)); x.fillStyle = l; x.fillRect(0, 0, W, 1920); if (!dasar) { l = x.createRadialGradient(W / 2, 1690, 0, W / 2, 1690, 250); l.addColorStop(0, 'rgba(255,240,200,.6)'); l.addColorStop(1, 'rgba(255,225,160,0)'); x.fillStyle = l; x.fillRect(0, 1200, W, 720); } x.restore(); if (!dasar) gunung(x); }
  }
  const serbuk = (y, a0, b0, r, n) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, q = 60 + Math.pow(r(), 1.5) * 640, s = .8 + Math.pow(r(), 4) * 5; y.globalAlpha = .25 + r() * .75; y.beginPath(); y.arc(a0 + Math.cos(a) * q, b0 + Math.sin(a) * q * .6, s, 0, 7); y.fill(); } y.globalAlpha = 1; };
  const siapkan = () => Promise.all([gambar('logo-gpia.png'), gambar('langit-tegak.jpg'), document.fonts ? Promise.all(['700 60px ' + SERIF, '600 60px ' + SERIF, 'italic 500 50px ' + SERIF, '600 30px ' + SANS].map(f => document.fonts.load(f, 'Aa').catch(() => 0))) : 0]);
  // Latar: langit, cahaya di belakang logo, serbuk, dan bingkai
  function latar(x, gaya, bg, o) {
    alas(x, gaya, bg); const g = x.createRadialGradient(W / 2, 205 + o, 0, W / 2, 205 + o, 320); g.addColorStop(0, 'rgba(160,195,255,.3)'); g.addColorStop(1, 'rgba(160,195,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 600 + o);
    foil(x, 'terang', y => { serbuk(y, W / 2, 520 + o, acak(77), 150); bingkai(y); });
  }
  // Isi kartu. Mengembalikan batas tiap bagian supaya bisa dimunculkan satu per satu
  function isi(x, d, logo, o) {
    const atas = 665 + o, bawah = H - 285, { f, l } = susun(x, d.t, Math.min(820, bawah - atas - 150)), tl = f * 1.14, ty = (atas + bawah - l.length * tl - 120) / 2, akhir = ty + l.length * tl; x.textAlign = 'center';
    if (logo) { const h = 170; x.drawImage(logo, (W - logo.width / logo.height * h) / 2, 120 + o, logo.width / logo.height * h, h); }
    x.fillStyle = '#f3f6ff'; x.font = `600 31px ${SANS}`; x.fillText('GPIA Blessings Yogyakarta', W / 2, 344 + o);
    x.save(); x.shadowColor = 'rgba(3,8,30,.6)'; x.shadowBlur = 18;
    foil(x, 'terang', y => { y.textAlign = 'center'; y.font = `700 112px ${SERIF}`; y.fillText(JUDUL, W / 2, 494 + o, 860);
      y.font = `700 88px ${SERIF}`; const t = String(d.th), w = y.measureText(t).width / 2 + 44, k = 590 + o; y.fillText(t, W / 2, k + 29); for (const s of [-1, 1]) { y.fillRect(s < 0 ? W / 2 - w - 250 : W / 2 + w, k - 1.5, 250, 3); bintang(y, W / 2 + s * (w + 262), k, 22); }   // garis pemisah judul dan ayat
      y.font = `700 64px ${SERIF}`; y.fillText(d.r, W / 2, akhir + 92); });
    x.fillStyle = '#fffaf0'; x.font = `700 ${f}px ${SERIF}`; l.forEach((b, i) => x.fillText(b, W / 2, ty + tl * (i + .78)));
    x.fillStyle = '#ffeecb'; if (d.n) { x.font = `italic 500 54px ${SERIF}`; x.fillText('for ' + d.n, W / 2, H - 208, 820); }
    x.fillStyle = '#f3f6ff'; x.font = `600 30px ${SANS}`; x.fillText('by Blessings Hub', W / 2, H - 142); x.font = `500 20px ${SANS}`; x.fillText('Alkitab TB © LAI 1974', W / 2, H - 104); x.restore();
    return [['kepala', 0, 390 + o], ['judul', 390 + o, 538 + o], ['pemisah', 538 + o, 645 + o]].concat(l.map((b, i) => ['baris', ty + tl * i + (i ? 0 : -20), ty + tl * (i + 1) + (i < l.length - 1 ? 0 : 12)]), [['rujukan', akhir + 12, akhir + 130], ['kaki', H - 275, H - 80]]).map(([k, a, b]) => [k, Math.round(a), Math.round(b)]);
  }
  const geser = () => Math.max(0, Math.min(110, (H - 1920) * .22));
  async function lukis(c, gaya, d) { const [logo, bg] = await siapkan(); H = 1920; const z = kanvas(W, H), x = z.getContext('2d'); latar(x, gaya, bg, 0); isi(x, d, logo, 0); c.width = W; c.height = H; c.getContext('2d').drawImage(z, 0, 0); return c; }
  /* ---------- latar yang bergerak: satu putaran 10 detik, awal dan akhirnya menyambung ---------- */
  const LAMA = 10, titik = {};
  function noda(w, c) { const k = w + c; if (titik[k]) return titik[k]; const z = kanvas(w, w), x = z.getContext('2d'), l = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); l.addColorStop(0, `rgba(${c},1)`); l.addColorStop(.18, `rgba(${c},.55)`); l.addColorStop(.5, `rgba(${c},.13)`); l.addColorStop(1, `rgba(${c},0)`); x.fillStyle = l; x.fillRect(0, 0, w, w); return titik[k] = z; }
  async function adegan(gaya, tinggi, s) {
    const [, bg] = await siapkan(), T = tinggi, TAU = Math.PI * 2; H = T; const o = geser(), lapis = (f, lb = W, tg = T) => { const c = kanvas(Math.round(lb * s), Math.round(tg * s)), x = c.getContext('2d'); x.scale(s, s); f(x); return c; };
    const dasar = lapis(x => alas(x, gaya, bg, true)), bk = lapis(x => foil(x, 'terang', bingkai)), cahaya = noda(256, '160,195,255'), emasN = noda(64, '255,226,160'), putih = noda(64, '235,242,255');
    const sn = gaya === 'safir' ? lapis(x => { x.scale(.5, .5); sinar(x, 1000, 200); }, 1000, 1150) : null, gn = gaya === 'fajar' ? GUNUNG.map((_, n) => lapis(x => gunung(x, n))) : []; H = 1920;
    const r = acak(77), debu = Array.from({ length: 64 }, () => ({ a: r() * W, b: r(), f: r(), q: 5 + Math.pow(r(), 3) * 17, n: 90 + r() * 190, g: (r() - .5) * 90, p: .35 + r() * .65 })), bt = Array.from({ length: 44 }, () => ({ a: r() * W, b: r() * T * .55, f: r() * TAU, w: 1 + Math.floor(r() * 4), q: 9 + r() * 15 }));
    const spr = (x, c, a, b, q, al) => { if (al <= .01) return; x.globalAlpha = Math.min(1, al); x.drawImage(c, a - q, b - q, q * 2, q * 2); };
    // x sudah berskala 1080 x tinggi; t dalam detik
    return (x, t) => {
      const u = t / LAMA * TAU, n = .5 - .5 * Math.cos(u), cy = 205 + o; x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
      const z = gaya === 'malam' ? 1.01 + .045 * n : 1.01 + .02 * n; x.drawImage(dasar, W / 2 - W / 2 * z, cy - cy * z, W * z, T * z);
      if (sn) { x.globalCompositeOperation = 'lighter'; for (const [k, g] of [[1, .07], [-1, .05]]) { x.save(); x.translate(W / 2, 200); x.rotate(Math.sin(u + k) * g); x.scale(k, 1); x.globalAlpha = .72 + .28 * Math.sin(u * 2 + k * 2); x.drawImage(sn, -1000, -200, 2000, 2300); x.restore(); } x.globalCompositeOperation = 'source-over'; }
      if (gn.length) { const d = T - 1920; x.globalCompositeOperation = 'lighter'; spr(x, noda(256, '255,226,165'), W / 2, 1690 + d - 26 * n, 430 + 90 * n, .5 + .22 * n); x.globalCompositeOperation = 'source-over'; gn.forEach((c, i) => { x.globalAlpha = 1; const w = W * 1.06, q = Math.sin(u + i * .6) * (5 + i * 7); x.drawImage(c, (W - w) / 2 + q, 0, w, T); if (i < 3) for (let m = 0; m < 3; m++) { const a = W * (.18 + .33 * m + i * .09) + Math.sin(u + m * 2 + i) * 80, b = GUNUNG[i][0] + 52 + d; x.globalAlpha = .17 - i * .035 + .04 * Math.sin(u + m); x.drawImage(noda(256, '214,226,250'), a - 330, b - 46, 660, 92); } }); }
      x.globalCompositeOperation = 'lighter'; spr(x, cahaya, W / 2, cy, 330 + 40 * Math.sin(u * 2), .34 + .07 * Math.sin(u * 2));
      if (gaya !== 'safir') for (const q of bt) spr(x, putih, q.a, q.b, q.q, (gaya === 'malam' ? .6 : .34) * (.5 + .5 * Math.sin(u * q.w + q.f)));
      if (gaya === 'malam') for (const [m, a, b, l] of [[.3, 930, 330, 1], [.78, 420, 120, -1]]) { const k = (t / LAMA - m) / .075; if (k > 0 && k < 1) { const X = a - l * 560 * k, Y = b + 250 * k, e = Math.sin(k * Math.PI); const g = x.createLinearGradient(X, Y, X + l * 210, Y - 94); g.addColorStop(0, `rgba(255,246,222,${.9 * e})`); g.addColorStop(1, 'rgba(255,246,222,0)'); x.globalAlpha = 1; x.strokeStyle = g; x.lineWidth = 3.5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + l * 210, Y - 94); x.stroke(); spr(x, emasN, X, Y, 16, e); } }
      for (const d of debu) { const k = (t / LAMA + d.f) % 1; spr(x, emasN, d.a + d.g * Math.sin(k * 3), d.b * T * 1.05 - d.n * k + d.n / 2, d.q, d.p * Math.sin(k * Math.PI) * (.75 + .25 * Math.sin(u * 5 + d.f * 9))); }
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.drawImage(bk, 0, 0, W, T);
    };
  }
  /* ---------- video MP4, dibuat di HP ini juga ---------- */
  const KODEK = [['avc', 'avc1.640028'], ['avc', 'avc1.4d0028'], ['avc', 'avc1.42e028'], ['avc', 'avc1.42e01f']], FPS = 30;
  const muatMux = () => muatMux.p = muatMux.p || new Promise((r, x) => { const k = document.createElement('script'); k.src = 'lib/mp4.js'; k.onload = r; k.onerror = () => { muatMux.p = null; k.remove(); x(new Error('mux')); }; document.head.append(k); });
  async function bisaVideo() { if (!self.VideoEncoder || !self.VideoFrame) return null; const kecil = (navigator.deviceMemory || 8) < 4; for (const w of kecil ? [720] : [1080, 720]) for (const [m, c] of KODEK) { const k = { codec: c, width: w, height: w * 16 / 9, bitrate: w > 800 ? 7e6 : 4e6, framerate: FPS }; if (m === 'avc') k.avc = { format: 'avc' }; try { if ((await VideoEncoder.isConfigSupported(k)).supported) return { m, k }; } catch (e) {} } return null; }
  // Menggambar satu bingkai video: latar bergerak, lalu isinya muncul bagian demi bagian
  async function film(gaya, d) { const [lt, bag] = [await adegan(gaya, 1920, .75), await isiLayar(d, 1920)], em = k => 1 - Math.pow(1 - k, 3); let m = .25; const w = bag.map(c => { const j = c.classList[1], a = m; m += { kepala: .25, judul: .35, pemisah: .5, baris: .26, rujukan: .3 }[j] || 0; return { c, j, a, y: parseFloat(c.style.top) / 100 * 1920 }; }); return (x, t) => { lt(x, t); for (const q of w) { const k = Math.min(1, Math.max(0, (t - q.a) / 1.1)); if (!k) continue; const e = em(k); x.globalAlpha = e; if (q.j === 'pemisah' && k < 1) { x.save(); x.beginPath(); x.rect(W / 2 * (1 - e), q.y, W * e, q.c.height); x.clip(); x.drawImage(q.c, 0, q.y); x.restore(); } else x.drawImage(q.c, 0, q.y + 26 * (1 - e)); } x.globalAlpha = 1; }; }
  async function video(gaya, d, kabar, batal) {
    const b = await bisaVideo(); if (!b) throw new Error('tidak bisa'); await muatMux(); const g = await film(gaya, d), { k } = b, c = kanvas(k.width, k.height), x = c.getContext('2d', { alpha: false }), n = LAMA * FPS, target = new Mp4Muxer.ArrayBufferTarget(), mx = new Mp4Muxer.Muxer({ target, video: { codec: b.m, width: k.width, height: k.height, frameRate: FPS }, fastStart: 'in-memory' }); let salah = null; x.scale(k.width / W, k.width / W);
    const en = new VideoEncoder({ output: (a, m) => mx.addVideoChunk(a, m), error: e => { salah = e; } }); en.configure(k);
    for (let i = 0; i < n; i++) { if (salah || batal()) { try { en.close(); } catch (e) {} throw salah || new Error('batal'); } g(x, i / FPS); const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); en.encode(f, { keyFrame: i % 60 === 0 }); f.close(); kabar(i / n); do { await new Promise(r => setTimeout(r)); } while (en.encodeQueueSize > 5 && !salah); }
    await en.flush(); if (salah) throw salah; en.close(); mx.finalize(); return new Blob([target.buffer], { type: 'video/mp4' });
  }
  async function isiLayar(d, tinggi) { const [logo] = await siapkan(); H = tinggi; const z = kanvas(W, H), b = isi(z.getContext('2d'), d, logo, geser()), T = H; H = 1920; return b.map(([k, a, c]) => { const q = kanvas(W, c - a); q.getContext('2d').drawImage(z, 0, a, W, c - a, 0, 0, W, c - a); q.className = 's ' + k; q.style.top = a / T * 100 + '%'; q.style.height = (c - a) / T * 100 + '%'; return q; }); }
  // Punggung kartu: anyaman emas halus, roset berbintang di tengah, logo di atas
  async function punggung(tinggi, th) {
    const [logo] = await siapkan(); H = tinggi; const z = kanvas(W, H), x = z.getContext('2d'), cy = H * .535, TAU = Math.PI * 2; let l = x.createRadialGradient(W / 2, cy, 60, W / 2, cy, H * .66); l.addColorStop(0, '#2358b8'); l.addColorStop(.42, '#12357f'); l.addColorStop(1, '#06133c'); x.fillStyle = l; x.fillRect(0, 0, W, H);
    // anyaman belah ketupat, memudar di belakang logo, roset, dan judul
    const p = kanvas(W, H), y = p.getContext('2d'); y.fillStyle = y.strokeStyle = '#000'; y.lineWidth = 1.6; const q = 90, t = 135; for (let i = -Math.ceil(H / t); i < W / q + Math.ceil(H / t) + 2; i++) { y.beginPath(); y.moveTo(i * q, 0); y.lineTo(i * q + H / t * q, H); y.moveTo(i * q, 0); y.lineTo(i * q - H / t * q, H); y.stroke(); } for (let j = 0; j * t / 2 < H; j++) for (let i = 0; i <= W / q; i++) bintang(y, i * q + (j % 2 ? q / 2 : 0), j * t / 2, 13);
    y.globalCompositeOperation = 'destination-out'; for (const [b, r1, r2] of [[cy, 470, 640], [H * .115, 190, 400], [H * .885, 190, 420]]) { l = y.createRadialGradient(W / 2, b, r1, W / 2, b, r2); l.addColorStop(0, '#000'); l.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = l; y.fillRect(0, 0, W, H); } y.fillStyle = '#000'; y.fillRect(0, 0, W, 78); y.fillRect(0, H - 78, W, 78); y.fillRect(0, 0, 78, H); y.fillRect(W - 78, 0, 78, H);
    y.globalCompositeOperation = 'source-in'; y.drawImage(emas('terang'), 0, 0, W, H); x.globalAlpha = .34; x.drawImage(p, 0, 0); x.globalAlpha = 1;
    l = x.createRadialGradient(W / 2, cy, 0, W / 2, cy, 400); l.addColorStop(0, 'rgba(255,232,175,.5)'); l.addColorStop(.35, 'rgba(255,222,150,.16)'); l.addColorStop(1, 'rgba(255,222,150,0)'); x.fillStyle = l; x.fillRect(0, 0, W, H);
    foil(x, 'terang', y => { bingkai(y); y.save(); y.translate(W / 2, cy); y.scale(.91, .91); y.translate(-W / 2, -cy);
      for (const [r, w] of [[448, 5], [434, 1.6], [318, 1.8]]) { y.lineWidth = w; y.beginPath(); y.arc(W / 2, cy, r, 0, TAU); y.stroke(); }
      y.lineWidth = 2; for (let k = 0; k < 4; k++) { y.beginPath(); for (let i = 0; i <= 720; i++) { const s = i / 720 * TAU, r = 376 + 50 * Math.cos(12 * s + k * Math.PI / 2); y.lineTo(W / 2 + Math.cos(s) * r, cy + Math.sin(s) * r); } y.stroke(); }
      for (let i = 0; i < 24; i++) { const s = (i + .5) / 24 * TAU; y.beginPath(); y.arc(W / 2 + Math.cos(s) * 468, cy + Math.sin(s) * 468, i % 2 ? 4 : 7, 0, TAU); y.fill(); }
      for (let i = 0; i < 64; i++) { const s = i / 64 * TAU, r = i % 4 ? i % 2 ? 268 : 244 : 205; y.lineWidth = i % 4 ? 1.6 : 2.6; y.beginPath(); y.moveTo(W / 2 + Math.cos(s) * r, cy + Math.sin(s) * r); y.lineTo(W / 2 + Math.cos(s) * 304, cy + Math.sin(s) * 304); y.stroke(); }
      bintang(y, W / 2, cy, 262); y.restore(); y.textAlign = 'center'; y.font = `700 84px ${SERIF}`; y.fillText(JUDUL, W / 2, H * .885 - 14, 800); y.font = `700 68px ${SERIF}`; const n = y.measureText(String(th)).width / 2 + 34, k = H * .885 + 56; y.fillText(String(th), W / 2, k + 22); for (const m of [-1, 1]) { y.fillRect(m < 0 ? W / 2 - n - 170 : W / 2 + n, k - 1.5, 170, 3); bintang(y, W / 2 + m * (n + 180), k, 17); } });
    if (logo) { const h = 212, w = logo.width / logo.height * h; x.drawImage(logo, (W - w) / 2, H * .115 - 118, w, h); } x.textAlign = 'center'; x.fillStyle = '#f3f6ff'; x.font = `600 34px ${SANS}`; x.fillText('GPIA Blessings Yogyakarta', W / 2, H * .115 + 148); H = 1920; return z;
  }
  const berkas = c => new Promise((r, x) => c.toBlob(b => b ? r(b) : x(new Error('kosong')), 'image/jpeg', .92));
  return { GAYA, LAMA, KODEK, lukis, adegan, film, isiLayar, punggung, berkas, bisaVideo, video };
})();
