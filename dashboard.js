// Ringkasan tugas, pemeriksaan, dan hasil uji 20 benda.
const valid = (v) => v != null && v !== '' && Number.isInteger(+v) && v >= 0 && v <= 20;
const pct = (v) => (valid(v) ? v * 5 + '%' : '—');
function delta(x) {
  if (!valid(x.before) || !valid(x.after)) return 'Lengkapi kedua hitungan';
  let diff = (x.after - x.before) * 5;
  return diff === 0
    ? 'Tidak berubah'
    : (diff > 0 ? 'Naik ' : 'Turun ') + Math.abs(diff) + ' poin persentase';
}
function chart(x) {
  return (
    '<div class=chart>' +
    [x.before, x.after]
      .map(
        (v, i) =>
          '<div class=bar style="height:' +
          (valid(v) ? v * 5 : 0) +
          '%"><b>' +
          pct(v) +
          '</b><small>' +
          (i ? 'Sesudah' : 'Sebelum') +
          '</small></div>',
      )
      .join('') +
    '</div><div class=hint>' +
    delta(x) +
    '</div>'
  );
}
function metric(i, t, v, desc, c = '', target = 1) {
  return `<button class="metric" onclick="show(${target})"><span class=line><span class="badge ${c}">${icon(i)}</span>${t}</span><b>${v}</b><small>${desc}</small></button>`;
}
function overview() {
  let r = ranks(d),
    a = ids(),
    done = a.filter((i) => d.plans[i].state === 2).length,
    ready = complete(d),
    count = d.q.filter((v) => v != null).length;
  return (
    '<div class=banner>' +
    '<div><span class=pill>' +
    (d.demo ? 'CONTOH UNTUK LATIHAN' : 'LOKASI PENGAMATAN') +
    '</span><h1>' +
    esc(d.name) +
    '</h1><p>' +
    (ready
      ? r.length
        ? 'Prioritas • ' + topics[priority()][2]
        : 'Semua aspek terpenuhi. Lanjutkan pemantauan.'
      : 'Sudah diperiksa ' + count + ' dari 5 aspek pemilahan sampah.') +
    '</p><div class=line style="flex-wrap:wrap">' +
    (ready ? go(3, 'Lihat rencana aksi') : go(1, 'Isi pemeriksaan')) +
    btn('Data wilayah', 'locationForm(true)', 'ghost') +
    '</div></div></div><div class="grid indicators">' +
    metric(
      1,
      'Aspek terpenuhi',
      d.q.filter((v) => v === 2).length + ' / 5',
      count + ' aspek sudah diperiksa',
    ) +
    metric(9, 'Perlu perhatian', r.length, 'Aspek belum terpenuhi', 'amber', 2) +
    metric(
      3,
      'Kegiatan selesai',
      done + ' / ' + a.length,
      a.length -
        done +
        ' tugas aktif • ' +
        r.filter((i) => !a.includes(i)).length +
        ' belum dijadwalkan',
      'blue',
      3,
    ) +
    metric(
      4,
      'Skor program',
      fmt(calc(d).score) + '<em> / 100</em>',
      calc(d).filled + ' dari 20 indikator' + (calc(d).filled < 20 ? ' • sementara' : ''),
      'purple',
      4,
    ) +
    '</div><div class="grid pair"><section><div class=row><h2>Prioritas penanganan</h2>' +
    go(2, 'Lihat semua', 'link') +
    '</div>' +
    (ready
      ? [priority(), ...r.filter((i) => i !== priority())]
          .slice(0, 3)
          .map(
            (i, j) =>
              '<div class="item"><div class=line><span class="badge ' +
              (!j ? 'amber' : '') +
              '">0' +
              (j + 1) +
              '</span><div><h3>' +
              topics[i][2] +
              '</h3><small>' +
              esc(d.plans[i]?.who || topics[i][4]) +
              '</small></div></div><div class=row style="margin-top:12px">' +
              (d.plans[i] ? statusTag(d.plans[i].state) : '<small>Belum dijadwalkan</small>') +
              btn(d.plans[i] ? 'Buka tugas' : 'Buat tugas', 'addPlan(' + i + ')', 'link') +
              '</div></div>',
          )
          .join('')
      : '<p class=empty>Lengkapi pemeriksaan untuk melihat usulan tindakan.</p>' + go(1)) +
    '</section><section><div class=row><h2>Ketepatan pemilahan</h2>' +
    go(4, 'Evaluasi', 'link') +
    '</div><small>Jumlah yang tepat dari 20 benda</small>' +
    (valid(d.before) || valid(d.after)
      ? chart(d)
      : '<p class=empty>Belum ada pengamatan. Catat jumlah benda yang masuk ke wadah yang tepat.</p>' +
        go(4, 'Catat hasil')) +
    '</section></div><section class="row"><div><h2>Pengamatan harian</h2><small>' +
    observations().length +
    ' pengamatan • 20 benda per uji</small></div>' +
    go(7, 'Buka catatan') +
    '</section><div class="row educationTitle"><h2>Panduan pemilahan</h2>' +
    go(8, 'Mulai kuis', 'link') +
    '</div>' +
    gallery()
  );
}
