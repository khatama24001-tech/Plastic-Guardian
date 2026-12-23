// Laporan cetak, unduhan teks, dan panduan pengguna.
function extraReport() {
  return (
    summary(d) +
    '<section><h2>Perbandingan sebelum dan sesudah</h2>' +
    rows(d) +
    '</section><section><h2>Tindak lanjut</h2>' +
    tips(d) +
    '</section>' +
    (d.photos.some(Boolean) ? '<section><h2>Dokumentasi</h2>' + photoBlock(d) + '</section>' : '')
  );
}

const score = (x) =>
  [x.before, x.after]
    .map((v) => (valid(v) ? v + '/20 (' + pct(v) + ')' : 'Belum diisi'))
    .join(' → ') +
  ' • ' +
  delta(x);
function report() {
  return (
    '<section><small>PLASTIC GUARDIAN  /  ' +
    (d.demo ? 'SIMULASI' : 'PENGAMATAN LAPANGAN') +
    '</small><h2>' +
    esc(d.name) +
    '</h2><p>Fasilitator • ' +
    esc(d.fac || '—') +
    ' &nbsp; Tanggal • ' +
    esc(d.day || '—') +
    '</p><h3>Asesmen</h3>' +
    d.q
      .map(
        (v, i) =>
          '<div class=item><b>' +
          topics[i][0] +
          '</b> — ' +
          (opts[v] || 'Belum diperiksa') +
          '<div>' +
          esc(d.evidence[i]) +
          '</div></div>',
      )
      .join('') +
    '<div class=hint>' +
    (complete(d) ? 'Prioritas • ' + topics[priority()][2] : 'Asesmen belum lengkap') +
    '</div></section>' +
    (ids()
      .map((i) => {
        let p = d.plans[i];
        return (
          '<section><h3>' +
          topics[i][2] +
          ' • ' +
          states[p.state] +
          '</h3><p>' +
          esc(p.action) +
          '</p>Pelaksana • ' +
          esc(p.who || '—') +
          '<br>Mulai • ' +
          esc(p.when || '—') +
          '<br>Pemeriksaan • ' +
          esc(p.check || '—') +
          '<br>Catatan • ' +
          esc(p.note || '—') +
          '</section>'
        );
      })
      .join('') || '<section>Belum ada tugas.</section>') +
    '<section><h3>Evaluasi terkini • ' +
    esc(d.date || 'Tanpa tanggal') +
    '</h3>' +
    score(d) +
    '<p>' +
    esc(d.note) +
    '</p></section>' +
    (observations().length
      ? '<section><h2>Uji harian</h2>' + recordTable(true) + '</section>'
      : '') +
    extraReport() +
    (d.history.length ? '<section><h3>Riwayat evaluasi</h3>' + archives() + '</section>' : '')
  );
}
function download() {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([$('preview').innerText], { type: 'text/plain;charset=utf-8' }),
  );
  a.download = 'Peta_Aksi_' + d.name.replace(/[^A-Za-z0-9]/g, '_') + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function reports() {
  return (
    '<div class="row title">' +
    btn('Unduh teks', 'download()') +
    btn('Cetak / Simpan PDF', 'printReport()', 'primary', 5) +
    '</div><div id=preview>' +
    report() +
    '</div>'
  );
}
function printReport() {
  $('paper').innerHTML = report();
  window.print();
}
function guide() {
  return (
    '<section>' +
    [
      [
        'Mulai dengan simulasi Desa A',
        'Pilih Desa A di bagian atas. Gunakan kartu B1–B5 untuk menunjukkan masalah label. Angka 11 dan 17 dari 20 hanya contoh simulasi.',
      ],
      [
        'Catat lokasi baru',
        'Pilih + Lokasi baru. Isi nama tempat, fasilitator, dan tanggal. Pilih Ya jika kondisi sudah terpenuhi, Sebagian jika belum merata, atau Tidak jika belum terpenuhi.',
      ],
      [
        'Hubungkan dengan papan A2',
        'Susun kartu masalah, dugaan penyebab, tindakan, pelaksana, dan evaluasi. Pastikan dugaan penyebab sesuai keterangan warga. Masukkan prioritas pertama di Peta masalah.',
      ],
      [
        'Atur tugas tim',
        'Pilih Buat tugas untuk tiap masalah. Sesuaikan saran, penanggung jawab, jadwal, dan status. Tugas lama tetap tersimpan saat jawaban asesmen berubah.',
      ],
      [
        'Ukur perkembangan harian',
        'Buka Uji harian dan tambahkan satu catatan untuk tiap 20 benda. Unduh CSV untuk menyimpan catatan. Data ini terpisah dari Evaluasi.',
      ],
      [
        'Periksa hasil',
        'Lakukan dua uji dengan 20 benda yang sebanding. Catat jumlah yang benar sebelum dan sesudah tindakan. Pilih Arsipkan hasil sebelum mengganti angka untuk uji berikutnya.',
      ],
      [
        'Evaluasi enam aspek',
        'Buka Fokus lokasi untuk indikator yang sesuai dengan masalah prioritas. Gunakan tab aspek untuk mengisi data lain. Tinjau target bersama mitra dan atur bobot sebelum membandingkan minggu. Perbarui foto, lalu arsipkan setiap pengukuran.',
      ],
      [
        'Simpan salinan',
        'Catatan tersimpan di browser yang sama selama penyimpanan diizinkan. Setiap alamat situs dan perangkat menyimpan data secara terpisah. Di Laporan pilih Cetak / Simpan PDF untuk membagikan hasil.',
      ],
    ]
      .map(
        ([t, b], i) =>
          '<details ' +
          (!i ? 'open' : '') +
          '><summary>0' +
          (i + 1) +
          ' • ' +
          t +
          '</summary><p>' +
          b +
          '</p></details>',
      )
      .join('') +
    '</section>' +
    go(1, 'Buka asesmen')
  );
}
