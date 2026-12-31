// Lembar lirik satu ibadah: A4 mendatar, 3 kolom, kertas putih. Dibuat langsung di perangkat.
window.LirikPDF = (() => {
  const NAVY = [16, 33, 77], TINTA = [20, 20, 20], ABU = [95, 100, 112];
  const W = 297, H = 210, MX = 10, ATAS = 27, BAWAH = 198, SELA = 8, KOL = 3, LK = (W - MX * 2 - SELA * (KOL - 1)) / KOL, PT = .3528;
  const bersih = s => String(s || '').replace(/[\u2010\u2011]/g, '-').replace(/[^\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2026]/g, '').replace(/\s+/g, ' ').trim();
  function susun(doc, d, f) {
    const tb = f * PT * 1.28, hal = []; let k = 0, y = ATAS; hal.push([]);
    const pindah = () => { k++; y = ATAS; if (k >= KOL) { k = 0; hal.push([]); } };
    const pecah = (t, g, u) => { doc.setFont('helvetica', g); doc.setFontSize(u); return doc.splitTextToSize(bersih(t), LK); };
    d.lagu.forEach((l, i) => {
      const jd = pecah(`${i + 1}. ${l.judul}`, 'bold', f + 2), ket = pecah([l.bagian, l.nada ? 'Nada: ' + l.nada.split(' > ').join(' \u2013 ') : ''].filter(Boolean).join('  |  '), 'normal', f - 1).filter(Boolean);
      const kepala = jd.length * tb * 1.18 + (ket.length ? ket.length * tb : 0) + 1.6;
      l.isi.forEach((b, n) => {
        const br = b.isi.flatMap(t => pecah(t, 'normal', f)), tinggi = (b.nama ? tb * 1.08 : 0) + br.length * tb;
        const perlu = (n ? 0 : kepala) + tinggi, muat = BAWAH - ATAS, jeda = n ? tb * .5 : y > ATAS ? tb * 1.1 : 0;
        // Satu bagian tidak dipotong di tengah, kecuali memang lebih panjang dari satu kolom
        if (y > ATAS && y + jeda + Math.min(perlu, muat) > BAWAH) pindah(); else y += jeda;
        const taruh = (t, g, u, w, tg, o) => { if (y + tg > BAWAH + .5) pindah(); hal[hal.length - 1].push(Object.assign({ t, g, u, w, x: MX + k * (LK + SELA), y: y + u * PT * .95 }, o)); y += tg; };
        if (!n) { jd.forEach(t => taruh(t, 'bold', f + 2, NAVY, tb * 1.18, { garis: true })); ket.forEach(t => taruh(t, 'normal', f - 1, ABU, tb)); y += 1.6; }
        if (b.nama) taruh(bersih(b.nama), 'bold', f, TINTA, tb * 1.08);
        br.forEach(t => taruh(t, 'normal', f, TINTA, tb));
      });
    });
    return hal;
  }
  function buat(d, JsPDF, logo) {
    const doc = new JsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
    // Huruf sebesar mungkin tanpa menambah jumlah halaman
    const uk = [12, 11.5, 11, 10.5, 10], minim = susun(doc, d, 10).length, f = uk.find(u => susun(doc, d, u).length === minim), hal = susun(doc, d, f);
    hal.forEach((isi, n) => {
      if (n) doc.addPage();
      let x = MX; if (logo) { doc.addImage(logo, 'PNG', MX, 7, 13, 13); x += 16.5; }
      doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.setTextColor(...NAVY); doc.text(bersih(d.judul), x, 12.6);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(...ABU); doc.text(bersih(d.ket), x, 18.2);
      if (d.wl) { doc.setFontSize(10); doc.text('Worship leader', W - MX, 12, { align: 'right' }); doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.setTextColor(...NAVY); doc.text(bersih(d.wl), W - MX, 18.2, { align: 'right' }); }
      doc.setDrawColor(...NAVY); doc.setLineWidth(.35); doc.line(MX, 22.5, W - MX, 22.5);
      isi.forEach(o => { doc.setFont('helvetica', o.g); doc.setFontSize(o.u); doc.setTextColor(...o.w); doc.text(o.t, o.x, o.y); if (o.garis) { doc.setLineWidth(.3); doc.line(o.x, o.y + .9, o.x + doc.getTextWidth(o.t), o.y + .9); } });
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...ABU);
      doc.text('Created with Blessings Hub', W - MX, 204.5, { align: 'right' }); if (hal.length > 1) doc.text(`Halaman ${n + 1} dari ${hal.length}`, MX, 204.5);
    });
    doc.setProperties({ title: d.judul, creator: 'Blessings Hub' });
    return doc.output('blob');
  }
  return { buat };
})();
