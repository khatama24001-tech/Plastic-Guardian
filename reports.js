// Laporan cetak, unduhan teks, dan panduan pengguna.
function extraReport() {
  return (
    summary(d) +
    '<section><h2>Perbandingan sebelum dan sesudah</h2>' +
    (rows(d)||'<p>Belum ada hasil pengukuran.</p>') +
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
    btn('Cetak atau simpan PDF', 'printReport()', 'primary', 5) +
    '</div><div id=preview>' +
    reportArea() +
    '</div>'
  );
}
function printReport() {
  $('paper').innerHTML = reportArea();
  $('paper').querySelectorAll('details').forEach(t=>t.open=true);
  window.print();
}
