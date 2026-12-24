// Panduan asesmen formatif, bukan indeks resmi. Lima indikator per dimensi.
const dims = [
  'Literasi',
  'Perilaku',
  'Infrastruktur',
  'Operasional',
  'Kelembagaan',
  'Ekonomi',
  'Kebijakan',
  'Informasi',
];
const criteria = [
  'Warga mengenali sampah organik|Minta tiga contoh dari kegiatan dapur.',
  'Warga mengenali bahan daur ulang|Bandingkan jawaban dengan daftar penerimaan mitra.',
  'Warga mengenali residu|Uji dengan tisu kotor dan saset setempat.',
  'Warga memahami persiapan kemasan|Minta demonstrasi mengosongkan botol.',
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
  'Material tersalurkan ke mitra|Periksa catatan penimbangan atau penerimaan.',
  'Residu diserahkan ke layanan setempat|Konfirmasi penerima dan jadwal residu.',
  'Tugas memiliki penanggung jawab|Periksa pembagian tugas per titik.',
  'Petugas memahami peran|Minta petugas menjelaskan tanggung jawabnya.',
  'Koordinasi rutin berjalan|Periksa catatan rapat dan keputusan.',
  'Warga terlibat dalam perencanaan|Tanyakan siapa yang terwakili dalam musyawarah.',
  'Keluhan ditindaklanjuti|Telusuri laporan hingga penyelesaian.',
  'Anggaran menutup kebutuhan rutin|Bandingkan dana tersedia dengan kebutuhan operasi.',
  'Biaya kegiatan tercatat|Cocokkan bukti pengeluaran dengan buku kas.',
  'Ada pembiayaan lanjutan|Periksa komitmen dana untuk periode berikutnya.',
  'Nilai jual material diketahui|Cocokkan harga yang dicatat dengan mitra.',
  'Manfaat ekonomi dilaporkan|Periksa pembagian dan pelaporan hasil.',
  'Aturan pemilahan disepakati|Periksa kesepakatan warga dan pengelola.',
  'SOP pengumpulan tersedia|Periksa instruksi untuk tiap aliran sampah.',
  'SOP diterapkan saat bekerja|Amati pelaksanaan langkah kerja.',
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
  'Jumlah KK',
  'Karakteristik permukiman',
  'Timbulan (kg/hari)',
  'Jenis dominan',
  'Jumlah fasilitas',
  'Bank sampah / mitra',
  'TPS / TPS3R',
  'Alur dan jadwal angkut',
  'Dana tersedia (Rp)',
  'Pemangku kepentingan',
  'Sumber data dan dokumentasi',
];
// Kegiatan, metode, pelaksana, indikator, target usulan, biaya simulasi, hari, orang, sarana.
const library = [
  [
    'Pemetaan pengetahuan',
    'Uji contoh benda, bahas jawaban keliru, lalu ulangi tes.',
    'Fasilitator',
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
    'Kontaminasi maksimal 10%',
    750000,
    21,
    3,
    'Sekat kendaraan',
  ],
  [
    'Peta tanggung jawab',
    'Daftar tugas, sepakati satu PIC per tugas dan cek mingguan.',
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
    'Susun SOP ringkas',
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
    'Tinjau penerapan SOP',
    'Observasi proses, bahas penyimpangan dan revisi SOP bersama.',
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
    let a = x.area;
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
    title: 'Kendala • ' + criteria[ref][0],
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
  return `<section><div class=row><h2>${esc(d.name)}</h2>${btn('Ubah nama, fasilitator & tanggal', 'locationForm(true)')}</div><p>${val(d.fac)} • ${val(d.day)}</p><div class=fields>${profile.map((t, i) => input(t, 'd.area.profile[' + i + ']', area().profile[i], [2, 3, 4, 6, 8, 12].includes(i) ? 'number' : 'text')).join('')}</div><p>Kosongkan data yang belum diketahui. Catat sumber, periode, dan asumsi estimasi. Foto kondisi dapat disimpan di Evaluasi.</p>${go(1, 'Mulai asesmen')}</section>`;
}

function chartArea(a) {
  const s = statsArea(a),
    pt = (i, r) =>
      [145 + Math.sin((i * Math.PI) / 4) * r, 125 - Math.cos((i * Math.PI) / 4) * r].join(','),
    poly = (r) => s.map((v, i) => pt(i, r)).join(' ');
  return `<div class="duo"><svg viewBox="0 0 290 250" role=img aria-label="Profil kesiapan delapan dimensi">${[100, 75, 50, 25].map((r) => `<polygon points="${poly(r)}" stroke="#b4d6c6" fill="#eff8ed"/>`).join('')}${s.map((v, i) => `<line x1="145" y1="125" x2="${pt(i, 100).split(',')[0]}" y2="${pt(i, 100).split(',')[1]}" stroke="#b4d6c6"/><text x="${pt(i, 115).split(',')[0]}" y="${pt(i, 115).split(',')[1]}" text-anchor="middle" font-size="10" fill="#165643">${i + 1}</text>`).join('')}${s.every((v) => v.count) ? `<polygon points="${s.map((v, i) => pt(i, v.score)).join(' ')}" fill="#70c89777" stroke="#087655" stroke-width="2"/>` : '<text x="145" y="126" text-anchor="middle" font-size="11">Isi tiap dimensi</text>'}</svg><div>${s.map((v, i) => `<div class="stat"><span>${i + 1}. ${v.name}</span><progress max=100 value="${v.score || 0}"></progress><b>${val(v.score)}</b><small>${v.count}/${v.need}</small></div>`).join('')}</div></div><small>Indeks 0–100 = (rata-rata skor − 1) × 25. Angka kanan menunjukkan jumlah dinilai / relevan. Hasil sementara bila belum lengkap. Jawaban yang belum diketahui, kosong atau tidak relevan tidak masuk rata-rata.</small>`;
}
function home() {
  let a = area(),
    count = a.ratings.filter((v) => v !== null).length,
    top = a.issues[a.lead],
    next = count < 40 ? 1 : !a.issues.length ? 2 : !top ? 10 : !a.actions.length ? 11 : 3;
  return `<div class=banner><div><span class=pill>${d.demo ? 'SIMULASI • DATA CONTOH' : 'WILAYAH DAMPINGAN'}</span><h1>${esc(d.name)}</h1><p>${top ? 'Prioritas • ' + esc(top.title) : 'Dari bukti lapangan ke rencana aksi bersama.'}</p><div class=line style="flex-wrap:wrap">${go(next, ['', 'Lanjut asesmen', 'Tinjau temuan', 'Pantau aksi'][next] || steps[next])}${go(9, 'Profil wilayah', 'ghost')}</div></div></div><div class="grid indicators">${metric(1, 'Asesmen', count + ' / 40', 'Indikator dijawab', '', 1)}${metric(2, 'Masalah', a.issues.length, 'Tinjau akar penyebab', 'blue', 2)}${metric(3, 'Aksi selesai', a.actions.filter((p) => p.status === states[2]).length + ' / ' + a.actions.length, 'Jadwal dan anggaran', '', 3)}${metric(4, 'Evaluasi', calc(d).filled + ' / 20', 'Indikator lengkap', '', 4)}</div><section><div class=row><h2>Kesiapan wilayah</h2>${jump(12, 'Bandingkan wilayah →')}</div>${chartArea(a)}</section><section><div class=row><h2>Daftar prioritas</h2>${jump(10, 'Nilai USG →')}</div>${rankTable()}</section>${legacy()}`;
}
function legacy() {
  return d.q.some((v) => v != null) || ids().length
    ? `<section><details><summary>Arsip versi lama • 5 aspek & tugas</summary>${table(
        ['Aspek', 'Hasil', 'Bukti'],
        d.q.map((v, i) => [topics[i][0], opts[v] || '—', val(d.evidence[i])]),
      )}${ids()
        .map((i) => {
          const p = d.plans[i];
          return `<p>${[p.action, p.who, p.when, p.check, states[p.state], p.note].map(val).join(' • ')}</p>`;
        })
        .join(
          '',
        )}<small>Skala lama disimpan terpisah. Konfirmasi kembali temuan dengan instrumen baru.</small></details></section>`
    : '';
}
function testArea() {
  let a = area();
  return `<section><div class=row><h2>${a.ratings.filter((x) => x !== null).length} dari 40 dijawab</h2>${jump(9, 'Profil wilayah')}</div><div class="filters">${dims.map((t, i) => btn(t + ' ' + a.ratings.slice(i * 5, i * 5 + 5).filter((x) => x !== null).length + '/5', 'dim=' + i + ';show(1,false)', dim === i ? 'active' : '')).join('')}</div><div class=hint>Gunakan proporsi kasus yang memenuhi indikator pada sampel yang dicatat. 1 = 0%, 2 = 1–25%, 3 = 26–50%, 4 = 51–89%, 5 = 90–100% secara konsisten. Jika hanya satu pemeriksaan ya/tidak, gunakan 5 atau 1 dan catat keterbatasannya. Bulatkan persentase ke satuan terdekat.</div>${criteria
    .slice(dim * 5, dim * 5 + 5)
    .map(([t, b], j) => {
      let i = dim * 5 + j;
      return `<div class=item><h3>${i + 1}. ${t}</h3><p>${b}</p><div class=options>${rubric.map((o, k) => btn((k < 5 ? k + 1 + ' · ' : '') + o, 'rate(' + i + ',' + (k + 1) + ')', a.ratings[i] === k + 1 ? 'primary' : '')).join('')}</div>${input('Bukti • sumber, jumlah, periode atau alasan pengecualian', 'd.area.proof[' + i + ']', a.proof[i])}</div>`;
    })
    .join(
      '',
    )}<div class=row>${go(2, 'Tinjau masalah', 'link')}${dim < 7 ? btn('Berikutnya • ' + dims[dim + 1], 'dim++;show(1)', 'primary') : go(2)}</div><small>Klik kembali pilihan untuk membatalkan jawaban.</small></section>`;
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
    v.title = 'Perlu ditinjau • ' + criteria[ref][0];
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
  return `<section><div class=row><h2>Temuan untuk dibahas</h2>${btn('+ Temuan lain', 'makeIssue(-1)')}</div><p>Skor 1–3 memicu usulan pemeriksaan. Konfirmasi bukti dan tulis masalah dengan kalimat sendiri. Salinan temuan tetap tersimpan jika asesmen berubah.</p><details ${!a.issues.length ? 'open' : ''}><summary>${gaps.length} indikator perlu ditinjau • ${a.ratings.filter((v) => v === 6 || v === null).length} belum diketahui atau kosong</summary>${
    gaps
      .map(([i, r]) => {
        let k = a.issues.findIndex((u) => u.ref === i);
        return `<div class="item row"><div><b>${r}/5 • ${criteria[i][0]}</b><br>${val(a.proof[i])}</div>${k < 0 ? btn('Analisis', 'makeIssue(' + i + ')') : btn('Buka', 'openIssue(' + k + ')')}</div>`;
      })
      .join('') || go(1)
  }</details></section>${v ? `<section id=casepg><div class=row><h2>Analisis akar masalah</h2>${go(10, 'Prioritas USG')}</div><div class=options>${a.issues.map((p, i) => btn(esc(p.title), 'openIssue(' + i + ')', sel === i ? 'primary' : '')).join('')}</div>${input('Rumusan masalah', e + '.title', v.title)}${input('Bukti lapangan', e + '.evidence', v.evidence)}<h3>5 Whys</h3><p>Tanyakan mengapa pada jawaban sebelumnya. Berhenti bila bukti tidak cukup.</p>${[0, 1, 2, 3, 4].map((i) => input('Mengapa ' + (i + 1) + '?', e + '.chain[' + i + ']', v.chain[i])).join('')}<h3>Fishbone • kemungkinan penyebab</h3><div class=fields>${dims.map((t, i) => input(t, e + '.causes[' + i + ']', v.causes[i])).join('')}</div><div class=fields><label>Dimensi penyebab utama<select onchange="${e}.branch=+this.value;show(2,false)">${dims.map((t, i) => `<option value="${i}" ${+v.branch === i ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${input('Akar masalah', e + '.root', v.root)}${input('Sumber validasi dan tanggal', e + '.source', v.source)}${selectBox('Validasi mitra', e + '.confirmed', v.confirmed, ['Belum diuji', 'Disepakati', 'Perlu revisi'])}</div>${btn('Perbarui diagram', 'show(2,false)', 'link')}${fish(v)}<div class=row>${btn('Hapus temuan', 'delIssue()', 'link')}${go(10)}</div></section>` : ''}`;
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
    ? go(2, 'Buka peta masalah')
    : table(
        ['Masalah', 'U', 'S', 'G', 'Total', edit ? 'Pilih' : 'Status'],
        ranking().map(({ i, v, total }) => [
          esc(v.title) + (area().lead === i ? ' ★' : ''),
          ...[v.u, v.s, v.g, total].map(val),
          edit ? btn('Utamakan', 'setLead(' + i + ')') : esc(v.confirmed),
        ]),
      );
}
function setLead(i) {
  if (!sumUSG(area().issues[i])) return toast('Lengkapi tiga skor USG.');
  if (i !== area().lead) area().whyPick = '';
  area().lead = i;
  sel = i;
  show(10);
}
function usg() {
  let a = area();
  return `<section><h2>Urutan pembahasan</h2><p>U = urgensi penanganan, S = besarnya dampak, G = potensi memburuk. Nilai 1 rendah hingga 5 tinggi. Total U + S + G, maksimum 15. Skor sama berarti setara. Bintang menunjukkan prioritas pilihan tim. Tinjau kembali pilihan saat skor berubah.</p>${rankTable(true)}${a.lead !== null ? input('Alasan keputusan tim', 'd.area.whyPick', a.whyPick) + go(11, 'Pilih solusi') : ''}</section>${a.issues
    .map((v, i) => {
      let e = 'd.area.issues[' + i + ']';
      return `<section><div class=row><h2>${esc(v.title)}</h2>${btn('Periksa bukti', 'openIssue(' + i + ')', 'link')}</div><p>${val(v.root)} • ${esc(v.confirmed)}</p><div class=fields>${['Urgensi', 'Dampak', 'Potensi memburuk'].map((t, j) => selectBox(t, e + '.' + 'usg'[j], v['usg'[j]], ['', 1, 2, 3, 4, 5], 'recheckLead(' + i + ')')).join('')}${input('Alasan dan bukti skor', e + '.reason', v.reason)}</div></section>`;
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
  if (!a.issues.length) return '<section>' + go(2, 'Catat masalah terlebih dahulu') + '</section>';
  let v = a.issues[sel];
  return `<section><h2>Alternatif intervensi</h2><label>Masalah yang ditangani<select onchange="sel=+this.value;show(11,false)">${a.issues.map((p, i) => `<option value="${i}" ${sel === i ? 'selected' : ''}>${esc(p.title)}</option>`).join('')}</select></label><p>Akar masalah • ${val(v.root)} (${esc(v.confirmed)})</p><div class=hint>Saran mengikuti dimensi penyebab. Periksa kecocokan dengan mitra. Seluruh biaya, tenaga, durasi dan target adalah asumsi awal yang bisa diedit.</div><div class=fields>${['Maksimum biaya (Rp)', 'Maksimum hari', 'Jumlah orang tersedia', 'Cari kegiatan atau sarana'].map((t, i) => input(t, 'limit[' + i + ']', limit[i], i === 3 ? 'text' : 'number')).join('')}</div><div class=row>${btn('Terapkan filter', 'show(11,false)', 'primary')}${btn('Reset', 'limit=Array(4).fill(&quot;&quot;);show(11,false)')}</div></section><div class="row title"><h2>Daftar solusi</h2>${btn('+ Rencana mandiri', 'createAction(-1)')}</div><div class="catalog">${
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
      .join('') || '<section>Tidak ada pilihan. Longgarkan filter.</section>'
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
  days: 'Durasi (hari)',
  cost: 'Biaya (Rp)',
  people: 'Jumlah orang',
  tools: 'Sarana',
  check: 'Jadwal pemeriksaan',
  risk: 'Risiko',
  prevent: 'Mitigasi',
  target: 'Target',
  method: 'Metode evaluasi',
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
  return `<section><h2>Jadwal dan rencana anggaran</h2><p>Subtotal • ${rup(total)} ${p.some((x) => x.cost === '') ? '(belum lengkap)' : ''} ${present(a.profile[12]) ? ' • Dana ' + rup(a.profile[12]) + ' • Selisih ' + rup(+a.profile[12] - total) : ''}</p>${table(
    ['Program', 'Mulai', 'Selesai', 'Rentang', 'Biaya', 'Status'],
    p.map((x) => [
      val(x.name),
      val(x.start),
      val(endDate(x)),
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
  return `<section><div class=row><h2>${a.actions.length} program</h2>${go(11, '+ Pilih solusi')}</div><p>Tinjau draf bersama mitra. Setelah mengedit, klik Perbarui jadwal & biaya untuk menyegarkan ringkasan. Isi tanggal mulai untuk menyusun jadwal dan sesuaikan biaya dengan penawaran setempat.</p></section>${a.actions.length ? timeline() : ''}${a.actions
    .map((p, i) => {
      let e = 'd.area.actions[' + i + ']',
        v = a.issues[p.id];
      return `<section id="act${i}"><h2>${val(p.name)}</h2><p>${val(v.title)} • ${val(v.root)} • ${esc(v.confirmed)}</p><div class=fields>${Object.entries(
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
        )}${selectBox('Status', e + '.status', p.status, states, 'show(3,false)')}<label>Indikator fokus<select onchange="${e}.m=+this.value;${e}.method=measures[+this.value][4];${e}.target='';show(3,false)">${measures.map((m, j) => `<option value=${j} ${j === p.m ? 'selected' : ''}>${m[1]}</option>`).join('')}</select></label></div><div class=row>${btn('Perbarui jadwal & biaya', 'show(3)', 'primary')}${btn('Hapus aksi', 'removeAction(' + i + ')', 'link')}</div></section>`;
    })
    .join('')}${go(4, 'Buka evaluasi')}`;
}
function compareArea() {
  return `<section><h2>Indeks per dimensi</h2><p>Bandingkan hanya wilayah dengan periode, kriteria dan cakupan yang setara. Tanda * berarti data belum lengkap. Simulasi dipisahkan dengan label.</p>${table(
    ['Wilayah', ...dims],
    list.map((x, i) => [
      btn(esc(x.name) + (x.demo ? ' (Demo)' : ''), 'idx=' + i + ';show(0)', 'link'),
      ...statsArea(x.area).map((v) => val(v.score) + (v.count < v.need ? '*' : '')),
    ]),
  )}</section><section><h2>Cadangan dan pertukaran data</h2><p>File JSON menyertakan bukti dan foto. Bagikan hanya kepada anggota yang berwenang. Impor menambah salinan wilayah tanpa menimpa data lokal.</p><div class=row>${btn('Ekspor lokasi aktif', 'backup([d])', 'primary')}${btn('Ekspor semua', 'backup(list)')}</div><label>Impor JSON Plastic Guardian<input type=file accept=".json" onchange="restorePG(this)"></label></section>`;
}
function backup(xs) {
  let el = document.createElement('a');
  el.download = 'PG-Wilayah.json';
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
      let name = x.name,
        j = 1;
      while (merged.some((y) => y.name.toLowerCase() === x.name.toLowerCase()))
        x.name = name + ' (' + ++j + ')';
      merged.push(x);
    }
    if (!confirm('Tambahkan ' + obj.locations.length + ' lokasi?')) return;
    if (!ok) throw Error();
    localStorage.pg26 = JSON.stringify(merged);
    idx = list.length;
    list = merged;
    show(0);
    toast('Salinan ditambahkan');
  } catch {
    toast('Impor gagal. Periksa format atau ruang browser.');
  } finally {
    el.value = '';
  }
}
function reportArea() {
  let a = area();
  return `<section><small>PLASTIC GUARDIAN • ${d.demo ? 'SIMULASI' : 'WILAYAH DAMPINGAN'}</small><h2>${val(d.name)}</h2><p>${val(d.fac)} • ${val(d.day)}</p>${table(
    ['Profil', 'Data'],
    profile.map((t, i) => [t, val(a.profile[i])]),
  )}</section><section><h2>Diagnosis awal</h2>${chartArea(a)}</section>${dims
    .map(
      (t, i) =>
        `<section><h3>${t}</h3>${table(
          ['Indikator', 'Kondisi', 'Bukti'],
          criteria
            .slice(i * 5, i * 5 + 5)
            .map(([r], j) => [r, rubric[a.ratings[i * 5 + j] - 1] || '—', val(a.proof[i * 5 + j])]),
        )}</section>`,
    )
    .join(
      '',
    )}<section><h2>Prioritas USG</h2>${a.issues.length ? rankTable() : 'Belum ada temuan'}<p>Keputusan • ${val(a.issues[a.lead]?.title)} • ${val(a.whyPick)}</p></section>${a.issues.map((v) => `<section><h3>${val(v.title)}</h3>Bukti • ${val(v.evidence)}<p>Alasan USG • ${val(v.reason)}</p>5 Whys • ${v.chain.filter(Boolean).map(val).join(' → ')}${fish(v)}Akar • ${val(v.root)} • ${val(v.confirmed)} • ${val(v.source)}</section>`).join('')}${a.actions.length ? timeline() : '<section>Belum ada aksi.</section>'}${a.actions
    .map(
      (p) =>
        `<section><h2>${val(p.name)}</h2><p>${val(a.issues[p.id].title)} • ${measures[p.m][1]}</p>${table(
          ['Rencana', 'Rincian'],
          Object.entries(fieldsPG).map(([k, t]) => [t, val(p[k])]),
        )}</section>`,
    )
    .join(
      '',
    )}${observations().length ? recordTable(true) : ''}<section>Catatan evaluasi • ${val(d.note)}</section>${extraReport()}${d.history.length ? archives() : ''}`;
}
function guideArea() {
  return (
    '<section><h2>Panduan fasilitator</h2>' +
    [
      [9, 'Buat lokasi baru. Sepakati batas wilayah, periode dan sampel.'],
      [1, 'Periksa delapan dimensi. Tulis sumber bukti, tandai kekosongan data.'],
      [2, 'Konfirmasi temuan dengan warga dan petugas. Uji dugaan akar penyebab.'],
      [10, 'Nilai USG bersama mitra, pilih prioritas dan jelaskan alasannya.'],
      [11, 'Pilih alternatif sesuai sumber daya dan bukti.'],
      [3, 'Sesuaikan draf biaya, target, risiko, penanggung jawab dan jadwal.'],
      [
        4,
        'Isi target angka sesuai kesepakatan dan catat hasil aktual. Skor program berbeda dari indeks kesiapan.',
      ],
      [5, 'Cetak laporan, periksa penanda simulasi dan data yang belum lengkap.'],
      [12, 'Ekspor cadangan sebelum membersihkan browser. Data tidak tersinkron otomatis.'],
    ]
      .map(([i, t]) => '<div class=item>' + jump(i, steps[i]) + '<p>' + t + '</p></div>')
      .join('') +
    '<p>Instrumen dan skala ini merupakan rancangan awal untuk diuji bersama mitra. Edukasi dan Uji harian dipakai bila sesuai dengan program.</p></section>'
  );
}

function recheckLead(i) {
  let a = area();
  if (a.lead === i && !sumUSG(a.issues[i])) {
    a.lead = null;
    a.whyPick = '';
  }
  show(10, false);
}
