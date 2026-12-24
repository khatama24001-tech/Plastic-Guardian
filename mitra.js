// Evaluasi per wilayah. Hasil kerja pendamping dipisahkan dari hasil aksi di lokasi.
const unsurPG=['Masalah','Bukti','Penyebab','Kegiatan','Penanggung jawab','Jadwal','Biaya','Target','Cara memeriksa hasil'];
const ujiPG=[
 ['kasus','Kasus dan tanggal'],['waktu','Waktu total (menit)','number'],
 ['temuan','Masalah yang ditemukan dan buktinya'],['prioritas','Prioritas, alasan dan penilaian mitra'],
 ['mutu','Unsur rencana yang lengkap (0–9)','count'],['mudah','Kemudahan (1 sulit sampai 5 mudah)','scale'],
 ['mandiri','Cara menyelesaikan tugas',['Mandiri','Dengan bantuan','Belum selesai']],
 ['ulang','Bersedia memakai cara ini lagi?',['Ya','Belum yakin','Tidak']],['saran','Bantuan yang diperlukan atau saran']];
const hasilPG=[['jenis','Masalah dan kegiatan'],['indikator','Apa yang diukur?'],['satuan','Satuan'],['awal','Nilai awal','number'],['target','Target','number'],['akhir','Hasil pemeriksaan','number'],['arah','Arah target',['Minimal','Maksimal']],['sumber','Cara ukur, jumlah yang diamati dan bukti'],['cek','Tanggal cek dan penanggung jawab'],['lanjut','Keputusan dan tindak lanjut']];
function pgInput(key,label,type,v){
 const act='onchange="simpanPG(\''+key+'\',this)"';
 return '<label>'+label+(Array.isArray(type)?'<select '+act+'><option value="">Belum dinilai</option>'+type.map(a=>'<option '+(v===a?'selected':'')+'>'+a+'</option>').join('')+'</select>':'<input '+act+' value="'+esc(v)+'" '+(!type?'maxlength="320"':('type=number '+(type==='scale'?'min=1 max=5 step=1':type==='count'?'min=0 max=9 step=1':'min=0 step=any')))+'>')+'</label>';
}
function simpanPG(k,el){
 if(!el.checkValidity()){el.reportValidity();el.value=d.review?.[k]??'';return}
 d.review??={};d.review[k]=el.value.trim();save();
 $('ringkasPG').innerHTML=bacaPG(d.review);
}
function bacaPG(r={}){
 const out=[];
 if(present(r.awaktu)&&present(r.bwaktu)){
 const beda=+r.awaktu-r.bwaktu;
 out.push(beda===0?'Waktu sama.':'Dengan prototipe, tim '+fmt(Math.abs(beda))+' menit lebih '+(beda>0?'cepat.':'lama.'))}
 if(present(r.amutu)&&present(r.bmutu))out.push('Kelengkapan rencana dari '+fmt(r.amutu)+'/9 menjadi '+fmt(r.bmutu)+'/9.');
 if(r.bmandiri)out.push('Pelaksanaan dengan alat • '+esc(r.bmandiri));
 if(r.indikator&&r.satuan&&r.arah&&[r.awal,r.akhir,r.target].every(present)){
 const sel=+r.akhir-r.awal;
 out.push(esc(r.indikator)+' • '+fmt(r.awal)+' → '+fmt(r.akhir)+' '+esc(r.satuan)+' ('+(sel>0?'+':'')+fmt(sel)+' '+(r.satuan==='%'?'poin persentase':esc(r.satuan))+'). '+((r.arah==='Minimal'?+r.akhir>=+r.target:+r.akhir<=+r.target)?'Target tercapai.':'Target belum tercapai.'))}
 return out.join('<br>')||'Lengkapi data yang bisa dibandingkan. Isian kosong berarti belum dinilai.';
}
function penilaianPG(x,print=false){
 const r=x.review||{};
 function render(keys,items){
 const row=items.map(([k,l,t])=>[l,...keys.map(key=>r[key+k])]).filter(a=>a.slice(1).some(v=>v!==undefined&&v!==''));
 if(print)return row.length?'<div class=scrollTable><table><thead><tr><th>Ukuran</th>'+(keys.length===2?'<th>Cara biasa</th><th>Dengan prototipe</th>':'<th>Catatan</th>')+'</tr></thead><tbody>'+row.map(a=>'<tr>'+a.map(v=>'<td>'+(esc(v)||'—')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>Belum dinilai.</p>';
 return '<div class="grid pair">'+keys.map(key=>'<div>'+(key?'<h3>'+(key==='a'?'Cara biasa':'Dengan tiga prototipe')+'</h3>':'')+items.slice(0,key?items.length:5).map(([k,l,t])=>pgInput(key+k,l,t,r[key+k])).join('')+'</div>').join('')+(keys[0]===''?'<div>'+items.slice(5).map(([k,l,t])=>pgInput(k,l,t,r[k])).join('')+'</div>':'')+'</div>';
 }
 return '<section class=ulasan><h2>1. Manfaat bagi Plastic Guardian</h2>'+(print?'':'<p>Uji dua kasus setara. Bandingkan ketepatan temuan dan prioritas dengan bukti yang disepakati. Nilai waktu bersama mutu rencana.</p><details><summary>Sembilan unsur rencana</summary>'+unsurPG.join(', ')+'. Beri satu poin untuk setiap unsur yang jelas.</details>')+render(['a','b'],ujiPG)+'</section><section class=ulasan><h2>2. Hasil aksi di wilayah</h2>'+(print?'':'<p>Tentukan ukuran bersama warga dan petugas. Misalnya persentase perjalanan yang menjaga muatan tetap terpisah, keterisian tugas atau ketersediaan wadah. Bandingkan kondisi yang setara.</p>')+render([''],hasilPG)+'</section><div class=hint '+(print?'':'id=ringkasPG')+'>'+bacaPG(r)+'</div>';
}
