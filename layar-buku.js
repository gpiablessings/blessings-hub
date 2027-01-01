/* Transisi Halaman buku: Alkitab terbuka, lalu halamannya dibalik.
   Hanya bekerja di slide bergambar buku tua. Slide lain memakai transisi Halus. */
const BUKU = (() => {
  const K = .0455, A = .052, B = .959, P = .053, PA = .06, PB = .951, HW = .5 - P;   // tepi sampul dan tepi kertas, dari lebar dan tinggi slide
  let stop = null;
  const kecil = g => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(g, 0, 0, 64, 36); return x.getImageData(0, 0, 64, 36).data; };
  const rata = (d, a, b, c, e) => { const r = [0, 0, 0]; let n = 0; for (let y = b; y < e; y++) for (let x = a; x < c; x++) { const i = (y * 64 + x) * 4; r[0] += d[i]; r[1] += d[i + 1]; r[2] += d[i + 2]; n++; } return r.map(v => v / n); };
  // Slide buku: dua halaman krem di kiri dan kanan, meja cokelat gelap di tepinya, lipatan gelap di tengah
  const bukuKah = d => { const krem = c => c[0] > 125 && c[0] < 225 && c[0] - c[2] > 40 && c[1] < c[0] && c[1] > c[2], meja = c => c[0] < 95 && c[0] > c[2]; return krem(rata(d, 5, 27, 29, 32)) && krem(rata(d, 35, 27, 59, 32)) && meja(rata(d, 0, 8, 2, 28)) && meja(rata(d, 62, 8, 64, 28)) && rata(d, 31, 8, 33, 28)[0] < rata(d, 26, 27, 29, 32)[0] - 15; };
  const beda = (p, q, a, c) => { let n = 0; for (let y = 3; y < 33; y++) for (let x = a; x < c; x++) { const i = (y * 64 + x) * 4; if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 36) n++; } return n / (30 * (c - a)); };
  const siap = async g => { if (!g) return false; if (!(g.complete && g.naturalWidth)) await Promise.race([g.decode().catch(() => {}), new Promise(k => setTimeout(k, 900))]); return !!g.naturalWidth && Math.abs(g.naturalWidth / g.naturalHeight - 16 / 9) < .02; };
  // 'balik' = ayat ke ayat, 'buka' = slide lain ke ayat, '' = pakai Halus
  async function pilih(a, b) {
    if (!await siap(b)) return ''; const q = kecil(b); if (!bukuKah(q)) return ''; if (!await siap(a)) return 'buka'; const p = kecil(a); if (!bukuKah(p)) return 'buka';
    return beda(p, q, 4, 30) > .06 && beda(p, q, 34, 60) > .06 ? 'balik' : '';   // cuma tambah satu ayat di halaman yang sama: tidak dibalik
  }
  const halus = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  // Satu lembar yang melengkung, digambar dari potongan tegak. th 0 = rebah di kanan, PI = rebah di kiri
  function lembar(x, W, H, cx, th, lengkung, muka, balik, kaku) {
    const n = kaku ? 40 : 88, hw = HW * W, ds = hw / n, D = W * 1.9, ty = H * .5, a = PA * H, b = PB * H, pt = []; let px = 0, pz = 0;
    for (let i = 0; i <= n; i++) { const f = th - lengkung * (i / n - .35); const s = D / (D - pz); pt.push([cx + px * s, pz, s, f]); px += Math.cos(f) * ds; pz += Math.max(-pz, Math.sin(f) * ds); }
    const ur = []; for (let i = 0; i < n; i++) ur.push(i); ur.sort((i, j) => pt[i][1] - pt[j][1]);
    for (const i of ur) {
      const p = pt[i], q = pt[i + 1], depan = q[0] >= p[0], l = Math.min(p[0], q[0]), w = Math.abs(q[0] - p[0]); if (w < .02) continue; const s = (p[2] + q[2]) / 2, y = ty + (a - ty) * s, h = (b - a) * s, u = i / n * HW, du = HW / n;
      (depan ? muka : balik)(u, du, l - .35, y, w + .7, h); const c = Math.cos(p[3]), gl = depan ? .42 * (1 - c) : .34 * (1 + c); if (gl > .01) { x.fillStyle = `rgba(28,12,2,${Math.min(.6, gl)})`; x.fillRect(l - .35, y, w + .7, h); }
      const kil = Math.max(0, Math.sin(p[3])) * (depan ? 0 : .1); if (kil > .02) { x.fillStyle = `rgba(255,238,200,${kil})`; x.fillRect(l - .35, y, w + .7, h); }
    }
    return pt[n];
  }
  const iris = (x, g, W, H, dari) => (u, du, l, y, w, h) => { const G = g.naturalWidth, T = g.naturalHeight, s0 = dari > 0 ? .5 + u : .5 - u - du; x.drawImage(g, s0 * G, PA * T, du * G, (PB - PA) * T, l, y, w, h); };
  function bayang(x, H, x0, x1, k) { if (k < .01 || Math.abs(x1 - x0) < 2) return; const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(20,8,0,${k})`); g.addColorStop(1, 'rgba(20,8,0,0)'); x.fillStyle = g; x.fillRect(Math.min(x0, x1), PA * H, Math.abs(x1 - x0), (PB - PA) * H); }
  function gambarBalik(x, W, H, a, b, t, arah) {
    const maju = arah >= 0, e = halus(t), th = maju ? Math.PI * e : Math.PI * (1 - e), kiri = maju ? a : b, kanan = maju ? b : a, c = W / 2, p = (PB - PA) * H, naik = Math.sin(Math.PI * e);
    x.drawImage(b, 0, 0, W, H); const sb = (g, k) => x.drawImage(g, (k ? .5 : P) * g.naturalWidth, PA * g.naturalHeight, HW * g.naturalWidth, (PB - PA) * g.naturalHeight, k ? c : P * W, PA * H, HW * W, p); sb(kiri, 0); sb(kanan, 1);
    const uj = c + Math.cos(th) * HW * W; if (uj > c) bayang(x, H, Math.max(c, uj - 8), Math.min(c + HW * W, uj + W * .13 * naik + 8), .42 * naik); else bayang(x, H, Math.min(c, uj + 8), Math.max(P * W, uj - W * .13 * naik - 8), .42 * naik); bayang(x, H, c, c + (uj > c ? 1 : -1) * HW * W * .8, .2 * naik);
    lembar(x, W, H, c, th, (maju ? 1 : -1) * 1.15 * naik, iris(x, maju ? a : b, W, H, 1), iris(x, maju ? b : a, W, H, -1));
  }
  // Sampul kulit marun, dibuat sekali lalu dipakai ulang
  let kulit = null;
  function sampul() {
    if (kulit) return kulit; const c = document.createElement('canvas'), w = c.width = 700, h = c.height = 800, x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#5a1a1c'); g.addColorStop(.5, '#431013'); g.addColorStop(1, '#2b090b'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    let r = 7; const ac = () => (r = r * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 9000; i++) { x.fillStyle = ac() > .5 ? 'rgba(255,200,170,.035)' : 'rgba(0,0,0,.09)'; x.fillRect(ac() * w, ac() * h, 1 + ac() * 3, 1 + ac() * 2); }
    const s = x.createLinearGradient(0, 0, 70, 0); s.addColorStop(0, 'rgba(0,0,0,.55)'); s.addColorStop(.55, 'rgba(0,0,0,.12)'); s.addColorStop(.7, 'rgba(255,210,170,.14)'); s.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = s; x.fillRect(0, 0, 70, h);
    x.strokeStyle = '#c39a4e'; x.lineWidth = 5; x.strokeRect(82, 44, w - 126, h - 88); x.lineWidth = 1.6; x.strokeRect(95, 57, w - 152, h - 114); const e = x.createLinearGradient(250, 200, 500, 560); e.addColorStop(0, '#ecd08a'); e.addColorStop(.5, '#b98d3f'); e.addColorStop(1, '#e0bf73'); x.fillStyle = e; const m = 382; x.fillRect(m - 13, 236, 26, 300); x.fillRect(m - 88, 322, 176, 26);
    return kulit = c;
  }
  function gambarBuka(x, W, H, a, b, t) {
    const o = halus(Math.min(1, Math.max(0, (t - .2) / .68))), m = Math.min(1, t / .2), geser = (1 - o) * -HW * W / 2, c = W / 2 + geser, G = b.naturalWidth, T = b.naturalHeight, th = Math.PI * o, naik = Math.sin(th);
        x.drawImage(b, 0, 0, G * .03, T, 0, 0, W, H); const v = x.createRadialGradient(W / 2, H / 2, H * .2, W / 2, H / 2, W * .62); v.addColorStop(0, 'rgba(120,76,38,.35)'); v.addColorStop(1, 'rgba(10,4,0,.45)'); x.fillStyle = v; x.fillRect(0, 0, W, H);   // meja
    x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = W * .022; x.shadowOffsetY = H * .012; x.fillStyle = '#35100f'; x.fillRect(c - W * .004, A * H, (.5 - K) * W + W * .004, (B - A) * H); x.restore();
    x.drawImage(b, .5 * G, A * T, (.5 - K) * G, (B - A) * T, c, A * H, (.5 - K) * W, (B - A) * H);
    const uj = c + Math.cos(th) * HW * W; if (uj > c) bayang(x, H, Math.max(c, uj - 8), Math.min(c + HW * W, uj + W * .16 * naik + 8), .5 * naik);
    const k = sampul(), mk = (u, du, l, y, w, h) => x.drawImage(k, u / HW * k.width, 0, Math.max(1, du / HW * k.width), k.height, l, y - H * .008, w, h + H * .016), bl = iris(x, b, W, H, -1);
    if (th > Math.PI / 2) { const w0 = Math.max(0, c - uj) * (.5 - K) / HW; x.fillStyle = '#35100f'; x.globalAlpha = Math.min(1, (th - Math.PI / 2) * 1.4); x.fillRect(c - w0, A * H, w0, (B - A) * H); x.globalAlpha = 1; }
    lembar(x, W, H, c, th, .12 * naik, mk, bl, true); const z = Math.min(1, Math.max(0, (t - .86) / .14)); if (z) { x.globalAlpha = z; x.drawImage(b, 0, 0, W, H); }
    if (m < 1) { x.globalAlpha = 1 - m; if (a) x.drawImage(a, 0, 0, W, H); else { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); } } x.globalAlpha = 1;   // slide lama memudar di atas buku yang sudah utuh
  }
  function jalankan(pg, jenis, a, b, arah) {
    if (stop) stop(); const W = Math.min(1600, Math.round(pg.clientWidth * Math.min(2, devicePixelRatio || 1))), H = Math.round(W * 9 / 16), c = document.createElement('canvas'); if (Math.abs(pg.clientWidth / pg.clientHeight - 16 / 9) > .03) return false;
    c.width = W; c.height = H; c.className = 'bkk'; const x = c.getContext('2d'); x.imageSmoothingQuality = 'medium'; const lama = jenis === 'buka' ? 1900 : 1150, ga = a && a.naturalWidth ? a : null; let t0 = 0, id = 0;
    const lukis = t => jenis === 'buka' ? gambarBuka(x, W, H, ga, b, t) : gambarBalik(x, W, H, a, b, t, arah); lukis(0); pg.append(c);
    const habis = () => { cancelAnimationFrame(id); c.remove(); if (stop === habis) stop = null; }; stop = habis;
    const l = w => { t0 = t0 || w; const t = Math.min(1, (w - t0) / lama); if (t >= 1 || !c.isConnected) return habis(); try { lukis(t); } catch (e) { return habis(); } id = requestAnimationFrame(l); }; id = requestAnimationFrame(l); setTimeout(() => stop === habis && habis(), lama + 1500); return true;
  }
  return { pilih, jalankan, berhenti: () => stop && stop(), lukis: { balik: gambarBalik, buka: gambarBuka } };
})();
