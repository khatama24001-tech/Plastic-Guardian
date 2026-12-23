# Plastic Guardian 3.0

Peta Aksi Pemilahan Sampah • Kelompok 2A, Teknologi Industri Pertanian, Universitas Padjadjaran

## Buka di laptop

1. Ekstrak seluruh ZIP. Jangan membuka halaman dari dalam WinRAR.
2. Masuk ke folder yang berisi `index.html` dan `style.css`. Pertahankan letak folder `assets`.
3. Buka `index.html` di Chrome atau Edge. Aplikasi ini memakai HTML, CSS, dan JavaScript biasa. Tidak ada login, server aplikasi, atau instalasi paket untuk menjalankannya.
4. Mulai dari Desa A untuk latihan. Pilih **+ Lokasi baru** untuk catatan riil. Isi asesmen, buka peta masalah, buat tugas, lalu ukur hasil lewat Evaluasi.
5. Untuk menyimpan bukti, buka Laporan, pilih **Cetak / Simpan PDF**, lalu pilih Simpan sebagai PDF pada jendela cetak. Gunakan **Unduh teks** untuk ringkasan.

Untuk pengujian lewat localhost bila Python tersedia, buka terminal dari folder ini dan jalankan `python -m http.server 8000 --bind 127.0.0.1`. Kunjungi http://127.0.0.1:8000/ dan tekan Ctrl+C di terminal saat selesai.

## Edit di Visual Studio Code

Buka **File → Open Folder** dan pilih folder yang berisi `index.html`. Buat salinan sebelum mengedit. Simpan dengan Ctrl+S dan muat ulang browser dengan Ctrl+F5.

| Bagian | File | Letak perubahan |
|---|---|---|
| Judul tab dan nama aplikasi | index.html | Elemen title dan div dengan class logo |
| Warna dan ukuran | style.css | Variabel --green di body, .banner, .metric, @media |
| Isi asesmen | content.js | topics memuat topik, pertanyaan, masalah, rekomendasi, dan pelaksana |
| Data simulasi | content.js | demo dan demoResults khusus Desa A |
| Target dan bobot | content.js | measures dan weights. Bobot enam aspek berjumlah 100 |
| Ikon dan ilustrasi | icons.js, logo.svg, assets/desa.svg | Ubah SVG atau ganti aset sambil menjaga jalur pemanggilan |
| Penentuan prioritas | assessment.js | ranks, priority, addPlan dan tasks |
| Ringkasan | dashboard.js | overview, metric, chart |
| Perhitungan dan riwayat | evaluation.js | values, calc, trend, radar, archiveEval |
| Pencetakan dan panduan | reports.js | report, printReport, guide |
| Perpindahan menu dan penyimpanan | app.js | show, save, locationForm |
| Penerbitan | vercel.json dan .vercelignore | Konfigurasi dan daftar berkas yang dikecualikan dari unggahan CLI |

**Latihan edit.** Buka `content.js`, cari kalimat “Apakah label mudah dipahami?” dan ubah menjadi “Apakah warga bisa memilih wadah dari labelnya?”. Simpan, muat ulang, lalu periksa menu Asesmen. Pertahankan tanda petik dan koma. Untuk warna utama, cari `--green` pada `style.css`.

Urutan skrip di index.html penting. Setiap skrip berbagi fungsi dengan skrip lain. Biarkan app.js dimuat terakhir. Jangan ubah urutan indikator yang sudah dipakai pada lokasi tersimpan. Target awal yang diubah di kode berlaku untuk lokasi baru. Untuk lokasi lama, sesuaikan target pada menu Evaluasi.

## Publikasi dari Windows melalui Vercel

Siapkan akun Vercel dan [Node.js LTS](https://nodejs.org/). Buka folder hasil ekstraksi di VS Code. Pilih Terminal → New Terminal. Di Windows pilih **Command Prompt** untuk menjalankan perintah berikut.

1. Jalankan `node -v` dan `npm -v`. Jika belum dikenali, buka ulang VS Code setelah memasang Node.js.
2. Jalankan `npx vercel@latest login`. Jika diminta izin memasang Vercel CLI, pastikan paket bernama vercel. Selesaikan login di browser dengan akun yang akan memiliki proyek.
3. Pastikan `dir` menampilkan index.html dan vercel.json. Jalankan `npx vercel@latest --prod` saat siap memublikasikan.
4. Pilih akun atau tim yang benar. Untuk proyek baru pilih **No** saat ditanya apakah ingin menautkan ke proyek lama. Beri nama yang tersedia, misalnya plastic-guardian-tin-2a. Gunakan direktori saat ini `./`. Bila diminta preset, pilih **Other**. Biarkan perintah build kosong dan gunakan direktori akar sebagai keluaran. Tidak perlu database atau variabel lingkungan.
5. Buka URL produksi yang diberikan Vercel di jendela privat. Cek tampilan, buat lokasi percobaan, buka Evaluasi dan Laporan. Jika muncul permintaan akses, periksa pengaturan perlindungan deployment di proyek Vercel.
6. Untuk memperbarui situs, jalankan lagi `npx vercel@latest --prod` dari folder yang sama. Pertahankan folder lokal .vercel agar CLI mengenali proyek. Jangan membagikan folder tersebut.

Alternatif GitHub: buat repositori milikmu, masukkan isi folder proyek dengan index.html di akar repositori. Buka [Vercel New Project](https://vercel.com/new), impor repositori tersebut, pilih Other dan periksa direktori akar. Pilih Deploy. Gunakan salah satu alur agar tidak membuat dua proyek tanpa sengaja.

**Penting untuk QR.** Domain Vercel ditentukan setelah penerbitan. Kode QR lama masih menunjuk ke situs ChatGPT. Cetak QR baru hanya setelah URL Vercel final diuji. Mengedit salinan ini tidak memperbarui situs ChatGPT.

## Cara menjelaskan perhitungan

- Asesmen mengurutkan Tidak lebih dahulu, kemudian Sebagian. Jika sama, urutannya mengikuti daftar pertanyaan. Tim dapat mengubah prioritas.
- Ketepatan pemilahan memakai jumlah benar dari 20 benda × 5. Contoh simulasi 11 menjadi 17 berarti 55% menjadi 85%, naik 30 poin persentase.
- Pengurangan residu dihitung dari selisih berat awal dan akhir dibagi berat awal. Berat awal harus lebih dari nol.
- Capaian standar memakai hasil dibagi target. Untuk batas maksimum seperti biaya dan waktu, gunakan batas dibagi hasil bila hasil melampaui batas. Capaian dibatasi pada 0–100.
- Skor aspek merupakan rata-rata indikator lengkap di aspek itu. Skor program memakai rata-rata berbobot aspek yang terukur. Skor sementara harus dibaca bersama jumlah indikator yang sudah diisi.
- Sebelum mengganti hasil mingguan, pilih Arsipkan hasil. Gunakan tanggal yang berbeda dan bandingkan kondisi yang sepadan.

## Data dan keterbatasan

Data disimpan dengan localStorage di browser, termasuk foto yang telah diperkecil. Tidak ada sinkronisasi antarperangkat, antaralamat, atau antarpengguna. Berkas lokal, localhost, domain ChatGPT, dan domain Vercel mempunyai penyimpanan terpisah. Perilaku penyimpanan saat membuka file lokal dapat berbeda antarbrowser. Gunakan situs yang sama untuk pengamatan berulang. Ekspor laporan sebelum membersihkan browser. Simpan foto asli secara terpisah dengan izin yang sesuai.

Jangan meletakkan data lapangan pribadi, foto responden, kata sandi, atau token di folder yang diterbitkan. Angka Desa A hanya simulasi. Laporkan kontribusi kelompok dan penggunaan bantuan AI sesuai arahan dosen. Font DM Sans disertakan bersama lisensinya di assets/font-license.txt.

## Referensi penerbitan

- [Vercel CLI](https://vercel.com/docs/cli)
- [Login](https://vercel.com/docs/cli/login)
- [Publikasi](https://vercel.com/docs/cli/deploy)
- [Pengaturan build](https://vercel.com/docs/builds/configure-a-build)
