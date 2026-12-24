const temuan = [
'Warga kesulitan mengenali sampah organik','Warga belum tahu bahan yang diterima pengepul','Warga kesulitan mengenali sampah sisa','Kemasan belum dikosongkan dengan benar','Alasan memilah sampah belum dipahami',
'Sampah masih tercampur sejak dibuang','Sampah masuk ke wadah yang salah','Bahan daur ulang masih kotor','Waktu penyerahan belum sesuai jadwal','Warga belum rutin ikut kegiatan',
'Wadah terpisah belum tersedia di semua titik','Label wadah sulit dipahami','Wadah penuh sebelum sampah diangkut','Wadah sulit dijangkau','Ada wadah yang rusak',
'Pengumpulan sering terlambat','Sampah tercampur lagi saat diangkut','Sebagian sampah organik belum diolah','Bahan daur ulang belum sampai ke pengepul','Penyerahan sampah sisa belum teratur',
'Ada tugas tanpa penanggung jawab','Petugas belum memahami tugasnya','Tim belum rutin membahas kendala','Warga belum cukup dilibatkan','Keluhan belum ditindaklanjuti',
'Biaya rutin belum tertutup','Pengeluaran belum tercatat lengkap','Dana kegiatan berikutnya belum pasti','Harga jual sampah belum diketahui','Hasil penjualan belum dilaporkan',
'Aturan memilah belum disepakati','Panduan pengumpulan belum lengkap','Petugas belum mengikuti panduan kerja','Aturan belum sampai ke warga','Aturan belum ditinjau secara rutin',
'Jadwal sulit ditemukan','Jumlah sampah belum dicatat rutin','Catatan belum dibagi menurut jenis sampah','Hasil pemantauan belum dibagikan','Catatan belum dipakai untuk perbaikan'
];
// Panduan pemeriksaan formatif, bukan indeks resmi. Lima indikator per dimensi.
const dims = [
  'Pemahaman',
  'Kebiasaan',
  'Fasilitas',
  'Pengelolaan',
  'Kerja tim',
  'Keuangan',
  'Aturan',
  'Informasi',
];
const criteria = [
  'Warga mengenali sampah organik|Minta tiga contoh dari kegiatan dapur.',
  'Warga mengenali bahan daur ulang|Bandingkan jawaban dengan daftar penerimaan mitra.',
  'Warga mengenali sampah yang tidak bisa diolah di sini|Uji dengan tisu kotor dan saset setempat.',
  'Warga memahami persiapan kemasan|Minta warga memperagakan cara mengosongkan botol.',
  'Warga memahami tujuan pemilahan|Tanyakan dampak sampah tercampur pada pengolahan.',
  'Pemilahan dimulai di sumber|Amati rumah atau unit usaha yang memisahkan sampah.',
  'Wadah digunakan sesuai kategori|Periksa benda yang masuk ke setiap wadah.',
  'Bahan daur ulang diserahkan bersih|Periksa kemasan saat penyerahan.',
  'Warga mengikuti jadwal penyerahan|Cocokkan jam kedatangan dengan jadwal.',
  'Warga berpartisipasi secara rutin|Bandingkan daftar kehadiran antarperiode.',
  'Tersedia wadah terpisah|Hitung titik dengan wadah sesuai alur angkut.',
  'Label terbaca dan mudah dipahami|Minta pengguna menjelaskan arti label.',
  'Kapasitas wadah mencukupi|Periksa titik yang penuh sebelum jadwal angkut.',
  'Wadah mudah dijangkau|Telusuri rute pengguna menuju titik kumpul.',
  'Fasilitas dalam kondisi layak|Hitung wadah utuh dan berfungsi.',
  'Pengumpulan berlangsung tepat waktu|Bandingkan waktu aktual dan jadwal.',
  'Pemilahan terjaga selama pengangkutan|Ikuti muatan dari titik asal hingga penyerahan.',
  'Tersedia jalur pengolahan organik|Periksa tujuan akhir dan bukti penerimaan.',
  'Bahan daur ulang sampai ke pengepul|Periksa catatan penimbangan atau penerimaan.',
  'Residu diserahkan ke layanan setempat|Tanyakan siapa yang menerima residu dan kapan diangkut.',
  'Tugas memiliki penanggung jawab|Periksa pembagian tugas per titik.',
  'Petugas memahami tugasnya|Minta petugas menjelaskan tanggung jawabnya.',
  'Koordinasi rutin berjalan|Periksa catatan rapat dan keputusan.',
  'Warga terlibat dalam perencanaan|Tanyakan siapa yang terwakili dalam musyawarah.',
  'Keluhan ditindaklanjuti|Telusuri laporan hingga penyelesaian.',
  'Anggaran menutup kebutuhan rutin|Bandingkan dana tersedia dengan kebutuhan operasi.',
  'Biaya kegiatan tercatat|Cocokkan bukti pengeluaran dengan buku kas.',
  'Ada pembiayaan lanjutan|Periksa komitmen dana untuk periode berikutnya.',
  'Nilai jual material diketahui|Cocokkan harga yang dicatat dengan mitra.',
  'Manfaat ekonomi dilaporkan|Periksa pembagian dan pelaporan hasil.',
  'Aturan pemilahan disepakati|Periksa kesepakatan warga dan pengelola.',
  'Tersedia panduan pengumpulan sampah|Periksa instruksi untuk tiap aliran sampah.',
  'Petugas mengikuti panduan kerja|Amati pelaksanaan langkah kerja.',
  'Aturan disosialisasikan|Tanyakan bagian aturan yang diketahui pengguna.',
  'Ada peninjauan aturan berkala|Periksa jadwal dan bukti revisi.',
  'Jadwal mudah diakses|Cari informasi jadwal pada media yang digunakan warga.',
  'Data volume atau berat tercatat|Periksa konsistensi satuan dan waktu pencatatan.',
  'Data dipisahkan per kategori|Periksa rincian tiap aliran material.',
  'Hasil pemantauan dibagikan|Tanyakan kapan ringkasan dibagikan kepada warga.',
  'Data digunakan untuk perbaikan|Telusuri keputusan yang dibuat dari catatan lapangan.',
].map((s) => s.split('|'));
const profile = [
  'Kecamatan',
  'Kabupaten / kota',
  'Luas (ha)',
  'Penduduk (jiwa)',
  'Jumlah keluarga',
  'Gambaran permukiman',
  'Perkiraan berat sampah per hari (kg)',
  'Jenis sampah terbanyak',
  'Jumlah tempat pengumpulan sampah',
  'Bank sampah / mitra',
  'Tempat penampungan atau pengolahan sampah',
  'Alur dan jadwal angkut',
  'Dana tersedia (Rp)',
  'Pihak yang terlibat',
  'Sumber data dan waktu pengamatan',
];
// Kegiatan, metode, pelaksana, indikator, target usulan, biaya simulasi, hari, orang, sarana.
const library = [
  [
    'Pemetaan pengetahuan',
    'Uji contoh benda, bahas jawaban keliru, lalu ulangi tes.',
    'Pendamping',
    4,
    '80% benar',
    50000,
    2,
    2,
    'Kartu',
  ],
  [
    'Kelas pemilahan',
    'Latih kader dengan contoh lokal dan adakan sesi ulang di tiap RT.',
    'Kader lingkungan',
    4,
    '85% benar',
    350000,
    14,
    3,
    'Ruang pertemuan',
  ],
  [
    'Pendampingan rumah',
    'Kunjungi rumah contoh dan periksa pilahan tiap pekan.',
    'Pengurus RT',
    6,
    '75% patuh',
    100000,
    14,
    2,
    'Lembar observasi',
  ],
  [
    'Gerakan setor bersama',
    'Sepakati jadwal, kirim pengingat dan rekap kehadiran.',
    'Kader warga',
    5,
    '70% berpartisipasi',
    250000,
    30,
    3,
    'Titik setor',
  ],
  [
    'Audit dan relokasi wadah',
    'Petakan titik kosong, pindahkan wadah cadangan dan perjelas label.',
    'Pengelola lokasi',
    8,
    '90% titik terlayani',
    100000,
    5,
    2,
    'Wadah cadangan',
  ],
  [
    'Pengadaan bertahap',
    'Ukur kapasitas, cek harga, tempatkan wadah dan periksa kondisinya.',
    'Tim sarana',
    10,
    '95% fasilitas layak',
    1500000,
    30,
    3,
    'Wadah baru',
  ],
  [
    'Pemisahan jadwal angkut',
    'Sepakati hari tiap kategori, umumkan dan pantau muatan saat tiba.',
    'Koordinator angkut',
    11,
    '90% tepat waktu',
    100000,
    14,
    2,
    'Armada yang ada',
  ],
  [
    'Uji pemisahan muatan',
    'Sepakati tujuan tiap kategori, gunakan sekat dan periksa saat serah terima.',
    'Mitra angkut',
    3,
    'Sampah yang salah wadah maksimal 10%',
    750000,
    21,
    3,
    'Sekat kendaraan',
  ],
  [
    'Peta tanggung jawab',
    'Daftar tugas, sepakati satu penanggung jawab per tugas dan cek mingguan.',
    'Ketua tim',
    12,
    '90% tugas selesai',
    0,
    7,
    2,
    'Papan tugas',
  ],
  [
    'Forum koordinasi',
    'Undang wakil tiap pihak, tetapkan tenggat dan periksa tindak lanjut.',
    'Pengelola wilayah',
    13,
    '90% tepat waktu',
    200000,
    14,
    4,
    'Ruang pertemuan',
  ],
  [
    'Audit biaya',
    'Catat pengeluaran dan berat, lalu cari pos yang bisa dihemat.',
    'Bendahara',
    19,
    'Turun 10% dari kondisi awal',
    0,
    14,
    1,
    'Buku kas',
  ],
  [
    'Kemitraan penjualan',
    'Bandingkan penawaran dan uji penjualan material terpisah.',
    'Bank sampah',
    18,
    'Naik 10% dari kondisi awal',
    150000,
    30,
    2,
    'Timbangan',
  ],
  [
    'Buat panduan kerja singkat',
    'Petakan alur, sepakati aturan satu halaman dan uji di satu titik.',
    'Pengurus wilayah',
    6,
    '80% patuh',
    50000,
    7,
    2,
    'Papan informasi',
  ],
  [
    'Tinjau penerapan panduan kerja',
    'Amati cara kerja petugas. Bahas kendala dan perbaiki panduan bersama.',
    'Tim pengawas',
    13,
    '90% tindak lanjut tepat waktu',
    200000,
    21,
    3,
    'Lembar observasi',
  ],
  [
    'Papan informasi rutin',
    'Tetapkan jadwal dan kontak, pasang di titik ramai dan cek pemahaman.',
    'Petugas informasi',
    4,
    '80% memahami jadwal',
    50000,
    3,
    1,
    'Papan informasi',
  ],
  [
    'Pencatatan digital',
    'Latih petugas mengisi data, tinjau mingguan dan bagikan ringkasan.',
    'Petugas data',
    16,
    '90% mandiri',
    100000,
    14,
    2,
    'Ponsel',
  ],
];
const rubric = [
  'Belum berjalan',
  'Terbatas',
  'Sebagian',
  'Sebagian besar',
  'Konsisten',
  'Belum diketahui',
  'Tidak relevan',
];
let dim = 0,
  sel = 0;
function setup(x) {
  initEval(x);
  // Cadangan lama menyimpan jumlah benar dari sampel tetap. Konversi satu kali.
  if (!x.percentPG) {
    for (const row of [x,...x.history]) if(row.metrics){
      for(const i of [0,1]) if(present(row.metrics[0][i]))row.metrics[0][i]=+row.metrics[0][i]*5;
      [row.before,row.after]=row.metrics[0];
    }
    x.percentPG=true;
  }

  if (x.area) return;
  x.area = {
    profile: [],
    ratings: Array(40).fill(null),
    proof: [],
    issues: [],
    actions: [],
    whyPick: '',
    lead: null,
  };
  if (x.demo) {
    x.review??={jenis:'Jadwal angkut terpisah',indikator:'Perjalanan dengan muatan tetap terpisah',satuan:'%',awal:'0',arah:'Minimal',sumber:'Simulasi awal. Muatan tetap terpisah dalam 0 dari 4 perjalanan.'};
    let a = x.area;
    x.fac ||= 'Tim pendamping';
    x.day ||= '2026-12-07';
    a.profile = [
      'Cibiru',
      'Kota Bandung',
      25,
      850,
      205,
      'Permukiman padat',
      220,
      'Sisa makanan',
      8,
      'Bank sampah contoh',
      'TPS lingkungan',
      'Satu kendaraan, tiga kali seminggu',
      500000,
      'RT, warga dan koordinator angkut',
      'Simulasi untuk latihan',
    ];
    a.ratings = [
      4, 4, 3, 4, 3, 4, 3, 3, 3, 4, 4, 3, 3, 4, 4, 2, 1, 2, 3, 3, 4, 4, 3, 4, 3, 3, 4, 3, 3, 4, 3,
      2, 2, 4, 3, 3, 3, 3, 3, 4,
    ];
    a.proof[16] = 'Simulasi • Muatan bercampur pada 4 dari 4 perjalanan.';
    a.proof[11] = 'Simulasi • Label sulit dibaca di 4 dari 8 titik.';
    a.issues = [
      {
        ...issue(16),
        title: 'Pilahan tercampur saat diangkut',
        u: 5,
        s: 5,
        g: 4,
        reason: 'Seluruh perjalanan terdampak dan volume meningkat.',
        chain: [
          'Muatan memakai ruang yang sama',
          'Armada tidak bersekat',
          'Semua jenis diambil bersamaan',
          'Jadwal belum dibagi',
          'Belum ada kesepakatan dengan mitra',
        ],
        root: 'Belum ada jadwal terpisah per kategori',
        confirmed: 'Disepakati',
        source: 'Diskusi simulasi dengan petugas angkut',
        branch: 3,
      },
      {
        ...issue(11),
        title: 'Label sulit dibaca',
        u: 3,
        s: 3,
        g: 2,
        reason: 'Empat titik masih bisa dilayani petugas.',
      },
    ];
    a.issues.forEach((i) => (i.evidence = a.proof[i.ref]));
    a.actions.push({
      ...buildAction(0, 6),
      start: '2026-12-07',
      check: '2026-12-21',
      status: 'Berjalan',
      result: 'Simulasi • Cek jadwal dengan mitra.',
    });
    a.lead = 0;
    a.whyPick = 'Mencegah hasil pilahan warga tercampur kembali.';
  }
}
function issue(ref = 0) {
  return {
    ref,
    title: 'Kendala • ' + temuan[ref],
    evidence: '',
    chain: [],
    causes: [],
    branch: Math.floor(ref / 5),
    root: '',
    source: '',
    confirmed: 'Belum diuji',
    u: '',
    s: '',
    g: '',
    reason: '',
  };
}
const area = () => d.area,
  sumUSG = (i) =>
    [i.u, i.s, i.g].every((v) => Number.isInteger(+v) && +v >= 1 && +v <= 5)
      ? +i.u + +i.s + +i.g
      : null;
function ranking(a = area()) {
  return a.issues
    .map((v, i) => ({ v, i, total: sumUSG(v) }))
    .sort((a, b) => (b.total || 0) - (a.total || 0));
}
function statsArea(a = area()) {
  return dims.map((name, i) => {
    let r = a.ratings.slice(i * 5, i * 5 + 5),
      v = r.filter((x) => x >= 1 && x <= 5);
    return {
      name,
      count: v.length,
      need: r.filter((x) => x !== 7).length,
      score: v.length ? Math.round((v.reduce((s, q) => s + q - 1, 0) * 25) / v.length) : null,
    };
  });
}
const rup = (v) => 'Rp' + fmt(v),
  val = (v) => esc(v == null || v === '' ? '—' : v);
const input = (title, expr, v, type = 'text', extra = '') =>
  type === 'area'
    ? `<label>${title}<textarea rows="3" oninput="${expr}=this.value;save()">${esc(v)}</textarea></label>`
    : `<label>${title}<input type="${type}" ${type === 'number' ? 'min=0 step=any' : ''} value="${esc(v)}" oninput="if(this.validity.valid){${expr}=this.value;save()}" ${extra}></label>`;
const selectBox = (title, expr, v, arr, after = '') =>
  `<label>${title}<select onchange="${expr}=this.value;save();${after}">${arr.map((o) => `<option ${String(o) === String(v) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
const table = (headers, body) =>
  `<div class="scrollTable"><table><thead><tr>${headers.map((t) => '<th>' + t + '</th>').join('')}</tr></thead><tbody>${body.map((row) => '<tr>' + row.map((t) => '<td>' + t + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`;
const jump = (i, t) => btn(t, 'show(' + i + ')', 'link');
function region() {
  return `<section><div class=row><h2>${esc(d.name)}</h2>${btn('Ubah data dasar', 'locationForm(true)')}</div><p>${val(d.fac)} • ${tanggal(d.day)}</p><div class=fields>${profile.map((t, i) => input(t, 'd.area.profile[' + i + ']', area().profile[i], [2, 3, 4, 6, 8, 12].includes(i) ? 'number' : 'text')).join('')}</div><p>Kosongkan bagian yang belum diketahui. Jika memakai perkiraan, tulis sumber dan tanggalnya. Tambahkan foto lewat menu Evaluasi.</p>${go(1, 'Mulai pemeriksaan')}</section>`;
}

function chartArea(a) {
  const s = statsArea(a),
    pt = (i, r) =>
      [145 + Math.sin((i * Math.PI) / 4) * r, 125 - Math.cos((i * Math.PI) / 4) * r].join(','),
    poly = (r) => s.map((v, i) => pt(i, r)).join(' ');
  return `<div class="duo"><svg viewBox="0 0 290 250" role=img aria-label="Grafik kesiapan wilayah">${[100, 75, 50, 25].map((r) => `<polygon points="${poly(r)}" stroke="#b4d6c6" fill="#eff8ed"/>`).join('')}${s.map((v, i) => `<line x1="145" y1="125" x2="${pt(i, 100).split(',')[0]}" y2="${pt(i, 100).split(',')[1]}" stroke="#b4d6c6"/><text x="${pt(i, 115).split(',')[0]}" y="${pt(i, 115).split(',')[1]}" text-anchor="middle" font-size="10" fill="#165643">${i + 1}</text>`).join('')}${s.every((v) => v.count) ? `<polygon points="${s.map((v, i) => pt(i, v.score)).join(' ')}" fill="#70c89777" stroke="#087655" stroke-width="2"/>` : '<text x="145" y="126" text-anchor="middle" font-size="11">Lengkapi tiap bagian</text>'}</svg><div>${s.map((v, i) => `<div class="stat"><span>${i + 1}. ${v.name}</span><progress max=100 value="${v.score || 0}"></progress><b>${val(v.score)}</b><small>${v.count}/${v.need}</small></div>`).join('')}</div></div><small>Nilai mendekati 100 berarti kondisi lebih siap. Angka 3/5 berarti tiga dari lima pertanyaan yang sesuai sudah dinilai. Jawaban kosong atau belum diketahui tidak dihitung sebagai nol.</small>`;
}
function home() {
  let a = area(),
    count = a.ratings.filter((v) => v !== null).length,
    top = a.issues[a.lead],
    next = count < 40 ? 1 : !a.issues.length ? 2 : !top ? 10 : !a.actions.length ? 11 : 3;
  return `<div class=banner><div><span class=pill>${d.demo ? 'CONTOH UNTUK LATIHAN' : 'WILAYAH DAMPINGAN'}</span><h1>${esc(d.name)}</h1><p>${top ? 'Prioritas • ' + esc(top.title) : 'Periksa kondisi pemilahan sampah dan tentukan langkah bersama.'}</p><div class=line style="flex-wrap:wrap">${go(next, ['', 'Lanjutkan pemeriksaan', 'Tinjau temuan', 'Lihat rencana aksi'][next] || steps[next])}${go(9, 'Profil wilayah', 'ghost')}</div></div></div>${d.demo?'<div class="startcard"><div><b>Ini contoh pengisian.</b><br>Gunakan Desa A untuk latihan. Mulai catatan terpisah untuk wilayah yang Anda dampingi.</div>'+btn('Mulai wilayah saya','locationForm()','primary')+'</div>':nextStep(a)}<div class="grid indicators">${metric(1, 'Cek kondisi', count + ' / 40', 'Pertanyaan dijawab', '', 1)}${metric(2, 'Masalah', a.issues.length, 'Telusuri penyebabnya', 'blue', 2)}${metric(3, 'Kegiatan selesai', a.actions.filter((p) => p.status === states[2]).length + ' / ' + a.actions.length, 'Jadwal dan anggaran', '', 3)}${metric(4, 'Evaluasi', esc(d.review?.bmandiri||'Belum dinilai'), 'Kemandirian mitra', '', 4)}</div><section><div class=row><h2>Kesiapan wilayah</h2>${jump(12, 'Bandingkan wilayah →')}</div>${chartArea(a)}</section><section><div class=row><h2>Daftar prioritas</h2>${jump(10, 'Tentukan prioritas →')}</div>${rankTable()}</section>${d.demo?'':legacy()}`;
}
function legacy() {
  return d.q.some((v) => v != null) || ids().length
    ? `<section><details><summary>Lihat catatan dan tugas sebelumnya</summary>${table(
        ['Aspek', 'Hasil', 'Bukti'],
        d.q.map((v, i) => [topics[i][0], opts[v] || '—', val(d.evidence[i])]),
      )}${ids()
        .map((i) => {
          const p = d.plans[i];
          return `<p>${[p.action, p.who, p.when, p.check, states[p.state], p.note].map(val).join(' • ')}</p>`;
        })
        .join(
          '',
        )}<small>Data lama tetap tersimpan. Periksa kembali kondisi wilayah dengan pertanyaan yang baru.</small></details></section>`
    : '';
}
function testArea() {
  let a = area();
  return `<section><div class=row><h2>${a.ratings.filter((x) => x !== null).length} dari 40 dijawab</h2>${jump(9, 'Profil wilayah')}</div><div class="filters">${dims.map((t, i) => btn(t + ' ' + a.ratings.slice(i * 5, i * 5 + 5).filter((x) => x !== null).length + '/5', 'dim=' + i + ';show(1,false)', dim === i ? 'active' : '')).join('')}</div><div class=hint><b>Bagaimana cara memberi nilai?</b><p>Hitung berapa banyak yang memenuhi kondisi di bawah. Misalnya, jika 6 dari 10 rumah memilah sampah, pilih nilai 4 karena 60% rumah sudah memilah.</p><details><summary>Lihat aturan penilaian</summary>Untuk satu pemeriksaan dengan jawaban ya atau tidak, pilih 5 jika ya dan 1 jika tidak. Catat apa yang Anda periksa. Pilih “Belum diketahui” jika bukti belum cukup. Pilih “Tidak relevan” jika pertanyaan tidak sesuai dengan wilayah ini.</details></div>${criteria
    .slice(dim * 5, dim * 5 + 5)
    .map(([t, b], j) => {
      let i = dim * 5 + j;
      return `<div class=item><h3>${i + 1}. ${t}</h3><p>${b}</p><div class=options>${rubric.map((o, k) => btn((k < 5 ? (k + 1) + ' · ' + ['0%', '1–25%', '26–50%', '51–89%', '90–100%'][k] : o), 'rate(' + i + ',' + (k + 1) + ')', a.ratings[i] === k + 1 ? 'primary' : '')).join('')}</div>${input('Catatan bukti, jumlah dan tanggal pengamatan', 'd.area.proof[' + i + ']', a.proof[i])}</div>`;
    })
    .join(
      '',
    )}<div class=row>${go(2, 'Tinjau masalah', 'link')}${dim < 7 ? btn('Lanjut ke ' + dims[dim + 1], 'dim++;show(1)', 'primary') : go(2)}</div><small>Klik kembali pilihan untuk membatalkan jawaban.</small></section>`;
}
function rate(i, v) {
  let a = area();
  a.ratings[i] = a.ratings[i] === v ? null : v;
  show(1, false);
}
function openIssue(i) {
  sel = i;
  show(2);
  $('casepg').scrollIntoView();
}
function makeIssue(ref) {
  let a = area(),
    v = issue(Math.max(ref, 0));
  if (ref < 0) {
    v.title = 'Temuan lain ' + (a.issues.length + 1);
    v.ref = -1;
  } else {
    v.title = temuan[ref];
    v.evidence = a.proof[ref] || '';
  }
  openIssue(a.issues.push(v) - 1);
}
function fish(v) {
  return `<div class="fish">${dims.map((t, i) => `<div class="${+v.branch === i ? 'hot' : ''}"><b>${t}</b><br>${val(v.causes?.[i] || (+v.branch === i ? v.root : ''))}</div>`).join('')}</div><p><b>Masalah → </b>${esc(v.title)}</p>`;
}
function diagnosis() {
  let a = area(),
    v = a.issues[sel],
    e = 'd.area.issues[' + sel + ']',
    gaps = a.ratings
      .map((v, i) => [i, v])
      .filter(([i, v]) => v >= 1 && v <= 3)
      .sort((a, b) => a[1] - b[1]);
  return `<section><div class=row><h2>Masalah yang perlu dibahas</h2>${btn('+ Temuan lain', 'makeIssue(-1)')}</div><p>Daftar ini berisi dugaan masalah dari jawaban bernilai 1 sampai 3. Pilih Telusuri, lalu periksa dugaan tersebut bersama warga atau petugas. Catatan yang sudah dibuat tetap tersimpan jika nilai berubah.</p><details ${!a.issues.length ? 'open' : ''}><summary>${gaps.length} hal perlu diperiksa • ${a.ratings.filter((v) => v === 6 || v === null).length} belum diketahui atau kosong</summary>${
    gaps
      .map(([i, r]) => {
        let k = a.issues.findIndex((u) => u.ref === i);
        return `<div class="item row"><div><b>${r}/5 • ${temuan[i]}</b><br>${val(a.proof[i])}</div>${k < 0 ? btn('Telusuri', 'makeIssue(' + i + ')') : btn('Buka', 'openIssue(' + k + ')')}</div>`;
      })
      .join('') || go(1)
  }</details></section>${v ? `<section id=casepg><div class=row><h2>Mengapa masalah ini terjadi?</h2>${go(10, 'Pilih prioritas')}</div><div class=options>${a.issues.map((p, i) => btn(esc(p.title), 'openIssue(' + i + ')', sel === i ? 'primary' : '')).join('')}</div>${input('Masalah apa yang ditemukan?', e + '.title', v.title)}${input('Apa buktinya?', e + '.evidence', v.evidence)}<h3>Telusuri penyebabnya</h3><p>Mulai dari kejadian yang terlihat. Tanyakan lagi mengapa hal itu terjadi. Tidak semua kolom harus diisi. Berhenti jika belum ada bukti.</p>${[0, 1, 2, 3, 4].map((i) => input(['Apa yang menyebabkan masalah ini?', 'Mengapa hal itu terjadi?', 'Apa penyebab dari jawaban kedua?', 'Mengapa kondisi itu masih terjadi?', 'Apa lagi yang mendasarinya?'][i], e + '.chain[' + i + ']', v.chain[i])).join('')}<h3>Kelompokkan dugaan penyebab</h3><div class=fields>${dims.map((t, i) => input(t, e + '.causes[' + i + ']', v.causes[i])).join('')}</div><div class=fields><label>Bagian yang paling terkait<select onchange="${e}.branch=+this.value;show(2,false)">${dims.map((t, i) => `<option value="${i}" ${+v.branch === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${input('Akar masalah', e + '.root', v.root)}${input('Siapa yang mengonfirmasi dan kapan?', e + '.source', v.source)}${selectBox('Kesepakatan dengan mitra', e + '.confirmed', v.confirmed, ['Belum diuji', 'Disepakati', 'Perlu revisi'])}</div>${btn('Lihat ringkasan penyebab', 'show(2,false)', 'link')}${fish(v)}<div class=row>${btn('Hapus temuan', 'delIssue()', 'link')}${go(10)}</div></section>` : ''}`;
}
function delIssue() {
  let a = area();
  if (a.actions.some((p) => p.id === sel)) return toast('Temuan masih dipakai oleh rencana aksi.');
  if (confirm('Hapus temuan dan skor ini?')) {
    a.issues.splice(sel, 1);
    a.actions.forEach((p) => {
      if (p.id > sel) p.id--;
    });
    if (a.lead === sel) {
      a.lead = null;
      a.whyPick = '';
    } else if (a.lead > sel) a.lead--;
    sel = 0;
    show(2);
  }
}
function rankTable(edit = false) {
  return !area().issues.length
    ? '<p>Belum ada masalah yang dicatat. Buka Peta masalah untuk meninjau hasil pemeriksaan atau menambahkan temuan.</p>'+go(2, 'Buka peta masalah')
    : table(
        ['Masalah', 'Mendesak', 'Dampak', 'Risiko memburuk', 'Jumlah', edit ? 'Pilih' : 'Status'],
        ranking().map(({ i, v, total }) => [
          esc(v.title) + (area().lead === i ? ' ★' : ''),
          ...[v.u, v.s, v.g, total].map(val),
          edit ? (total===null?'<small>Isi tiga nilai</small>':btn(area().lead===i?'Dipilih':'Pilih', 'setLead(' + i + ')',area().lead===i?'primary':'')) : esc(v.confirmed),
        ]),
      );
}
function setLead(i) {
  if (!sumUSG(area().issues[i])) return toast('Beri nilai untuk ketiga pertanyaan terlebih dahulu.');
  if (i !== area().lead) area().whyPick = '';
  area().lead = i;
  sel = i;
  show(10);
}
function usg() {
  let a = area();
  return `<section><h2>Masalah mana yang perlu didahulukan?</h2><p>Beri nilai 1 (rendah) sampai 5 (tinggi) untuk setiap pertanyaan di bawah tabel. Jumlah tertinggi adalah 15. Jika dua masalah mendapat nilai sama, diskusikan mana yang perlu didahulukan. Pilih satu masalah dan catat alasannya. Tanda ★ menunjukkan pilihan tim.</p>${rankTable(true)}${a.lead !== null ? input('Mengapa masalah ini dipilih?', 'd.area.whyPick', a.whyPick) + go(11, 'Pilih solusi') : ''}</section>${a.issues
    .map((v, i) => {
      let e = 'd.area.issues[' + i + ']';
      return `<section><div class=row><h2>${esc(v.title)}</h2>${btn('Periksa bukti', 'openIssue(' + i + ')', 'link')}</div><p>${val(v.root)} • ${esc(v.confirmed)}</p><div class=fields>${['Seberapa cepat perlu ditangani?', 'Seberapa besar dampaknya?', 'Seberapa mungkin masalah memburuk?'].map((t, j) => selectBox(t, e + '.' + 'usg'[j], v['usg'[j]], ['', 1, 2, 3, 4, 5], 'recheckLead(' + i + ')')).join('')}${input('Apa alasan tim memberikan nilai ini?', e + '.reason', v.reason)}</div></section>`;
    })
    .join('')}`;
}

function buildAction(id, j) {
  let [name, action, who, m, target, cost, days, people, tools] = library[j];
  return {
    id,
    name,
    action,
    who,
    m,
    target,
    cost,
    days,
    people,
    tools,
    status: states[0],
    start: '',
    check: '',
    goal: 'Memperbaiki ' + measures[m][1].toLowerCase(),
    audience: 'Pengguna layanan',
    partner: 'Pengelola wilayah',
    risk: 'Sumber daya belum tersedia',
    prevent: 'Pastikan komitmen mitra sebelum mulai',
    result: '',
    method: measures[m][4],
  };
}
let limit = ['', '', '', ''];
function solutions() {
  let a = area();
  if (!a.issues.length) return '<section><h2>Mulai dari satu masalah</h2><p>Buka Peta masalah, pilih temuan yang ingin dibahas atau tambahkan masalah lain. Setelah itu, Anda dapat memilih kegiatan.</p>' + go(2, 'Buka peta masalah') + '</section>';
  let v = a.issues[sel];
  return `<section><h2>Kegiatan apa yang sesuai?</h2><label>Masalah yang ditangani<select onchange="sel=+this.value;show(11,false)">${a.issues.map((p, i) => `<option value="${i}" ${sel === i ? 'selected' : ''}>${esc(p.title)}</option>`).join('')}</select></label><p>Penyebab utama • ${val(v.root)} (${esc(v.confirmed)})</p><div class=hint>Kegiatan yang sesuai dengan penyebab masalah muncul lebih dulu. Biaya, waktu, jumlah orang dan target masih berupa contoh. Sesuaikan bersama pengelola setempat.</div><div class=fields>${['Batas biaya (Rp)', 'Batas waktu (hari)', 'Jumlah orang tersedia', 'Cari kegiatan atau sarana'].map((t, i) => input(t, 'limit[' + i + ']', limit[i], i === 3 ? 'text' : 'number')).join('')}</div><div class=row>${btn('Cari kegiatan', 'show(11,false)', 'primary')}${btn('Hapus pilihan', 'limit=Array(4).fill(&quot;&quot;);show(11,false)')}</div></section><div class="row title"><h2>Daftar solusi</h2>${btn('+ Susun kegiatan sendiri', 'createAction(-1)')}</div><div class="catalog">${
    library
      .map((p, j) => ({ p, j, match: Math.floor(j / 2) === +v.branch }))
      .filter(
        ({ p }) =>
          limit.slice(0, 3).every((l, i) => l === '' || p[i + 5] <= +l) &&
          p.join(' ').toLowerCase().includes(limit[3].toLowerCase()),
      )
      .sort((x, y) => +y.match - +x.match)
      .map(
        ({ p, j, match }) =>
          `<section><span class=pill>${match ? 'Terkait • ' : ''}${dims[Math.floor(j / 2)]}</span><h2>${p[0]}</h2><p>${p[1]}</p><b>${rup(p[5])} • ${p[6]} hari • ${p[7]} orang</b><p>${p[8]} • ${p[2]}<br>Usulan target • ${p[4]}</p>${btn('Buat rencana', 'createAction(' + j + ')', 'primary')}</section>`,
      )
      .join('') || '<section>Belum ada kegiatan yang sesuai. Coba ubah batas biaya, waktu atau jumlah orang.</section>'
  }</div>`;
}
function createAction(j) {
  area().actions.push(
    j < 0
      ? {
          ...buildAction(sel, 8),
          name: 'Program baru',
          action: '',
          cost: '',
          days: 1,
          people: 1,
          goal: '',
          target: '',
          tools: '',
          who: '',
          partner: '',
          audience: '',
          risk: '',
          prevent: '',
        }
      : buildAction(sel, j),
  );
  show(3);
  $('act' + (area().actions.length - 1)).scrollIntoView();
}
const endDate = (p) =>
  p.start && +p.days >= 1 && +p.days <= 3650
    ? new Date(Date.parse(p.start) + (+p.days - 1) * 86400000).toISOString().slice(0, 10)
    : '';
const fieldsPG = {
  name: 'Nama program',
  goal: 'Tujuan',
  audience: 'Sasaran',
  action: 'Langkah pelaksanaan',
  who: 'Penanggung jawab',
  partner: 'Mitra',
  start: 'Tanggal mulai',
  days: 'Lama kegiatan (hari)',
  cost: 'Biaya (Rp)',
  people: 'Jumlah orang',
  tools: 'Sarana',
  check: 'Tanggal pemeriksaan',
  risk: 'Risiko',
  prevent: 'Cara mengurangi risiko',
  target: 'Target',
  method: 'Cara mengukur hasil',
  result: 'Hasil pemeriksaan dan tindak lanjut',
};
function timeline() {
  let a = area(),
    p = a.actions,
    dates = p.flatMap((x) =>
      endDate(x) ? [Date.parse(x.start), Date.parse(endDate(x)) + 86400000] : [],
    ),
    lo = Math.min(...dates),
    span = Math.max(...dates) - lo,
    total = p.reduce((s, r) => s + Number(r.cost), 0);
  return `<section><h2>Jadwal dan rencana anggaran</h2><p>Total biaya • ${rup(total)} ${p.some((x) => x.cost === '') ? '(belum lengkap)' : ''} ${present(a.profile[12]) ? ' • Dana tersedia ' + rup(a.profile[12]) + (a.profile[12]>=total?' • Sisa dana ':' • Kekurangan dana ') + rup(Math.abs(+a.profile[12] - total)) : ''}</p>${table(
    ['Kegiatan', 'Mulai', 'Selesai', 'Jadwal', 'Biaya', 'Status'],
    p.map((x) => [
      val(x.name),
      tanggal(x.start),
      tanggal(endDate(x)),
      endDate(x)
        ? `<div class=gantt><i style="margin-left:${((Date.parse(x.start) - lo) * 100) / span}%;width:${(x.days * 86400000 * 100) / span}%"></i></div>`
        : '—',
      x.cost === '' ? '—' : rup(x.cost),
      esc(x.status),
    ]),
  )}</section>`;
}
function removeAction(i) {
  if (confirm('Hapus program ini?')) {
    area().actions.splice(i, 1);
    show(3);
  }
}
function actionsPage() {
  let a = area();
  return `<section><div class=row><h2>${a.actions.length} program</h2>${go(11, '+ Pilih solusi')}</div><p>Isi tanggal mulai dan lama kegiatan. Periksa bersama siapa yang bertugas, kapan hasilnya ditinjau, dan berapa biayanya.</p></section><div id="ringkasBiaya">${a.actions.length ? timeline() : ''}</div>${a.actions
    .map((p, i) => {
      let e = 'd.area.actions[' + i + ']',
        v = a.issues[p.id];
      return `<section class="actionform" oninput="refreshCosts()" id="act${i}"><h2>${val(p.name)}</h2><p>${val(v.title)} • ${val(v.root)} • ${esc(v.confirmed)}</p><div class=fields>${Object.entries(
        fieldsPG,
      )
        .map(([k, t]) =>
          input(
            t,
            e + '.' + k,
            p[k],
            ['cost', 'people', 'days'].includes(k)
              ? 'number'
              : ['start', 'check'].includes(k)
                ? 'date'
                : ['action', 'result', 'method', 'prevent'].includes(k)
                  ? 'area'
                  : 'text',
            k === 'days'
              ? 'max=3650 onblur="if(this.value<1||this.value>3650||!Number.isInteger(+this.value)){this.value=1;' +
                  e +
                  '.days=1;save()}"'
              : '',
          ),
        )
        .join(
          '',
        )}${selectBox('Status', e + '.status', p.status, states, 'show(3,false)')}<label>Apa yang akan diukur?<select onchange="${e}.m=+this.value;${e}.method=measures[+this.value][4];${e}.target='';show(3,false)">${measures.map((m, j) => `<option value=${j} ${j === p.m ? 'selected' : ''}>${m[1]}</option>`).join('')}</select></label></div><div class=row>${btn('Kembali ke ringkasan biaya', 'show(3)', 'primary')}${btn('Hapus aksi', 'removeAction(' + i + ')', 'link')}</div></section>`;
    })
    .join('')}${go(4, 'Buka evaluasi')}`;
}
function compareArea() {
  return `<section><h2>Nilai setiap bagian</h2><p>Gunakan waktu dan cara penilaian yang sama saat membandingkan wilayah. Tanda * berarti data belum lengkap.</p>${table(
    ['Wilayah', ...dims],
    list.map((x, i) => [
      btn(esc(x.name) + (x.demo ? ' (Contoh)' : ''), 'idx=' + i + ';show(0)', 'link'),
      ...statsArea(x.area).map((v) => val(v.score) + (v.count < v.need ? '*' : '')),
    ]),
  )}</section><section><h2>Simpan atau pindahkan data</h2><p>Data hanya tersimpan di peramban yang Anda gunakan. Untuk pindah perangkat, unduh cadangan lalu buka di perangkat tujuan. Wilayah lama tetap ada. Cadangan berisi catatan dan foto, jadi bagikan hanya kepada tim yang bertugas.</p><div class=row>${btn('Unduh cadangan wilayah ini', 'backup([d])', 'primary')}${btn('Unduh semua wilayah', 'backup(list)')}</div><label class="pickfile">Pilih berkas cadangan<input type=file accept=".json" onchange="restorePG(this)"></label></section>`;
}
function backup(xs) {
  let el = document.createElement('a');
  el.download = 'Cadangan-Plastic-Guardian-'+iso()+'.json';
  el.href = URL.createObjectURL(
    new Blob([JSON.stringify({ version: 4, locations: xs })], { type: 'application/json' }),
  );
  el.click();
  setTimeout(() => URL.revokeObjectURL(el.href), 3000);
}
async function restorePG(el) {
  try {
    let f = el.files[0];
    if (!f) return;
    if (f.size > 6000000) throw Error();
    let obj = JSON.parse(await f.text(), (k, v) => {
      if (
        ['__proto__', 'prototype', 'constructor'].includes(k) ||
        (k === 'photos' &&
          (!Array.isArray(v) ||
            v.some((z) => z && !/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(z))))
      )
        throw Error();
      return v;
    });
    if (obj.version !== 4 || !obj.locations?.length || !Array.isArray(obj.locations)) throw Error();
    let merged = list.slice();
    for (let x of obj.locations) {
    let a = x.area;
      if (
        !x.name ||
        typeof x.name !== 'string' ||
        !Array.isArray(x.q) ||
        !Array.isArray(x.evidence) ||
        !x.plans ||
        !Array.isArray(x.photos) ||
        !Array.isArray(x.weights) ||
        x.weights.length !== 6 ||
        x.q.length !== 5 ||
        !Array.isArray(x.history) ||
        !Array.isArray(x.metrics) ||
        x.metrics.length !== 20 ||
        x.metrics.some((r) => !Array.isArray(r) || r.length !== 3) ||
        x.history.some(
          (h) =>
            !h ||
            (h.metrics &&
              (!Array.isArray(h.metrics) || h.metrics.length !== 20 || !Array.isArray(h.weights))),
        ) ||
        (x.observations &&
          (!Array.isArray(x.observations) ||
            x.observations.some(
              (o) => typeof o.point !== 'string' || !Number.isInteger(o.correct),
            ))) ||
        !Array.isArray(a.profile) ||
        !Array.isArray(a.proof) ||
        !Array.isArray(a.ratings) ||
        a.ratings.length !== 40 ||
        a.ratings.some((r) => r !== null && (!Number.isInteger(r) || r < 1 || r > 7)) ||
        !Array.isArray(a.issues) ||
        !Array.isArray(a.actions) ||
        a.actions.some(
          (p) =>
            !Number.isInteger(p.id) ||
            !a.issues[p.id] ||
            !Number.isInteger(p.m) ||
            !measures[p.m] ||
            (p.start && !Number.isFinite(Date.parse(p.start))),
        ) ||
        a.issues.some(
          (v) =>
            typeof v.title !== 'string' ||
            !Array.isArray(v.chain) ||
            !Array.isArray(v.causes) ||
            !Number.isInteger(v.branch) ||
            v.branch < 0 ||
            v.branch > 7,
        ) ||
        (a.lead !== null && (!Number.isInteger(a.lead) || !a.issues[a.lead]))
      )
        throw Error();
      if(x.observations?.some(v=>typeof v.day!=='string'||typeof v.clock!=='string'||![0,1].includes(v.stage)||v.correct<0||!Number.isSafeInteger(v.total??20)||(v.total??20)<1||v.correct>(v.total??20)))throw Error();
      if (x.weights.some(v=>!Number.isFinite(+v)||+v<0||+v>100)||x.q.some(v=>v!==null&&![0,1,2].includes(v)))throw Error();
      if(Object.keys(x.plans).some(k=>!/^[0-5]$/.test(k)||!x.plans[k]))throw Error();
      if(a.issues.some(v=>[v.u,v.s,v.g].some(n=>n!==''&&(!Number.isInteger(+n)||+n<1||+n>5))))throw Error();
      let name = x.name,
        j = 1;
      while (merged.some((y) => y.name.toLowerCase() === x.name.toLowerCase()))
        x.name = name + ' (' + ++j + ')';
      setup(x);merged.push(x);
    }
    if (!confirm('Tambahkan ' + obj.locations.length + ' lokasi?')) return;
    if (!ok) throw Error();
    localStorage.pg26 = JSON.stringify(merged);
    idx = list.length;
    list = merged;
    show(0);
    toast('Salinan wilayah sudah tersimpan.');
  } catch {
    toast('Cadangan belum bisa dibuka. Pilih berkas dari situs ini dan periksa ruang penyimpanan.');
  } finally {
    el.value = '';
  }
}
function reportArea() {
  let a = area();
  return `${decisionSummary(a)}<section><h2>Profil wilayah</h2>${table(
    ['Profil', 'Data'],
    profile.map((t, i) => [t, val(a.profile[i])]),
  )}</section><section><h2>Hasil pemeriksaan wilayah</h2>${chartArea(a)}</section>${dims
    .map(
      (t, i) =>
        `<section><h3>${t}</h3>${table(
          ['Hal yang diperiksa', 'Kondisi', 'Bukti'],
          criteria
            .slice(i * 5, i * 5 + 5)
            .map(([r], j) => [r, rubric[a.ratings[i * 5 + j] - 1] || 'Belum diisi', val(a.proof[i * 5 + j])]),
        )}</section>`,
    )
    .join(
      '',
    )}<section><h2>Urutan prioritas</h2>${a.issues.length ? rankTable() : 'Belum ada temuan'}<p>Keputusan • ${val(a.issues[a.lead]?.title)} • ${val(a.whyPick)}</p></section>${a.issues.map((v) => `<section><h3>${val(v.title)}</h3>Bukti • ${val(v.evidence)}<p>Alasan penilaian • ${val(v.reason)}</p>Urutan penyebab • ${v.chain.filter(Boolean).map(val).join(' → ')||'Belum dicatat'}${fish(v)}Penyebab utama • ${val(v.root)} • ${val(v.confirmed)} • ${val(v.source)}</section>`).join('')}${a.actions.length ? timeline() : '<section>Belum ada aksi.</section>'}${a.actions
    .map(
      (p) =>
        `<section><h2>${val(p.name)}</h2><p>${val(a.issues[p.id].title)} • ${measures[p.m][1]}</p>${table(
          ['Rencana', 'Rincian'],
          Object.entries(fieldsPG).map(([k, t]) => [t, ['start','check'].includes(k)?tanggal(p[k]):val(p[k])]),
        )}</section>`,
    )
    .join(
      '',
    )}${penilaianPG(d,true)}${observations().length ? '<h2>Sampel pilah (opsional)</h2>'+recordTable(true) : ''}<section><h2>Catatan evaluasi</h2>${tanggal(d.date)} • ${val(d.note)}</section>${extraReport()}${d.history.length ? '<section><h2>Riwayat evaluasi</h2>'+archives()+'</section>' : ''}`;
}
function tanggal(value){
 if(!value)return '—';
 const t=new Date(value+'T00:00:00');
 return Number.isNaN(t.getTime())?val(value):t.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
}
function refreshCosts(){
 const slot=$('ringkasBiaya');
 if(slot)slot.innerHTML=timeline();
}
function nextStep(a){
 const unfilled=a.ratings.findIndex(v=>v===null), main=a.issues[a.lead],ready=a.actions.some(p=>p.who&&p.start&&p.target);
 const [label,help,action]=unfilled!==-1?['Lanjutkan pemeriksaan','Masih ada '+a.ratings.filter(v=>v===null).length+' pertanyaan yang belum dijawab.','dim='+Math.floor(unfilled/5)+';show(1)']:
 !a.issues.length?['Tinjau temuan','Bahas hasil pemeriksaan dengan warga dan petugas.','show(2)']:
 !main?['Pilih prioritas','Beri nilai pada setiap masalah lalu pilih yang paling perlu ditangani.','show(10)']:
 !main.root||main.confirmed!=='Disepakati'?['Periksa penyebab','Cocokkan dugaan penyebab utama dengan bukti dan keterangan petugas.','openIssue('+a.lead+')']:
 !a.actions.some(p=>p.id===a.lead)?['Pilih kegiatan','Cari kegiatan yang sesuai dengan penyebab utama.','show(11)']:
 !ready?['Lengkapi rencana','Tentukan penanggung jawab, tanggal mulai, dan target.','show(3)']:
 ['Catat hasil','Bandingkan hasil kegiatan dengan target yang disepakati.','show(4)'];
 return `<div class="startcard"><div><b>Langkah berikutnya</b><br>${help}</div>${btn(label,action,'primary')}</div>`;
}
function decisionSummary(a){
 const main=a.issues[a.lead],p=a.actions.filter(t=>t.id===a.lead);
 return `<section class="decision"><small>PLASTIC GUARDIAN • ${d.demo?'DATA CONTOH':'LAPORAN WILAYAH'}</small><h2>${esc(d.name)}</h2><p>Pendamping • ${val(d.fac)} &nbsp; Tanggal • ${tanggal(d.day)}</p><h3>Ringkasan keputusan</h3><p><b>Masalah utama</b><br>${main?val(main.title):'Tim belum memilih prioritas.'}</p>${main?`<p><b>Penyebab</b><br>${val(main.root)} • ${val(main.confirmed)}</p><p><b>Alasan dipilih</b><br>${val(a.whyPick)}</p>`:''}<p><b>Rencana untuk masalah utama</b></p>${p.length?p.map(t=>`<div class=item><b>${val(t.name)}</b> • ${val(t.status)}<br>${val(t.action)}<br>Penanggung jawab • ${val(t.who)}<br>Mulai • ${tanggal(t.start)} &nbsp; Target • ${val(t.target)}</div>`).join(''):'Belum ada kegiatan untuk masalah utama.'}<p>${a.ratings.filter(x=>x>=1&&x<=5).length} dari 40 pertanyaan sudah diberi nilai. Tanda — berarti belum ada data.</p></section>`
}
function guideArea(){
 const listGuide=[
 [9,'Kenali wilayah','Pilih Tambah wilayah. Tulis nama, pendamping, tanggal dan gambaran pengelolaan sampah. Desa A berisi data latihan.'],
 [1,'Periksa kondisi','Bahas delapan bagian dengan warga dan petugas. Catat jumlah yang diperiksa, waktu dan sumber informasi. Jangan menebak jika data belum ada.'],
 [2,'Telusuri masalah','Pilih temuan dari daftar atau tambahkan sendiri. Contohnya, warga sudah memilah tetapi sampah bercampur lagi saat diangkut. Tanyakan penyebabnya dan cek langsung ke petugas.'],
 [10,'Pilih masalah utama','Nilai setiap masalah dari 1 sampai 5 menurut seberapa mendesak, besar dampak, dan kemungkinan memburuk. Pilih satu masalah dan catat kesepakatan tim.'],
 [11,'Pilih kegiatan','Cari kegiatan sesuai anggaran, waktu dan jumlah petugas. Jika penyebabnya jadwal angkut yang sama, coba atur hari pengangkutan terpisah.'],
 [3,'Bagi tugas','Tetapkan siapa yang mengerjakan, kapan mulai, biaya dan tanda keberhasilannya. Ganti angka contoh dengan kesepakatan tim.'],
 [4,'Periksa hasil','Uji cara kerja mitra dengan dua kasus setara. Pilih ukuran hasil wilayah sesuai masalah. Isi indikator tambahan hanya jika diperlukan. Simpan ke riwayat sebelum mengisi hasil minggu berikutnya.'],
 [5,'Bagikan laporan','Baca ringkasan keputusan dan periksa kembali bukti. Pilih Cetak atau simpan PDF untuk membagikan laporan.'],
 [12,'Cadangkan data','Unduh salinan sebelum berganti perangkat atau membersihkan riwayat. Data tidak berpindah sendiri. Gunakan menu Data wilayah untuk membukanya kembali.']
 ];
 return '<section><h2>Dari kunjungan pertama sampai evaluasi</h2><p>Gunakan langkah ini saat mendampingi satu wilayah. Pilih tautan pada setiap langkah untuk membuka halamannya.</p>'+listGuide.map(([i,t,b],j)=>'<div class=item><h3>'+(j+1)+'. '+t+'</h3><p>'+b+'</p>'+jump(i,steps[i]+' →')+'</div>').join('')+'</section><section><h2>Alat bantu tambahan</h2><p>Jika kegiatan menyangkut cara warga memilah, coba latihan bergambar dan tentukan sendiri jumlah sampel yang sesuai.</p>'+jump(8,'Belajar memilah')+jump(7,'Sampel pilah (opsional)')+'<details class=boxed><summary>Bagaimana membaca nilai?</summary><p>Nilai kesiapan wilayah menggambarkan kondisi awal. Untuk setiap bagian, kurangi rata-rata nilai jawaban dengan 1 lalu kalikan 25. Nilai 1 menjadi 0 dan nilai 5 menjadi 100. Nilai rendah menunjukkan hal yang perlu diperiksa.</p><p>Nilai prioritas membantu memilih masalah yang perlu didahulukan. Capaian indikator tambahan menunjukkan seberapa dekat hasil kegiatan dengan target. Ketiganya menjawab pertanyaan berbeda.</p></details></section>';
}
function recheckLead(i) {
  let a = area();
  if (a.lead === i && !sumUSG(a.issues[i])) {
    a.lead = null;
    a.whyPick = '';
  }
  show(10, false);
}
