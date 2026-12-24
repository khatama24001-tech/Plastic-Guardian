// Inisialisasi, penyimpanan lokal, pemilihan lokasi dan navigasi.
const $ = (id) => document.getElementById(id);
const esc = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const btn = (t, a, c = '', i) =>
    '<button type="button" class="' +
    c +
    '" onclick="' +
    a +
    '">' +
    (i == null ? '' : icon(i)) +
    t +
    '</button>',
  go = (n, t = steps[n], c = 'primary') => btn(t, 'show(' + n + ')', c);
let list,
  idx = 0,
  d,
  n = 0,
  ok = true,
  timer;
function migrate(x) {
  if (x.plans) return x;
  x.plans = {};
  x.history = [];
  x.evidence = Array(5).fill('');
  let i = ranks(x).includes(x.pick) ? x.pick : (ranks(x)[0] ?? 5);
  if (complete(x) || x.action || x.who) {
    x.plans[i] = {
      ...plan(i),
      ...Object.fromEntries(
        ['action', 'who', 'when', 'check'].filter((k) => x[k] != null).map((k) => [k, x[k]]),
      ),
      state: x.demo ? 2 : Math.max(0, states.indexOf(x.state)),
    };
  }
  if (x.state && !states.includes(x.state)) x.note = [x.state, x.note].filter(Boolean).join(' • ');
  return x;
}
try {
  let raw = JSON.parse(localStorage.pg26 || 'null');
  list = (raw?.length ? raw : [demo]).map(migrate);
  idx = Math.max(0, Math.min(parseInt(localStorage.pgIndex, 10) || 0, list.length - 1));
} catch {
  ok = false;
  list = [migrate(demo)];
}
function save() {
  if (ok)
    try {
      localStorage.pg26 = JSON.stringify(list);
      localStorage.pgIndex = idx;
    } catch {
      ok = false;
    }
  $('peringatan').hidden = ok;
  $('storage').innerHTML = ok
    ? icon(10) + ' Tersimpan di perangkat ini'
    : 'Data belum tersimpan. Unduh cadangan di menu Data wilayah.';
}
function toast(t) {
  $('notice').textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => ($('notice').textContent = ''), 2800);
}
function locationForm(edit = false) {
  $('modal').innerHTML =
    '<form id="form"><h2>' +
    (edit ? 'Data wilayah' : 'Tambah wilayah') +
    '</h2><label>Nama wilayah<input id="loc" maxlength="70" required placeholder="Misalnya, Desa Sukamaju" value="' +
    (edit ? esc(d.name) : '') +
    '"></label><label>Pendamping<input id="fac" maxlength="70" value="' +
    (edit ? esc(d.fac) : '') +
    '"></label><label>Tanggal pengamatan<input id="day" type="date" value="' +
    (edit ? esc(d.day) : '') +
    '"></label><div class=row>' +
    btn('Batal', '$(&quot;modal&quot;).close()') +
    '<button class=primary>' +
    (edit ? 'Simpan' : 'Lanjut ke profil') +
    '</button></div></form>';
  $('form').onsubmit = (e) => {
    e.preventDefault();
    let name = $('loc').value.trim();
    if (
      !name ||
      list.some((x, i) => (!edit || i !== idx) && x.name.toLowerCase() === name.toLowerCase())
    ) {
      $('loc').setCustomValidity('Masukkan nama wilayah yang belum dipakai.');
      $('loc').reportValidity();
      return;
    }
    let x = { name, fac: $('fac').value.trim(), day: $('day').value };
    if (edit) Object.assign(d, x);
    else idx = list.push(migrate({ ...x, q: Array(5).fill(null) })) - 1;
    $('modal').close();
    show(edit ? n : 9);
  };
  $('loc').oninput = () => $('loc').setCustomValidity('');
  $('modal').showModal();
}
steps.push('Sampel pilah (opsional)', 'Belajar memilah');
steps.push('Profil wilayah', 'Pilih prioritas', 'Solusi', 'Data wilayah');
const menuOrder = [0, 9, 1, 2, 10, 11, 3, 4, 5, 12, 7, 8, 6];
list.forEach(setup);
function show(i, top = true) {
  if (i !== n) group = -1;
  n = i;
  let changed = d !== list[idx];
  d = list[idx];
  setup(d);
  d.area.issues.forEach((v) => (v.causes ??= []));
  if (changed) {
    dim = 0;
    sel = d.area.lead ?? 0;
    limit = ['', '', '', ''];
    answers = [];
    group = -1;
  }
  if (i === 11 && d.area.lead !== null && top) sel = d.area.lead;
  if (!d.area.issues[sel]) sel = 0;
  initEval(d);
  save();
  $('mobileNav').innerHTML = menuOrder
    .map((j) => '<option value=' + j + (n === j ? ' selected' : '') + '>' + steps[j] + '</option>')
    .join('');
  $('nav').innerHTML = menuOrder
    .map(
      (j) =>
        ([9, 11, 12, 7].includes(j)
          ? '<div class=navpart>' +
            { 9: 'KENALI MASALAH', 11: 'SUSUN LANGKAH', 12: 'KELOLA DATA', 7: 'ALAT BANTU' }[j] +
            '</div>'
          : '') +
        btn(
          steps[j],
          'show(' + j + ')',
          n === j ? 'active' : '',
          [0, 1, 2, 3, 4, 5, 6, 11, 12, 8, 1, 12, 2][j],
        ),
    )
    .join('');
  $('crumb').textContent = steps[n];
  $('controls').innerHTML =
    icon(8) +
    '<select aria-label="Pilih wilayah" onchange="idx=+this.value;show(0)">' +
    list
      .map(
        (x, j) =>
          '<option value=' +
          j +
          (idx === j ? ' selected' : '') +
          '>' +
          esc(x.name) +
          (x.demo ? ' • Contoh' : '') +
          '</option>',
      )
      .join('') +
    '</select>' +
    btn('Tambah wilayah', 'locationForm()', 'primary', 7);
  $('page').innerHTML =
    (n
      ? '<div class=title><h1>' +
        [
          '',
          'Periksa kondisi wilayah',
          'Peta masalah',
          'Rencana aksi',
          'Evaluasi mitra dan wilayah',
          'Laporan wilayah',
          'Panduan penggunaan',
          'Sampel pilah (opsional)',
          'Belajar memilah',
          'Profil wilayah',
          'Pilih prioritas',
          'Pilih solusi',
          'Bandingkan wilayah dan simpan data',
        ][n] +
        '</h1><p style="overflow-wrap:anywhere">' +
        esc(d.name) +
        (d.demo ? ' • Data contoh' : '') +
        '</p></div>'
      : '') +
    [
      home,
      testArea,
      diagnosis,
      actionsPage,
      evaluation,
      reports,
      guideArea,
      daily,
      education,
      region,
      usg,
      solutions,
      compareArea,
    ][n]();
  if (top) {
    window.scrollTo(0, 0);
    $('nav').querySelector('.active').scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }
}
show(0);
