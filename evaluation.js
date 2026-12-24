// Data evaluasi, perhitungan, tampilan grafik, dokumentasi dan pengarsipan.
const present = (v) => v !== '' && v != null && Number.isFinite(+v),
  fmt = (v) => (present(v) ? Number(v).toLocaleString('id-ID', { maximumFractionDigits: 2 }) : '—');
function initEval(x) {
  if (x.metrics) return;
  x.weights = [...weights];
  x.metrics = measures.map((m, i) => [
    ...(i === 0 ? [x.before ?? '', x.after ?? ''] : x.demo ? demoResults[i] : ['', '']),
    m[3],
  ]);
  x.photos = ['', ''];
  if (x.demo && !x.history.length && !x.date && +x.before === 11 && +x.after === 17) {
    x.date = '2026-12-21';
    x.history = [
      ['2026-12-21', 1],
      ['2026-12-14', 0.66],
      ['2026-12-07', 0.33],
    ].map(([date, k]) => {
      let metrics = x.metrics.map(([a, b, t], i) => [
        a,
        +(a + (b - a) * k).toFixed([0, 1, 17, 18, 19].includes(i) ? 0 : 1),
        t,
      ]);
      return {
        date,
        metrics,
        before: 11,
        after: metrics[0][1],
        weights: [...weights],
        note: 'Contoh mingguan Desa A',
        photos: ['', ''],
      };
    });
  }
}
function limits(i, j) {
  let u = measures[i][2];
  return [
    u === '1–5' ? 1 : (i === 1 && j === 0) || (j === 2 && !measures[i][6]) ? 0.01 : 0,
    i === 1 && j !== 2 ? 1e12 : u === '%' ? 100 : u === '1–5' ? 5 : 1e12,
  ];
}
// Konversi jumlah benda menjadi persentase dan kg residu menjadi persentase pengurangan.
// Semua skor capaian dibatasi pada rentang 0–100.
function values(x, i) {
  let [a, b, t] = x.metrics[i],
    lower = measures[i][6];
  let val = (j) => {
    let v = [a, b, t][j],
      [min, max] = limits(i, j);
    return present(v) && v >= min && v <= max
      ? +v
      : null;
  };
  a = val(0);
  b = val(1);
  t = val(2);
  if (i === 1) {
    b = a == null || b == null ? null : (100 * (a - b)) / a;
    a = a == null ? null : 0;
  }
  let ratio = (v) =>
    v == null || t == null
      ? null
      : Math.min(100, Math.max(0, lower ? (v <= t ? 100 : (100 * t) / v) : (100 * v) / t));
  return { a, b, t, pre: ratio(a), post: ratio(b), full: [a, b, t].every(present) };
}
// Hitung rata-rata berbobot hanya pada aspek dengan data lengkap yang tersedia.
function calc(x) {
  let all = measures.map((m, i) => values(x, i)),
    groups = aspects.map((_, g) => {
      let z = all.filter((v, i) => v.full && measures[i][0] === g);
      return ['pre', 'post'].map((k) =>
        z.length ? z.reduce((a, b) => a + b[k], 0) / z.length : null,
      );
    });
  let total = groups.reduce((s, v, g) => s + (v[1] == null ? 0 : +x.weights[g]), 0);
  return {
    all,
    groups,
    filled: all.filter((v) => v.full).length,
    score: total ? groups.reduce((s, v, g) => s + v[1] * x.weights[g], 0) / total : null,
  };
}
function tag(v) {
  let a = v.post;
  return !v.full
    ? '<span class=pill style="background:#eef1ef;color:#55645c">Belum lengkap</span>'
    : a >= 100
      ? '<span class=pill>Tercapai</span>'
      : a >= 80
        ? '<span class="pill amber">Hampir tercapai</span>'
        : '<span class="pill red">Perlu tindakan</span>';
}
function radar(z) {
  let pt = (i, v) => [180 + v * Math.sin((i * Math.PI) / 3), 137 - v * Math.cos((i * Math.PI) / 3)],
    poly = (vs, c, fill) =>
      '<polygon points="' +
      vs.map((v, i) => pt(i, v)).join(' ') +
      '" stroke="' +
      c +
      '" stroke-width="1.6" fill="' +
      fill +
      '"/>';
  let svg = [25, 50, 75, 100]
    .map((v) =>
      poly(
        aspects.map(() => v),
        '#d8e5de',
        'none',
      ),
    )
    .join('');
  svg += aspects
    .map(
      (t, i) =>
        '<path stroke="#d8e5de" d="M180 137L' +
        pt(i, 100) +
        '"/><text x="' +
        pt(i, 111)[0] +
        '" y="' +
        (pt(i, 113)[1] + 4) +
        '" text-anchor="' +
        ([0, 3].includes(i) ? 'middle' : i < 3 ? 'start' : 'end') +
        '" fill="#294b42" font-size="12">' +
        t +
        '</text>',
    )
    .join('');
  let enough = z.groups.every((v) => v[1] != null);
  for (let j of [0, 1]) {
    let c = j ? '#087451' : '#d58729';
    if (enough)
      svg += poly(
        z.groups.map((v) => v[j]),
        c,
        c + '20',
      );
    svg += z.groups
      .map((v, i) =>
        v[j] == null
          ? ''
          : '<circle cx="' +
            pt(i, v[j])[0] +
            '" cy="' +
            pt(i, v[j])[1] +
            '" r="3.5" fill="' +
            c +
            '"/>',
      )
      .join('');
  }
  return (
    '<svg viewBox="0 0 360 272" style="display:block;width:100%;max-width:415px;margin:auto" role=img aria-label="Radar ketercapaian enam aspek">' +
    svg +
    '</svg><center><small style="color:#9c5d15">● Sebelum</small>　<small style="color:#087451">● Sesudah</small></center>' +
    (enough
      ? ''
      : '<small>Isi minimal satu indikator lengkap di tiap aspek untuk menyambungkan titik.</small>')
  );
}
function summary(x) {
  let z = calc(x);
  return (
    '<div class="grid pair"><section><div class=row><h2>Capaian indikator tambahan</h2><span class="pill ' +
    (!z.filled ? 'amber' : '') +
    '">' +
    (z.filled ? 'Sesuai isian' : 'Opsional') +
    '</span></div><div style="font-size:35px;color:#087451;font-weight:bold">' +
    fmt(z.score) +
    ' <small>/ 100</small></div><small>' +
    z.filled +
    ' indikator terukur • ' +
    z.all.filter((v) => v.full && v.post === 100).length +
    ' mencapai target</small>' +
    aspects
      .map(
        (t, g) =>
          '<div class=row style="margin-top:12px;font-size:14px"><b>' +
          t +
          ' · ' +
          x.weights[g] +
          '%</b><span>' +
          fmt(z.groups[g][1]) +
          '</span></div><progress max=100 value="' +
          (z.groups[g][1] || 0) +
          '"></progress>',
      )
      .join('') +
    '</section><section><h2>Capaian per aspek</h2><small>Persentase terhadap target, maksimum 100%</small>' +
    radar(z) +
    '</section></div>'
  );
}
let group = -1,
  trendID = 0;
function focus() {
  return area().actions.length ? [...new Set(area().actions.map((p) => p.m))] : focusSets[5];
}
function card(i) {
  let [g, t, u, , help, , low] = measures[i],
    v = values(d, i);
  return (
    '<article><div class=row><h3>' +
    t +
    '</h3><span id="tag' +
    i +
    '">' +
    tag(v) +
    '</span></div><p class=muted>' +
    help +
    '</p><div class=triple>' +
    ['Sebelum', 'Sesudah', low ? 'Batas maksimum' : 'Target minimum']
      .map((l, j) => {
        let [min, max] = limits(i, j);
        return (
          '<label>' +
          l +
          ' (' +
          (j < 2 && i === 1 ? 'kg' : u) +
          ')<input type=number min="' +
          min +
          '" max="' +
          max +
          '" step="' +
          'any' +
          '" value="' +
          esc(d.metrics[i][j]) +
          '" oninput="updateMetric(' +
          i +
          ',' +
          j +
          ',this)" onblur="this.reportValidity()"></label>'
        );
      })
      .join('') +
    '</div><small id="info' +
    i +
    '">' +
    metricInfo(i, v) +
    '</small>' +
    (i === 12 && area().actions.length
      ? '<br>' + btn('Hitung dari kegiatan yang selesai', 'syncTasks()', 'link')
      : '') +
    '</article>'
  );
}
function metricInfo(i, v) {
  return (
    (v.b == null ? 'Lengkapi pengamatan' : 'Hasil ' + fmt(v.b) + ' ' + measures[i][2]) +
    (v.full ? ' • Capaian ' + fmt(v.post) + '%' : '') +
    (v.full && v.post < 100 ? ' • ' + measures[i][5] : '')
  );
}
function updateMetric(i, j, el) {
  d.metrics[i][j] = el.validity.valid ? el.value : '';
  if (i === 0) {
    d.before = d.metrics[0][0];
    d.after = d.metrics[0][1];
  }
  save();
  let v = values(d, i);
  $('tag' + i).innerHTML = tag(v);
  $('info' + i).textContent = el.validity.valid
    ? metricInfo(i, v)
    : 'Nilai di luar rentang. Angka ini tidak dihitung.';
  $('summary').innerHTML = summary(d);
  $('tips').innerHTML = tips(d);
}
function syncTasks() {
  d.metrics[12][1] = +(
    (100 * area().actions.filter((p) => p.status === states[2]).length) /
    area().actions.length
  ).toFixed(2);
  save();
  show(4, false);
}
function tips(x) {
  if (!calc(x).filled) return "<p>Isi kondisi awal, hasil dan target untuk melihat saran perbaikan.</p>";
  let rows = calc(x)
    .all.map((v, i) => [i, v])
    .filter(([i, v]) => v.full && v.post < 100)
    .sort((a, b) => a[1].post - b[1].post);
  return rows.length
    ? rows
        .map(
          ([i, v]) =>
            '<div class=item><b>' +
            measures[i][1] +
            '</b> ' +
            tag(v) +
            '<div>' +
            measures[i][5] +
            '</div></div>',
        )
        .join('')
    : '<p>Semua hasil yang sudah diisi lengkap mencapai target.</p>';
}
function weightForm() {
  return (
    '<details class=boxed><summary>Atur bobot dan lihat cara menghitung</summary><p>Bobot dan target awal merupakan usulan. Sepakati nilainya bersama mitra. Total bobot harus 100%.</p><form onsubmit="applyWeights(event)"><div class=triple>' +
    aspects
      .map(
        (t, g) =>
          '<label>' +
          t +
          ' (%)<input required type=number min=0 max=100 id=w' +
          g +
          ' value=' +
          d.weights[g] +
          '></label>',
      )
      .join('') +
    '</div><button class=primary>Terapkan bobot</button></form><p class=muted>Jika hasil mencapai target, nilainya 100. Contoh, bila targetnya 80% dan hasilnya 60%, nilainya 75. Untuk biaya atau waktu yang dibatasi, semakin rendah hasilnya semakin baik. Pengurangan residu membandingkan berat sampah tersisa dengan berat awal.</p><p class=muted>Setiap bagian memakai rata-rata hasil yang lengkap. Bobot menentukan seberapa besar pengaruh bagian itu pada nilai keseluruhan. Data kosong tidak dihitung sebagai nol. Hijau berarti target tercapai, kuning mulai 80% hingga di bawah 100%, merah di bawah 80%. Bandingkan periode dengan indikator dan target yang sama.</p></details>'
  );
}
function applyWeights(e) {
  e.preventDefault();
  let w = aspects.map((_, i) => +$('w' + i).value);
  if (w.reduce((a, b) => a + b) !== 100) return toast('Total bobot harus tepat 100%.');
  d.weights = w;
  show(4, false);
  toast('Bobot lokasi diperbarui.');
}

function iso() {
  let t = new Date();
  return new Date(+t - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function asDate(s) {
  return /^\d{4}-\d\d-\d\d$/.test(s)
    ? s
    : /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)
      ? s
          .split('/')
          .reverse()
          .map((v) => v.padStart(2, '0'))
          .join('-')
      : '';
}
function trend() {
  let days = new Map();
  for (let h of [...d.history].reverse()) {
    let date = asDate(h.date);
    if (!date) continue;
    let v = h.metrics ? values(h, trendID).b : trendID === 0 && valid(h.after) ? h.after * 5 : null;
    if (v == null) continue;
    let t = new Date(date + 'T00:00Z');
    t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7));
    let k = t.toISOString().slice(0, 10);
    if (!days.has(k) || days.get(k).date <= date) days.set(k, { date, v });
  }
  let pts = [...days].sort().slice(-8),
    max = Math.max(1, ...pts.map((p) => p[1].v)),
    min = Math.min(0, ...pts.map((p) => p[1].v));
  return (
    '<p class=muted>Nilai sesudah terakhir per minggu, maksimal 8 minggu tersimpan. Tanggal menunjukkan hari Senin. Satuan ' +
    measures[trendID][2] +
    '.</p>' +
    (pts.length
      ? '<div style="overflow:auto"><div style="min-width:' +
        pts.length * 95 +
        'px;display:flex;gap:12px">' +
        pts
          .map(
            ([k, { v }]) =>
              '<div style="flex:1;text-align:center;font-size:13px"><b>' +
              fmt(v) +
              '</b><div style="height:95px;display:flex;align-items:end;justify-content:center"><div style="background:#168658;border-radius:6px 6px 0 0;width:50%;max-width:55px;height:' +
              Math.max(2, (100 * (v - min)) / (max - min)) +
              '%"></div></div>' +
              k +
              '</div>',
          )
          .join('') +
        '</div></div>'
      : '<p>Simpan hasil ke riwayat untuk melihat perubahan setiap minggu.</p>')
  );
}
function photoBlock(x, edit = false) {
  return (
    '<div class=fields>' +
    ['Sebelum', 'Sesudah']
      .map(
        (s, i) =>
          '<div><b>' +
          s +
          '</b>' +
          (edit
            ? '<label class=pickfile>Pilih foto<input type=file aria-label="Foto ' +
              s +
              '" accept="image/jpeg,image/png,image/webp" onchange="photo(this,' +
              i +
              ')"></label>'
            : '') +
          (x.photos?.[i]
            ? '<img style="width:100%;max-height:245px;object-fit:contain" alt="Foto ' +
              s +
              '" src="' +
              esc(x.photos[i]) +
              '">' +
              (edit ? btn('Lepas foto', 'removePic(' + i + ')', 'link') : '')
            : '') +
          '</div>',
      )
      .join('') +
    '</div>'
  );
}
let busy = false;
async function photo(el, i) {
  let f = el.files[0];
  if (!f || busy) return;
  busy = true;
  let x = d;
  try {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type) || f.size > 15000000) throw Error();
    let b = await createImageBitmap(f),
      c = document.createElement('canvas'),
      r = Math.min(1, 900 / Math.max(b.width, b.height));
    c.width = Math.max(1, b.width * r);
    c.height = Math.max(1, b.height * r);
    c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    b.close();
    let prev = x.photos[i];
    x.photos[i] = c.toDataURL('image/jpeg', 0.7);
    if (!trySave()) {
      x.photos[i] = prev;
      return;
    }
    if (x === d && n === 4) $('pics').innerHTML = photoBlock(d, true);
    toast('Foto sudah disimpan.');
  } catch {
    toast('Pilih JPG, PNG atau WebP maksimal 15 MB.');
  } finally {
    busy = false;
  }
}
function trySave() {
  try {
    if (!ok) throw Error();
    localStorage.pg26 = JSON.stringify(list);
    return true;
  } catch {
    toast('Penyimpanan tidak tersedia atau penuh. Simpan laporan PDF.');
    return false;
  }
}
function removePic(i) {
  d.photos[i] = '';
  save();
  $('pics').innerHTML = photoBlock(d, true);
}
function archiveEval() {
  if (busy) return toast('Tunggu sampai foto tersimpan.');
  if (!calc(d).filled && !Object.values(d.review||{}).some(Boolean)) return toast('Isi hasil evaluasi terlebih dahulu.');
  if (!d.date) {
    d.date = iso();
  }
  let item = JSON.parse(
    JSON.stringify({
      date: d.date,
      review:d.review||{},
      before: d.before,
      after: d.after,
      note: d.note || '',
      metrics: d.metrics,
      weights: d.weights,
      photos: d.photos,
    }),
  );
  if (JSON.stringify(d.history[0]) === JSON.stringify(item))
    return toast('Hasil ini sudah ada di riwayat.');
  d.history.unshift(item);
  if (!trySave()) {
    d.history.shift();
    return;
  }
  show(4, false);
  toast('Hasil tersimpan di riwayat.');
}
function rows(x) {
  return measures
    .map((m, i) => {
      let v = values(x, i);
      if (!v.full && x.metrics[i].slice(0, 2).every((a) => !present(a))) return '';
      return (
        '<div class=item><div class=row><b>' +
        m[1] +
        '</b>' +
        tag(v) +
        '</div>' +
        fmt(v.a) +
        ' → ' +
        fmt(v.b) +
        ' ' +
        m[2] +
        ' • Target ' +
        (m[6] ? '≤ ' : '≥ ') +
        fmt(v.t) +
        ' ' +
        m[2] +
        (i === 1 ? ' • ' + fmt(x.metrics[i][0]) + ' → ' + fmt(x.metrics[i][1]) + ' kg' : '') +
        '</div>'
      );
    })
    .join('');
}
function archives() {
  return (
    d.history
      .map(
        (h) =>
          '<details><summary>' +
          esc(h.date) +
          ' • ' +
          (h.metrics ? (calc(h).filled?'Indikator tambahan '+fmt(calc(h).score)+' / 100':'Evaluasi mitra dan wilayah') : score(h)) +
          '</summary>' +
          (h.review ? penilaianPG(h,true) : '') + (h.metrics ? rows(h) + photoBlock(h) : '') +
          '<p>' +
          esc(h.note) +
          '</p></details>',
      )
      .join('') || '<small>Belum ada arsip.</small>'
  );
}
function filters() {
  return (
    '<div class=filters>' +
    ['Sesuai rencana', ...aspects, 'Semua']
      .map((t, i) => btn(t, 'filterGroup(' + (i - 1) + ')', group === i - 1 ? 'active' : ''))
      .join('') +
    '</div><p class=muted>' +
    (group === -1
      ? area().actions.length
        ? 'Bagian ini mengikuti pilihan di Rencana aksi. Isi target angka sesuai kesepakatan tim.'
        : 'Ini contoh yang bisa diukur. Pilih ukuran keberhasilan saat menyusun rencana aksi.'
      : 'Isi indikator yang relevan. Kosongkan data yang belum diukur.') +
    '</p>' +
    (group === -1
      ? focus()
      : measures.map((m, i) => i).filter((i) => group === 6 || measures[i][0] === group)
    )
      .map(card)
      .join('')
  );
}
function filterGroup(i) {
  group = i;
  $('filters').innerHTML = filters();
}
function evaluation() {
  return (
    penilaianPG(d) + '<section><div class=row>'+btn('Simpan ke riwayat','archiveEval()','primary')+go(5,'Buka laporan','link')+'</div><p>Isian tersimpan di perangkat ini. Simpan ke riwayat sebelum mengganti kasus. Tanggal mengikuti kolom evaluasi di bawah atau hari ini bila kosong.</p></section><h2>Indikator tambahan (opsional)</h2><div class=hint><b>Apakah kegiatan sudah membantu?</b><p>Pilih hal yang ingin diukur. Isi angka sebelum dan sesudah kegiatan, lalu periksa target. Kosongkan bagian yang belum diukur.</p></div><div id=summary>' +
    summary(d) +
    '</div>' +
    weightForm() +
    '<h2>Hasil dan target</h2><div id=filters>' +
    filters() +
    '</div><section><h2>Saran perbaikan</h2><div id=tips>' +
    tips(d) +
    '</div></section><section><h2>Dokumentasi lapangan</h2><small>Foto tersimpan di perangkat ini dan akan muncul di laporan. Ukuran maksimal 15 MB per foto.</small><div id=pics>' +
    photoBlock(d, true) +
    '</div>' +
    field('Tanggal evaluasi', 'date', 'd', 'date') +
    '<br>' +
    field('Catatan dan tindak lanjut', 'note', 'd', 'area') +
    '<br><div class=row>' +
    btn('Simpan ke riwayat', 'archiveEval()', 'primary') +
    go(5, 'Buka laporan', 'link') +
    '</div><p class=muted>Jika tanggal dikosongkan, hasil disimpan dengan tanggal hari ini.</p></section><section><h2>Perubahan tiap minggu</h2><select aria-label="Indikator tren" onchange="trendID=+this.value;document.getElementById(\'trend\').innerHTML=trend()">' +
    measures
      .map(
        (m, i) =>
          '<option value=' + i + (i === trendID ? ' selected' : '') + '>' + m[1] + '</option>',
      )
      .join('') +
    '</select><div id=trend>' +
    trend() +
    '</div></section><section><h2>Riwayat evaluasi</h2>' +
    archives() +
    '</section>'
  );
}
