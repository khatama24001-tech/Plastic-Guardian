// Kondisi Tidak diurutkan sebelum Sebagian. Pengguna boleh memilih ulang prioritas.
const complete = (x) => x.q.every((v) => v != null);
const ranks = (x) =>
  [0, 1, 2, 3, 4].filter((i) => x.q[i] != null && x.q[i] < 2).sort((a, b) => x.q[a] - x.q[b]);
const plan = (i) => ({ action: topics[i][3], who: topics[i][4], when: '', check: '', state: 0 });
const priority = () => (ranks(d).includes(d.pick) ? d.pick : (ranks(d)[0] ?? 5));
const ids = () =>
  Object.keys(d.plans)
    .map(Number)
    .sort((a, b) => (b === priority()) - (a === priority()));
function addPlan(i, first = false) {
  if (first) d.pick = i;
  d.plans[i] ??= plan(i);
  show(3);
  $('task' + i)?.scrollIntoView({ block: 'center' });
}
const statusTag = (i) =>
  '<span class="pill ' + ['amber', 'blue', ''][i] + '">' + states[i] + '</span>';
function setQ(i, v) {
  d.q[i] = v;
  show(1, false);
}
function assess() {
  let count = d.q.filter((x) => x != null).length;
  return (
    '<section><div class=row><b>' +
    count +
    ' dari 5 aspek diperiksa</b>' +
    btn('Data wilayah', 'locationForm(true)', 'link') +
    '</div><progress value="' +
    count +
    '" max=5></progress>' +
    topics
      .slice(0, 5)
      .map(
        (t, i) =>
          '<div class=item><div class=row><div><small>0' +
          (i + 1) +
          ' • ' +
          t[0] +
          '</small><h3>' +
          t[1] +
          '</h3></div><div class=choice>' +
          opts
            .map((o, j) =>
              btn(
                o,
                'setQ(' + i + ',' + (d.q[i] === j ? 'null' : j) + ')',
                d.q[i] === j ? 'on' : '',
              ),
            )
            .join('') +
          '</div></div><input aria-label="Bukti ' +
          t[0] +
          '" placeholder="Catatan pengamatan (opsional)" value="' +
          esc(d.evidence[i]) +
          '" oninput="d.evidence[' +
          i +
          ']=this.value;save()"></div>',
      )
      .join('') +
    '<div class=row style="margin-top:18px"><small>Pilih ulang jawaban untuk membatalkannya.</small>' +
    go(2, 'Lihat peta masalah') +
    '</div></section>'
  );
}
function problems() {
  if (!complete(d))
    return '<section><p>Lengkapi lima aspek untuk menentukan prioritas.</p>' + go(1) + '</section>';
  let r = ranks(d);
  return (
    '<div class=hint>Jawaban Tidak didahulukan, lalu Sebagian. Jika nilainya sama, urutan mengikuti formulir. Tim bisa memilih prioritas lain.</div>' +
    [priority(), ...r.filter((i) => i !== priority())]
      .map(
        (i, j) =>
          '<article><div class=row><h2>' +
          topics[i][2] +
          '</h2><span class="pill ' +
          (j ? 'amber' : '') +
          '">' +
          (j ? opts[d.q[i]] : 'Prioritas utama') +
          '</span></div><p>' +
          esc(d.evidence[i] || '') +
          '</p><p>' +
          topics[i][3] +
          '</p><div class=row>' +
          btn(d.plans[i] ? 'Buka tugas' : 'Buat tugas', 'addPlan(' + i + ')', 'primary') +
          (j ? btn('Jadikan prioritas', 'addPlan(' + i + ',true)') : '') +
          '</div></article>',
      )
      .join('') +
    '<section><h3>Sudah terpenuhi</h3>' +
    topics
      .slice(0, 5)
      .filter((t, i) => d.q[i] === 2)
      .map((t) => t[0])
      .join(' • ')
      .replace(/^$/, 'Belum ada') +
    '</section>'
  );
}
function field(label, k, base = 'd', type = 'text') {
  let obj = base === 'd' ? d : d.plans[+base.match(/\d+/)[0]],
    v = esc(obj[k]);
  return (
    '<label>' +
    label +
    (type === 'area'
      ? '<textarea'
      : '<input type="' +
        type +
        '" value="' +
        v +
        '" ' +
        (type === 'number' ? 'min=0 max=100 step=any' : '')) +
    ' oninput="' +
    (type === 'number' ? "numberInput(this,'" + k + "')" : base + '.' + k + '=this.value;save()') +
    '">' +
    (type === 'area' ? v + '</textarea>' : '') +
    '</label>'
  );
}
function tasks() {
  let a = ids();
  return (
    (complete(d) && !a.includes(priority())
      ? '<div class="hint row">Usulan • ' +
        topics[priority()][2] +
        btn('Tambahkan tugas', 'addPlan(' + priority() + ')') +
        '</div>'
      : '') +
    a
      .map((i) => {
        let p = d.plans[i],
          base = 'd.plans[' + i + ']';
        return (
          '<article id=task' +
          i +
          '><div class=row><h2>' +
          topics[i][2] +
          '</h2>' +
          statusTag(p.state) +
          '</div><p class=muted>' +
          (d.q[i] === 2
            ? 'Aspek sudah terpenuhi. Periksa status tugas.'
            : i === priority()
              ? 'Prioritas utama'
              : 'Tugas pendukung') +
          '</p>' +
          field('Tindakan', 'action', base, 'area') +
          '<div class=fields>' +
          field('Penanggung jawab', 'who', base) +
          field('Mulai pelaksanaan', 'when', base) +
          field('Tanggal pemeriksaan', 'check', base) +
          '<label>Status kegiatan<select onchange="' +
          base +
          '.state=+this.value;show(3,false)">' +
          states
            .map(
              (s, j) =>
                '<option value=' + j + (j === p.state ? ' selected' : '') + '>' + s + '</option>',
            )
            .join('') +
          '</select></label></div>' +
          field('Hasil pemeriksaan atau kendala', 'note', base) +
          '</article>'
        );
      })
      .join('') +
    '<div class=row>' +
    go(complete(d) ? 2 : 1, complete(d) ? 'Pilih masalah lain' : 'Lengkapi pemeriksaan', '') +
    go(4, 'Lanjut ke evaluasi') +
    '</div>'
  );
}
