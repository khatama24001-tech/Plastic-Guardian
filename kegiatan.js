// Fitur lapangan menyimpan pengamatan pada lokasi terpilih di pg26.
const kategori = [
  {
    judul: 'Organik',
    foto: 'organik',
    contoh: 'Kulit buah, sisa sayuran, dan daun.',
    tips: 'Pisahkan kemasan sebelum membuang sisa makanan. Ikuti ketentuan pengomposan di lokasi.',
  },
  {
    judul: 'Daur ulang',
    foto: 'daur-ulang',
    contoh: 'Botol plastik, kaleng, dan kardus bersih.',
    tips: 'Kosongkan wadah, jaga agar kering, dan cek jenis material yang diterima pengepul.',
  },
  {
    judul: 'Residu',
    foto: 'residu',
    contoh: 'Tisu bekas, spons rusak, dan saset multilapis.',
    tips: 'Gunakan wadah residu bila bahan ini tidak diterima oleh pengelola daur ulang setempat.',
  },
];
function gallery() {
  return (
    '<div class="grid learning">' +
    kategori
      .map(
        (k) =>
          `<article><img loading="lazy" src="./assets/${k.foto}.webp" alt="${k.contoh}"><div><h2>${k.judul}</h2><p>${k.contoh}</p><small>${k.tips}</small></div></article>`,
      )
      .join('') +
    '</div>'
  );
}
const questions = [
  ['Kulit pisang tanpa stiker', 0, 'Kulit buah dapat diolah bersama bahan organik.'],
  [
    'Botol plastik kosong yang diterima bank sampah',
    1,
    'Botol bersih dapat disalurkan untuk didaur ulang.',
  ],
  [
    'Tisu bekas untuk mengelap minyak',
    2,
    'Tisu yang berminyak tidak cocok dicampur dengan kertas daur ulang.',
  ],
  ['Daun kering dari halaman', 0, 'Daun dapat menjadi bahan kompos.'],
  [
    'Saset berlapis yang tidak diterima pengelola',
    2,
    'Jika tidak ada penyaluran khusus, pisahkan sebagai residu.',
  ],
  ['Kardus kering yang diterima pengepul', 1, 'Lipat kardus bersih agar mudah dikumpulkan.'],
];
let answers = [];
function quiz() {
  let i = answers.length;
  if (i === questions.length)
    return (
      '<h2>Skor latihan ' +
      answers.filter(Boolean).length +
      ' dari ' +
      i +
      '</h2><p>Latihan ini terpisah dari hasil pengamatan lokasi.</p>' +
      btn('Ulangi latihan', 'startQuiz()', 'primary')
    );
  return (
    '<small>Latihan memilah • ' +
    (i + 1) +
    ' dari ' +
    questions.length +
    '</small><h2>' +
    questions[i][0] +
    '</h2><p>Pilih wadah yang sesuai.</p><div class=choices>' +
    kategori.map((k, j) => btn(k.judul, 'chooseBin(' + j + ')')).join('') +
    '</div>'
  );
}
function startQuiz() {
  answers = [];
  $('practice').innerHTML = quiz();
}
function chooseBin(j) {
  const [t, key, why] = questions[answers.length];
  answers.push(j === key);
  $('practice').innerHTML =
    '<h2>' +
    (j === key ? 'Tepat!' : 'Jawaban yang sesuai • ' + kategori[key].judul) +
    '</h2><p>' +
    why +
    '</p>' +
    btn(
      answers.length === questions.length ? 'Lihat skor' : 'Soal berikutnya',
      'nextQuestion()',
      'primary',
    );
}
function nextQuestion() {
  $('practice').innerHTML = quiz();
}
function education() {
  return (
    gallery() +
    '<section id="practice" aria-live="polite">' +
    quiz() +
    '</section><div class=hint>Contoh ini untuk latihan. Tanyakan kepada petugas setempat jenis sampah apa saja yang mereka terima.</div>'
  );
}
function observations() {
  return d.observations || [];
}
function stats() {
  return [0, 1].map((stage) => {
    let a = observations().filter((x) => x.stage === stage),
      total=a.reduce((s,x)=>s+(x.total??20),0),
      times = a.filter((x) => x.minutes !== null),
      sum = a.reduce((v, x) => v + x.correct, 0);
    return {
      count: a.length,
      sum,
      total, accuracy: a.length ? sum * 100 / total : null,
      time: times.length ? times.reduce((v, x) => v + x.minutes, 0) / times.reduce((s,x)=>s+(x.total??20),0) : null,
      nt: times.length,
    };
  });
}
function addObservation(k = -1) {
  const x = observations()[k] || {};
  $('modal').innerHTML =
    `<form id="sample"><h2>${k < 0 ? 'Tambah' : 'Ubah'} pengamatan</h2><p class=muted>Gunakan hanya jika ingin mengukur ketepatan pemilahan. Tentukan jumlah sampel sesuai kondisi.</p>
 <label>Tanggal<input required type=date name=day value="${esc(x.day || iso())}"></label>
 <label>Jam<input required type=time name=clock value="${esc(x.clock)}"></label>
 <label>Titik pengamatan<input required name=point maxlength=80 placeholder="Misalnya, kantin utara" value="${esc(x.point ?? observations().at(-1)?.point)}"></label>
 <label>Tahap<select name=stage><option value=0>Sebelum tindakan</option><option value=1 ${x.stage === 1 ? 'selected' : ''}>Sesudah tindakan</option></select></label>
 <div class=fields><label>Jumlah yang diamati<input required name=total type=number min=1 max=9007199254740991 step=1 value="${esc(x.total??(k>=0?20:null))}"></label><label>Jumlah yang tepat<input required name=correct type=number min=0 step=1 value="${esc(x.correct)}"></label><label>Waktu memilah ulang (menit, jika diukur)<input name=minutes type=number min=0 max=1440 step=any value="${esc(x.minutes)}"></label></div>
 <label>Catatan atau kode foto<input name=note maxlength=250 value="${esc(x.note)}"></label><div class=row>${btn('Batal', '$(&quot;modal&quot;).close()')}<button class=primary>Simpan pengamatan</button></div></form>`;
  $('sample').onsubmit = (e) => {
    e.preventDefault();
    let r = Object.fromEntries(new FormData(e.target));
    r.point = r.point.trim();
    if (!r.point) {
      e.target.elements.point.focus();
      return;
    }
    r.stage = +r.stage;
    r.correct = +r.correct;
    r.total=+r.total;
    if(!Number.isSafeInteger(r.total)||r.total<1||r.correct>r.total)return toast('Jumlah yang tepat tidak boleh melebihi jumlah sampel.');
    r.minutes = r.minutes === '' ? null : +r.minutes;
    d.observations ??= [];
    if (k < 0) d.observations.push(r);
    else d.observations[k] = r;
    d.observations.sort((a, b) => (a.day + a.clock).localeCompare(b.day + b.clock));
    $('modal').close();
    show(7);
    if (!ok) toast('Ruang penyimpanan penuh. Unduh tabel sebelum keluar.');
  };
  $('modal').showModal();
}
function removeObservation(i) {
  if (confirm('Hapus pengamatan ini?')) {
    d.observations.splice(i, 1);
    show(7);
  }
}
function recordTable(print = false) {
  let rows = observations();
  if (!rows.length)
    return '<p class=empty>Belum ada sampel. Catat kondisi awal sebelum kegiatan dimulai.</p>';
  let [a, b] = stats();
  let deltaText = (v, w, unit) =>
    v === null || w === null ? 'Belum lengkap' : fmt(v - w) + ' ' + unit;
  return `<div class="grid pair dailyStats">${[a, b].map((t, i) => `<div><b>${i ? 'Sesudah' : 'Sebelum'}</b><h2>${t.count ? fmt(t.accuracy) + '%' : '—'}</h2><small>${t.sum} dari ${t.total} tepat • ${t.nt ? fmt(t.time) + ' menit per benda (' + t.nt + ' uji)' : 'Waktu belum diukur'}</small></div>`).join('')}</div>
 <div class=hint>Perubahan ketepatan • ${deltaText(b.accuracy, a.accuracy, 'poin persentase')}<br>Penghematan waktu per benda • ${deltaText(a.time, b.time, 'menit')}${new Set(rows.map((x) => x.point.toLowerCase())).size > 1 ? '<br>Rekap mencakup beberapa titik. Periksa apakah kondisinya sebanding.' : ''}</div>
 <div class="scrollTable"><table><thead><tr><th>Tanggal dan titik</th><th>Tahap</th><th>Tepat</th><th>Menit</th><th>Catatan</th>${print ? '' : '<th>Aksi</th>'}</tr></thead><tbody>${rows.map((r, i) => `<tr><td>${tanggal(r.day)} · ${esc(r.clock)}<br>${esc(r.point)}</td><td>${r.stage ? 'Sesudah' : 'Sebelum'}</td><td>${r.correct}/${r.total??20} · ${fmt(r.correct*100/(r.total??20))}%</td><td>${fmt(r.minutes)}</td><td>${esc(r.note) || '—'}</td>${print ? '' : '<td>' + btn('Ubah', 'addObservation(' + i + ')', 'link') + ' ' + btn('Hapus', 'removeObservation(' + i + ')', 'link') + '</td>'}</tr>`).join('')}</tbody></table></div>`;
}
function exportObservations() {
  let lines = [
    [
      'Lokasi',
      'Jenis',
      'Tanggal',
      'Jam',
      'Titik',
      'Tahap',
      'Jumlah sampel',
      'Benar',
      'Salah',
      'Ketepatan (%)',
      'Menit',
      'Catatan',
    ],
    ...observations().map((x) => [
      d.name,
      d.demo ? 'Simulasi' : 'Pengamatan',
      x.day,
      x.clock,
      x.point,
      x.stage ? 'Sesudah' : 'Sebelum',
      x.total??20,
      x.correct,
      (x.total??20) - x.correct,
      x.correct * 100/(x.total??20),
      x.minutes,
      x.note,
    ]),
  ];
  let data = lines
    .map((row) =>
      row
        .map(
          (v) =>
            '"' +
            String(v ?? '')
              .replace(/^\s*[=+@-]/, "'$&")
              .replaceAll('"', '""') +
            '"',
        )
        .join(';'),
    )
    .join('\r\n');
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + data], { type: 'text/csv;charset=utf-8' }));
  a.download = 'Sampel_Pemilahan.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function daily() {
  return (
    '<section><div class=row><h2>Ketepatan pemilahan (opsional)</h2><div class=choices>' +
    (observations().length ? btn('Unduh tabel', 'exportObservations()') : '') +
    btn('Tambah pengamatan', 'addObservation()', 'primary', 7) +
    '</div></div><p>Tentukan jumlah sampel bersama petugas. Amati secara berurutan tanpa memilih hasil. Ulangi di tempat dan jam yang sama setelah kegiatan. Hasilnya muncul di laporan dan tidak mengubah nilai evaluasi secara otomatis.</p>' +
    recordTable() +
    '</section>' +
    go(5, 'Lihat laporan')
  );
}
