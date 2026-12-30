/* Impor lagu dari EasyWorship 6/7. Filenya dibaca di laptop ini saja, tidak diunggah; yang dikirim hanya lagu yang dicentang */
'use strict';
const EW = (() => {
  const kunciLagu = t => String(t || '').toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();   // sama dengan di layar.html
  const CP = { 0x80: '€', 0x85: '…', 0x91: '‘', 0x92: '’', 0x93: '“', 0x94: '”', 0x96: '–', 0x97: '—' };
  const LBL = { verse: 'Bait', bait: 'Bait', ayat: 'Bait', chorus: 'Reff', korus: 'Reff', reff: 'Reff', ref: 'Reff', refrain: 'Reff', refrein: 'Reff', 'pre-chorus': 'Pre-chorus', prechorus: 'Pre-chorus', 'pre chorus': 'Pre-chorus', bridge: 'Bridge', tag: 'Tag', ending: 'Ending', outro: 'Outro', intro: 'Intro', interlude: 'Interlude', coda: 'Coda' };
  const RE = /^[\[(]?\s*(verse|bait|ayat|chorus|korus|reff?|refrain|refrein|pre[- ]?chorus|bridge|tag|ending|outro|intro|interlude|coda)\s*(\d*)\s*[\])]?\s*:?\s*$/i;
  const rapi = t => t.replace(/[\u00a0\t ]+/g, ' ').trim();
  // Tulisan RTF menjadi baris: { t: teks, l: label, b: awal slide baru }
  function bacaRtf(r) {
    r = String(r || ''); let a; do { a = r; r = r.replace(/\{\\\*[^{}]*\}/g, ''); } while (a !== r);
    const out = []; r.split('{\\pard').slice(1).forEach(p => {
      const kepala = p, hid = /\\sdparawysiwghidden/.test(kepala), mulai = /\\sdslidemarker/.test(kepala);
      let t = p.replace(/\r?\n/g, '').replace(/\\u(-?\d+) ?(?:\\'[0-9a-f]{2}|\?)?/gi, (m, n) => String.fromCharCode((+n + 65536) % 65536)).replace(/\\'([0-9a-f]{2})/gi, (m, h) => { const c = parseInt(h, 16); return CP[c] || String.fromCharCode(c); })
        .replace(/\\line ?/g, '\n').replace(/\\tab ?/g, ' ').replace(/\\([\\{}])/g, (m, c) => c === '\\' ? '\u0001' : c === '{' ? '\u0002' : '\u0003').replace(/\\~/g, ' ').replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '').replace(/\u0001/g, '\\').replace(/\u0002/g, '{').replace(/\u0003/g, '}');
      t.split('\n').forEach((x, i) => { x = rapi(x); const m = RE.exec(x); out.push({ t: x, l: m ? LBL[m[1].toLowerCase()] + (m[2] ? ' ' + m[2] : '') : hid ? '-' : '', b: mulai && i === 0 }); });
    }); return out;
  }
  function kelagu(judul, rtf) {
    let blok = [], kini = { l: '', b: [] }; const tutup = () => { if (kini.b.length || kini.l) blok.push(kini); kini = { l: '', b: [] }; };
    bacaRtf(rtf).forEach(x => { if (x.b) tutup(); if (x.l) { tutup(); kini.l = x.l === '-' ? '' : x.l; } else if (x.t) kini.b.push(x.t); else if (kini.b.length) tutup(); }); tutup();
    // Slide judul di depan: judulnya sudah tersimpan sendiri, nama penciptanya dipindah ke kolom pencipta
    let pencipta = ''; const k = kunciLagu(judul), p = blok[0];
    if (p && !p.l && blok.length > 1 && k) { const a = kunciLagu(p.b[0]), sama = a === k || a.length > 5 && (k.startsWith(a) || a.startsWith(k)); if (sama && (p.b.length === 1 || p.b.length <= 3 && blok[1].l)) { pencipta = p.b.slice(1).join(', ').replace(/^\(|\)$/g, '').slice(0, 120); blok = blok.slice(1); } }
    // Slide dalam satu bagian digabung kalau barisnya genap, jadi mengulang "Reff" mengulang seluruh reff
    const g = []; blok.forEach(x => { const z = g[g.length - 1]; if (z && !x.l && z.l && z.b.length % 2 === 0 && x.b.length) z.b = z.b.concat(x.b); else g.push({ l: x.l, b: x.b.slice() }); });
    const lirik = g.filter(x => x.b.length || x.l && g.some(y => y !== x && y.l === x.l && y.b.length)).map(x => (x.l ? '[' + x.l + ']\n' : '') + x.b.join('\n')).join('\n\n');
    return { judul: rapi(judul).slice(0, 120), pencipta, lirik: lirik.slice(0, 8000), panjang: g.reduce((s, x) => s + x.b.length, 0) };
  }
  let SQL; const muat = () => SQL || (SQL = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'lib/sql-wasm.js'; s.onload = () => initSqlJs({ locateFile: f => 'lib/' + f }).then(ok, no); s.onerror = () => no(new Error('Pembaca database tidak bisa dimuat. Cek internet.')); document.head.appendChild(s); }).catch(e => { SQL = null; throw e; }));
  const rtfTeks = v => v instanceof Uint8Array ? new TextDecoder('utf-8').decode(v) : String(v == null ? '' : v);
  async function baca(files) {
    const S = await muat(); let lagu = null, kata = null; const buka = [];
    try {
      for (const f of files) {
        const u = new Uint8Array(await f.arrayBuffer()); if (new TextDecoder().decode(u.slice(0, 15)) !== 'SQLite format 3') continue;
        const db = new S.Database(u); buka.push(db); const ada = (db.exec("select name from sqlite_master where type='table'")[0] || { values: [] }).values.map(x => x[0]);
        if (ada.includes('song') && !lagu) lagu = db.exec('select rowid, title, author from song')[0]; if (ada.includes('word') && !kata) kata = db.exec('select song_id, words from word')[0];
      }
      if (!lagu || !kata) throw new Error(!lagu && !kata ? 'Ini bukan file lagu EasyWorship 6 atau 7. Pilih Songs.db dan SongWords.db.' : `Kurang satu file: ${lagu ? 'SongWords.db' : 'Songs.db'}. Pilih keduanya sekaligus.`);
      const w = {}; kata.values.forEach(x => { w[x[0]] = rtfTeks(x[1]); });
      return lagu.values.map(x => { const o = kelagu(rtfTeks(x[1]), w[x[0]]); if (x[2]) o.pencipta = rapi(rtfTeks(x[2])).slice(0, 120); return o; });
    } finally { buka.forEach(d => d.close()); }
  }
  // Berapa bagian lagu yang judulnya muncul di liriknya sendiri. Rendah = Songs.db dan SongWords.db bukan sepasang
  function sepasang(l) {
    const u = t => kunciLagu(t).replace(/ /g, ''); let n = 0, j = 0; l.forEach(x => { const a = kunciLagu(x.judul).split(' ').filter(y => y.length > 2), z = u(x.lirik); if (!a.length || z.length < 30) return; j++; if (a.filter(y => z.includes(y)).length >= a.length * .6) n++; });
    return j < 8 ? 1 : n / j;
  }
  // Tandai: baru, sudah ada di bank, sudah ada tapi liriknya beda, kembar di dalam file, atau kosong
  function periksa(l, adaKunci) {
    const n = {}, ganda = {}; return l.slice().sort((a, b) => b.panjang - a.panjang).map(x => {
      const k = kunciLagu(x.judul); if (!k || x.panjang < 2 || kunciLagu(x.lirik).length < 15) return Object.assign(x, { st: 'kosong' });
      if (adaKunci.has(k)) { const lama = adaKunci.get ? adaKunci.get(k) : null; if (lama != null && !ganda[k] && !l.some(y => kunciLagu(y.judul) === k && kunciLagu(y.lirik) === kunciLagu(lama))) { ganda[k] = 1; return Object.assign(x, { st: 'beda' }); } return Object.assign(x, { st: 'ada' }); }
      if (n[k]) { if (n[k].some(y => kunciLagu(y) === kunciLagu(x.lirik))) return Object.assign(x, { st: 'kosong' }); n[k].push(x.lirik); return Object.assign(x, { st: 'kembar', judul: x.judul + ' versi ' + n[k].length }); }
      n[k] = [x.lirik]; return Object.assign(x, { st: 'baru' });
    }).sort((a, b) => a.judul.localeCompare(b.judul));
  }
  return { baca, periksa, kelagu, sepasang };
})();
