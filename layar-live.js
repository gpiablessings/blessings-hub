/* Blessings Screen: layar live streaming. Kamera, lirik, nama, dan logo digabung di satu kanvas, lalu direkam atau disiarkan */
'use strict';
const LIVE = (() => {
  const W = 1280, H = 720, APPS = (self.BSApp && self.BSApp.siar) || null, cv = document.createElement('canvas'), x = cv.getContext('2d', { alpha: false }); cv.width = W; cv.height = H; cv.className = 'lvc';
  const st = { on: false, sumber: 'logo', tata: 'otomatis', nama: '', jabatan: '', logo: true, mic: '', kuat: 1, tunda: 0 }, V = document.createElement('video'); V.muted = true; V.playsInline = true;
  let arus = null, teks = { b: [], t: 0 }, lama = { b: [], t: 0 }, aksen = '#f2d28a', slide = null, slideLama = null, slideT = 0, jenis = '', namaT = 0, namaOn = false, kabarF = () => {}, dgn = null, ket = '', jalan = false, terakhir = 0;
  const lg = new Image(); lg.src = 'logo-gpia.png';
  const lembut = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, kotakR = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
  const penuhi = (g, a, b, w, h) => { const gw = g.videoWidth || g.width, gh = g.videoHeight || g.height; if (!gw) return; const s = Math.max(w / gw, h / gh), sw = w / s, sh = h / s; x.drawImage(g, (gw - sw) / 2, (gh - sh) / 2, sw, sh, a, b, w, h); };
  const muat = (g, a, b, w, h) => { const gw = g.width, gh = g.height, s = Math.min(w / gw, h / gh); x.drawImage(g, a + (w - gw * s) / 2, b + (h - gh * s) / 2, gw * s, gh * s); };
  function dasar(a, b, w, h) { const g = x.createRadialGradient(a + w / 2, b + h * .4, 20, a + w / 2, b + h / 2, w * .7); g.addColorStop(0, '#1d3474'); g.addColorStop(1, '#091231'); x.fillStyle = g; x.fillRect(a, b, w, h); }
  const adaGambar = () => arus && V.readyState >= 2 && V.videoWidth;
  function kamera(a, b, w, h) {
    x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); if (adaGambar()) { if (st.sumber === 'jendela') { x.fillStyle = '#05080f'; x.fillRect(a, b, w, h); const s = Math.min(w / V.videoWidth, h / V.videoHeight); x.drawImage(V, a + (w - V.videoWidth * s) / 2, b + (h - V.videoHeight * s) / 2, V.videoWidth * s, V.videoHeight * s); } else penuhi(V, a, b, w, h); }
    else { dasar(a, b, w, h); if (lg.naturalWidth) { const t = h * (teks.b.length ? .34 : .46), l = t * lg.naturalWidth / lg.naturalHeight; x.drawImage(lg, a + (w - l) / 2, b + h * (teks.b.length ? .12 : .2), l, t); } }
    x.restore();
  }
  function bungkus(b, maks) { const o = []; b.forEach(t => { let k = ''; t.split(/\s+/).forEach(w => { const c = k ? k + ' ' + w : w; if (k && x.measureText(c).width > maks) { o.push(k); k = w; } else k = c; }); if (k) o.push(k); }); return o; }
  function lirik(d, alfa, geser) {
    if (!d.b.length || alfa <= 0) return 0; let f = 42, l; do { x.font = `800 ${f}px "BS Mont",sans-serif`; l = bungkus(d.b, 1040); f -= 3; } while (l.length > 4 && f > 24); f += 3;
    const lh = f * 1.3, w = Math.max(...l.map(t => x.measureText(t).width)) + 72, h = l.length * lh + 40, a = (W - w) / 2, b = H - 44 - h + geser; x.globalAlpha = alfa; x.fillStyle = 'rgba(8,14,34,.76)'; kotakR(a, b, w, h, 16); x.fill(); x.fillStyle = aksen; kotakR(W / 2 - 60, b + h - 5, 120, 5, 2); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; l.forEach((t, i) => x.fillText(t, W / 2, b + 19 + lh * (i + .5))); x.globalAlpha = 1; return h + 44;
  }
  const tataKini = () => st.tata === 'otomatis' ? (['foto', 'teks', 'ayat', 'khotbah', 'beri', 'musisi'].includes(jenis) && slide ? 'samping' : 'bawah') : st.tata;
  function gambar(t) {
    const m = tataKini(), s = lembut((t - teks.t) / 380), ls = lembut((t - slideT) / 420); let bwh = 0;
    const lukisSlide = (a, b, w, h) => { if (slideLama && ls < 1) muat(slideLama, a, b, w, h); if (slide) { x.globalAlpha = ls; muat(slide, a, b, w, h); x.globalAlpha = 1; } };
    if (m === 'slide') { if (slide || (slideLama && ls < 1)) { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); lukisSlide(0, 0, W, H); } else { const b = teks; teks = { b: [], t: 0 }; const k = arus; arus = null; kamera(0, 0, W, H); arus = k; teks = b; } }
    else if (m === 'samping') { dasar(0, 0, W, H); const w = 820, h = w * 9 / 16, y0 = (H - h) / 2; x.save(); kotakR(36, y0, w, h, 14); x.clip(); x.fillStyle = '#000'; x.fillRect(36, y0, w, h); lukisSlide(36, y0, w, h); x.restore(); x.save(); kotakR(884, y0, 360, h, 14); x.clip(); kamera(884, y0, 360, h); x.restore(); }
    else { kamera(0, 0, W, H); if (m === 'bawah') { lirik(lama, 1 - lembut((t - teks.t) / 220), 0); bwh = lirik(teks, s, (1 - s) * 18); } }
    const n = lembut((t - namaT) / 450), na = namaOn ? n : 1 - n; if (na > 0 && st.nama) {
      x.font = '800 36px "BS Mont",sans-serif'; const a = x.measureText(st.nama).width; x.font = '800 21px "BS Mont",sans-serif'; const b = st.jabatan ? x.measureText(st.jabatan).width : 0, w = Math.max(a, b) + 56, h = st.jabatan ? 98 : 68, px = 48 - (1 - na) * 60, py = H - 52 - h - (bwh ? bwh - 24 : 0); x.globalAlpha = na; x.fillStyle = 'rgba(10,20,56,.92)'; kotakR(px, py, w, h, 12); x.fill(); x.fillStyle = aksen; kotakR(px, py, 8, h, 4); x.fill(); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.font = '800 36px "BS Mont",sans-serif'; x.fillText(st.nama, px + 30, py + (st.jabatan ? 37 : 35)); if (st.jabatan) { x.fillStyle = aksen; x.font = '800 21px "BS Mont",sans-serif'; x.fillText(st.jabatan, px + 30, py + 73); } x.globalAlpha = 1;
    }
    if (st.logo && lg.naturalWidth && adaGambar() && m !== 'slide') { const h = 84; x.globalAlpha = .92; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 10; x.drawImage(lg, W - 40 - h * lg.naturalWidth / lg.naturalHeight, 30, h * lg.naturalWidth / lg.naturalHeight, h); x.shadowBlur = 0; x.shadowColor = 'transparent'; x.globalAlpha = 1; }
  }
  const putar = t => { if (!jalan) return; requestAnimationFrame(putar); if (t - terakhir < 31) return; terakhir = t; gambar(performance.now()); };
  /* ---------- sumber gambar dan suara ---------- */
  const lepas = () => { if (arus) arus.getTracks().forEach(t => { t.onended = null; t.stop(); }); arus = null; V.srcObject = null; };
  // Webcam kadang belum siap sesaat setelah dilepas, dan sebagian menolak ukuran tertentu: dicoba beberapa kali dengan cara berbeda
  let urutS = 0; async function bukaKamera(id) {
    const pas = { deviceId: { exact: id } }, hd = Object.assign({ width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } }, pas); let salah;
    for (const [v, tunda] of [[hd, 0], [hd, 900], [pas, 900]]) { if (tunda) await new Promise(k => setTimeout(k, tunda)); try { return await navigator.mediaDevices.getUserMedia({ video: v, audio: false }); } catch (e) { salah = e; if (e.name === 'NotAllowedError') break; } }
    throw salah;
  }
  async function sumber(id, siap) {   // 'logo', id kamera, atau 'jendela' (siap = arus yang sudah dipilih)
    lepas(); st.sumber = 'logo'; st.gagal = ''; const ke = ++urutS; if (id === 'logo') return kabarF();
    try {
      const a = siap || await bukaKamera(id); if (ke !== urutS) return a.getTracks().forEach(t => t.stop()); arus = a; st.sumber = id; ket = (a.getVideoTracks()[0] || {}).label || '';
      a.getVideoTracks()[0].onended = () => { if (arus !== a) return; lepas(); st.sumber = 'logo'; kabarF('Gambar kamera terputus. Siaran memakai logo dulu.'); }; V.srcObject = a; await V.play().catch(() => {}); kabarF();
    } catch (e) { if (ke !== urutS) return; st.gagal = { NotReadableError: 'pakai', AbortError: 'pakai', NotAllowedError: 'izin' }[e.name] || 'lain'; kabarF(st.gagal === 'pakai' ? 'Kamera sedang dipakai aplikasi lain.' : st.gagal === 'izin' ? 'Kamera belum diizinkan.' : 'Kamera tidak bisa dibuka.'); }
  }
  let ac = null, tuju, gain, tnd, ukur = null, masuk = null, micA = null, pompa = null, uM = 0; const buf = new Float32Array(2048);
  function suara() { if (ac) return; ac = new AudioContext({ sampleRate: 48000 }); tuju = ac.createMediaStreamDestination(); gain = ac.createGain(); gain.gain.value = st.kuat; gain.channelCount = 2; gain.channelCountMode = 'explicit'; tnd = ac.createDelay(1); tnd.delayTime.value = st.tunda / 1000; const pj = ac.createChannelSplitter(2); ukur = [0, 1].map(i => { const a = ac.createAnalyser(); a.fftSize = 2048; pj.connect(a, i); return a; }); const k = ac.createDynamicsCompressor(); k.threshold.value = -10; k.ratio.value = 8; gain.connect(tnd); tnd.connect(k); tnd.connect(pj); k.connect(tuju); const o = ac.createOscillator(), z = ac.createGain(); z.gain.value = 0; o.connect(z); z.connect(tuju); o.start(); }
  async function mic(id, luar) { const u = ++uM; suara(); ac.resume(); if (masuk) masuk.disconnect(); masuk = null; if (micA) micA.getTracks().forEach(t => t.stop()); micA = null; st.mic = ''; if (pompa) { pompa.srcObject = null; pompa = null; } if (!id || id === 'hp' && !luar) return kabarF();
    if (luar) { pompa = new Audio(); pompa.muted = true; pompa.srcObject = luar; pompa.play().catch(() => {}); masuk = ac.createMediaStreamSource(luar); masuk.connect(gain); st.mic = id; return kabarF(); }   // Chrome baru mengalirkan suara WebRTC kalau ada elemen yang memutarnya
    try {
      // Sebagian alat USB menolak cara pertama, jadi dicoba beberapa cara. Nama alatnya dicari ulang karena bisa berganti setelah dicabut
      const polos = { echoCancellation: false, noiseSuppression: false, autoGainControl: false }, al = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput'), nm = (al.find(d => d.deviceId === id) || {}).label || '', kembar = al.find(d => d.deviceId !== id && nm && d.label.endsWith(nm));
      const cara = [Object.assign({ deviceId: { exact: id } }, polos), { deviceId: { exact: id } }, Object.assign({ deviceId: { exact: id }, channelCount: 2, sampleRate: 48000 }, polos), Object.assign({ deviceId: { exact: id }, channelCount: 1, sampleRate: 44100 }, polos)].concat(kembar ? [{ deviceId: { exact: kembar.deviceId } }] : []);
      let mA = null, salah = null; for (const [i, a] of cara.entries()) { if (u !== uM) return; if (i) await new Promise(k => setTimeout(k, 500)); try { mA = await navigator.mediaDevices.getUserMedia({ audio: a, video: false }); break; } catch (e) { salah = e; if (e.name === 'NotAllowedError') break; } }
      if (!mA) throw salah; if (u !== uM) return mA.getTracks().forEach(t => t.stop()); micA = mA; masuk = ac.createMediaStreamSource(micA); masuk.connect(gain); st.mic = id; kabarF(); } catch (e) { if (u === uM) kabarF(({ NotAllowedError: 'Mikrofon belum diizinkan di Windows.', NotReadableError: 'Alat suara dikunci program lain atau drivernya macet.', NotFoundError: 'Alat suara tidak terbaca lagi. Cabut lalu colokkan lagi.', OverconstrainedError: 'Alat suara tidak terbaca lagi. Cabut lalu colokkan lagi.' }[e.name] || 'Suara tidak bisa dibuka.') + ' (' + e.name + ': ' + String(e.message || '').slice(0, 60) + ')'); } }
  const kuat = v => { st.kuat = v; if (gain) gain.gain.value = v; }, tunda = ms => { st.tunda = ms; if (tnd) tnd.delayTime.setTargetAtTime(ms / 1000, ac.currentTime, .05); },
    level = () => [0, 1].map(i => { if (!ukur || !st.mic) return -90; ukur[i].getFloatTimeDomainData(buf); let m = 0; for (const b of buf) m = Math.max(m, Math.abs(b)); return m > 3e-5 ? 20 * Math.log10(m) : -90; });   // puncak kiri dan kanan, dalam dB
  /* ---------- rekam dan siaran ---------- */
  let kanal = null; const alir = () => { suara(); ac.resume(); kanal = kanal || cv.captureStream(30); return new MediaStream([kanal.getVideoTracks()[0], tuju.stream.getAudioTracks()[0]]); };
  const cocok = l => l.find(t => MediaRecorder.isTypeSupported(t)), H264 = ['video/webm;codecs=avc1.42E01F,opus', 'video/webm;codecs=h264,opus'];
  function perekam(tipe, bps, terima) { const r = new MediaRecorder(alir(), { mimeType: tipe, videoBitsPerSecond: bps, audioBitsPerSecond: 160000, videoKeyFrameIntervalDuration: 2000 }); let antre = Promise.resolve(); r.ondataavailable = e => { if (e.data.size) antre = antre.then(() => terima(e.data)).catch(() => {}); }; r.habis = () => new Promise(ok => { if (r.state === 'inactive') return antre.then(ok); r.onstop = () => antre.then(ok); r.stop(); }); r.start(500); return r; }
  const rk = { on: false, mulai: 0 }, sr = { on: false, st: '', mulai: 0, coba: 0 }; let rR = null, rTutup = null, sR = null, ulangT = 0;
  async function rekamMulai(nama) {
    if (rk.on) return; const h = APPS && cocok(H264); let tipe, tulis;
    if (h) { tipe = h; const j = await APPS.rekamMulai(nama); if (!j.ok) throw new Error(j.error || 'Rekaman tidak bisa dimulai.'); tulis = async b => APPS.rekamData(new Uint8Array(await b.arrayBuffer())); rTutup = () => APPS.rekamHenti(); }
    else {
      tipe = cocok(['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,opus', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']); const ext = /mp4/.test(tipe) ? 'mp4' : 'webm';
      if (self.showSaveFilePicker && !self.BSApp) { const f = await showSaveFilePicker({ suggestedName: nama + '.' + ext, types: [{ description: 'Video', accept: { ['video/' + ext]: ['.' + ext] } }] }), w = await f.createWritable(); tulis = b => w.write(b); rTutup = async () => { await w.close(); return { nama: f.name }; }; }
      else { const p = []; tulis = b => { p.push(b); }; rTutup = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(p, { type: 'video/' + ext })); a.download = nama + '.' + ext; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return { nama: a.download }; }; }
    }
    rR = perekam(tipe, 5e6, tulis); rk.on = true; rk.mulai = Date.now(); kabarF();
  }
  async function rekamHenti() { if (!rk.on) return; rk.on = false; await rR.habis(); const j = await rTutup(); rR = rTutup = null; kabarF(j && j.error ? j.error : `Rekaman tersimpan: ${j.nama}`); return j; }
  const bps = 3.5e6;
  async function sambung() { const j = await APPS.mulai(); if (!sr.on) return; if (!j.ok) { sr.on = false; sr.st = ''; throw new Error(j.error); } sR = perekam(cocok(H264), bps, async b => APPS.data(new Uint8Array(await b.arrayBuffer()))); }
  async function siarMulai() { if (sr.on) return; if (!APPS) throw new Error('Siaran langsung butuh aplikasi Windows versi 1.1.'); if (!cocok(H264)) throw new Error('Laptop ini tidak mendukung format siaran.'); sr.on = true; sr.st = 'sambung'; sr.mulai = 0; sr.coba = 0; kabarF(); await sambung(); }
  async function siarHenti() { if (!sr.on) return; sr.on = false; sr.st = ''; clearTimeout(ulangT); if (sR) await sR.habis(); sR = null; await APPS.henti(); kabarF('Siaran selesai.'); }
  if (APPS) APPS.kabar(m => {
    if (m.st === 'rekamputus' && rk.on) { rk.on = false; if (rR && rR.state !== 'inactive') { rR.ondataavailable = null; rR.stop(); } rR = rTutup = null; return kabarF('Rekaman berhenti. Cek ruang kosong di laptop.'); }
    if (!sr.on) return; if (m.st === 'jalan') { const b = sr.st !== 'jalan'; sr.st = 'jalan'; sr.mulai = sr.mulai || Date.now(); sr.coba = 0; if (b) kabarF('Siaran tersambung.'); }
    if (m.st === 'putus') { if (sR && sR.state !== 'inactive') { sR.ondataavailable = null; sR.stop(); } sR = null; sr.coba++; if (!sr.mulai && sr.coba >= 3) { sr.on = false; sr.st = ''; return kabarF(m.pesan || 'Tidak bisa tersambung. Cek internet dan kode siarannya.'); } sr.st = 'ulang'; kabarF(sr.coba === 1 && sr.mulai ? 'Siaran terputus. Menyambung ulang.' : ''); clearTimeout(ulangT); ulangT = setTimeout(() => sr.on && sambung().catch(e => kabarF(e.message)), Math.min(15000, 2000 * sr.coba)); }
  });
  return {
    cv, st, rk, sr, bisaSiar: !!APPS, app: APPS, level, kuat, tunda, sumber, mic, rekamMulai, rekamHenti, siarMulai, siarHenti, ket: () => ket, kabar: f => { kabarF = f; }, tataKini,
    hidupkan(v) { st.on = v; if (v && !jalan) { jalan = true; requestAnimationFrame(putar); } if (!v) { jalan = false; urutS++; st.gagal = ''; lepas(); if (micA) micA.getTracks().forEach(t => t.stop()); micA = null; if (pompa) { pompa.srcObject = null; pompa = null; } if (masuk) masuk.disconnect(); masuk = null; uM++; st.mic = ''; } },
    teks(b, ak) { aksen = ak || aksen; if (b.join('|') === teks.b.join('|')) return; lama = teks; teks = { b, t: performance.now() }; },
    slide(g, j) { jenis = j; if (g === slide) return; slideLama = slide; slide = g; slideT = performance.now(); },
    nama(v) { if (v === namaOn) return; namaOn = v; namaT = performance.now(); }, namaOn: () => namaOn, perluSlide: t => st.tata === 'slide' || st.tata === 'otomatis' && ['foto', 'teks', 'ayat', 'khotbah', 'beri', 'musisi'].includes(t)
  };
})();
