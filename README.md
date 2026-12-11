# Portofolio Carol Dupino Pereira

Website portofolio statis Carol Dupino Pereira, mahasiswa Sains Data di Institut Teknologi Sains Bandung (ITSB).

## Isi dan tampilan

- Pembuka editorial dengan nama besar dan foto transparan di depan tulisan.
- Latar krem, teks gelap, serta aksen oranye merah dan biru kobalt.
- Tentang, Keahlian, Mata Kuliah, Proyek, Sertifikat, dan Kontak.
- Keahlian: Microsoft Excel, Python, R / RStudio, Tableau, dan Microsoft Power BI.
- Empat bahasa: Indonesia, Inggris, Portugis, dan Tetun.
- Animasi huruf, cursor/parallax, kartu bergantian, typewriter, dan scroll reveal; menghormati reduced motion.
- Ikon SVG lokal; sumber dan lisensi logo tercantum di `assets/icons/ATTRIBUTION.txt`.

## Struktur kode aktif

- `index.html`: struktur dan konten halaman.
- `assets/css/style.css`: fondasi, komponen portofolio, dan animasi.
- `assets/css/editorial.css`: tema, tipografi, navigasi responsif, dan ikon.
- `assets/css/editorial-motion.css`: pembuka lingkaran, respons kursor, transisi buku, dan amplop surat.
- `assets/js/main.js`: terjemahan yang dipakai halaman dan kontrol menu/bahasa.
- `assets/js/editorial.js`: konfigurasi animasi (`CONFIG`), interaksi pembuka, dan menu aktif.
- `assets/css/certificate-folders.css`: tampilan folder kaca dan daftar dokumen responsif.
- `assets/js/certificate-folders.js`: label folder dalam empat bahasa; buka/tutup memakai elemen HTML `details`.
- `assets/certificates/`: arsip per penyedia: `kaggle` (7), `oracle` (3), `bisa-ai` (2), dan `lainnya` (3).
- `assets/js/logo-loop.js`: interaksi kanal kontak.
- `projects/intellecta/`: prototipe terpisah dengan CSS, JavaScript, dan modul analisis Python.

## Preview lokal

Gunakan Live Server di VS Code pada `index.html`, atau jalankan dari direktori project:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Buka `http://localhost:8000`. Tidak memerlukan build atau instalasi paket untuk website utama. Gunakan Ctrl+F5 setelah perubahan.

## Pembersihan kode

Kode Galaxy, navigasi gooey, globe, kartu profil lama, dan dependency Three.js telah dihapus karena tidak dipakai halaman saat ini. CSS komponen lama dan keyframe tanpa pemakai juga dibuang. Terjemahan disatukan ke satu dictionary per bahasa tanpa lapisan penimpaan konten lama.

Foto dan video sumber di `assets/images/` serta `assets/videos/` tetap merupakan arsip aset. Pembuka hanya memakai `carol-grayscale-cutout.png`; tidak memutar video. `DESIGN-DIRECTION.md` menyimpan riwayat desain, sehingga nama file lama di dokumen tersebut merupakan catatan historis.

## Pembuka editorial

Animasi pembuka mengacu pada rekaman pengguna tanggal 11 Desember 2026: nama berupa outline lalu terisi warna, reveal lingkaran, jejak kursor merah, huruf menjadi outline saat didekati, pergantian sampul secara horizontal, dan surat yang dilipat menjadi amplop dengan segel C. Implementasi memakai HTML/CSS/JavaScript dan aset lokal, bukan komponen React aslinya. Efeknya merupakan rekonstruksi dari perilaku yang terlihat dalam rekaman.

Pembuka singkat muncul sekali per sesi dan dapat dilewati dengan tombol, Escape, atau Tab. Reduced motion, tautan langsung ke section, dan `?capture=1` melewati splash. Empat catatan pribadi berganti otomatis, berhenti saat hover/fokus, tab tersembunyi, atau di luar viewport; tersedia tombol jeda dan buku berikutnya. Kartu mengarah ke bagian belajar, proyek, atau tentang. Surat memakai empat pesan dalam masing-masing bahasa. Segel adalah interaksi visual lokal; tombol buka menampilkan pesan berikutnya.

`?intro=1` memutar ulang splash untuk pratinjau. `?capture=1` menampilkan halaman stabil untuk pemeriksaan visual tanpa intro, autoplay buku, atau pengetikan bertahap. Preferensi reduced motion tetap menyediakan seluruh interaksi lewat tombol. Pengujian DOM memeriksa buku, jeda, empat bahasa, segel/buka kembali, pergantian bahasa saat melipat, dan tombol lewati splash. Sintaks JS/CSS, SVG, anchor dan aset lokal juga diperiksa. Pengujian HP fisik masih diperlukan.

## Folder sertifikat

Bagian sertifikat memakai empat folder yang dibuka dengan klik, Enter, atau Space. Isi folder tampil langsung tanpa carousel, tombol Next, atau autoplay. Tautan dokumen membuka aset asli pada tab baru. Tujuh dokumen Kaggle mencakup sertifikat Intro to Programming dan badge pencapaian; nama aslinya dipertahankan.

Tampilan diadaptasi dari referensi React Glass Folder Cards ke HTML/CSS/JavaScript agar tetap berjalan di GitHub Pages tanpa build. Panel kaca, lapisan kertas, dan animasi engsel memakai CSS; artwork memakai gradasi CSS. Tidak memerlukan React, shadcn, Tailwind, atau TypeScript. Preferensi reduced motion menonaktifkan transisi.

## Batasan Intellecta

Intellecta masih berupa prototipe. Modul Python memakai pandas, tetapi endpoint Flask `/upload` belum tersedia. Frontend mengarah ke `http://127.0.0.1:5000/upload`. GitHub Pages tidak menjalankan backend Python.

## Publikasi

Repository ditujukan untuk GitHub Pages di `https://caroldupinopereira-cmyk.github.io/carol-portfolio/`, dengan branch `main` dan folder root. Commit dan push diperlukan agar perubahan lokal tersedia untuk deployment. Versi query pada stylesheet dan script membantu membedakan cache antar revisi.

Jika alamat hosting berubah, perbarui canonical, metadata sosial, robots.txt, sitemap.xml, dan alamat absolut di 404.html.

## Verifikasi

Pembersihan diperiksa melalui sintaks JavaScript/CSS, referensi lokal dan anchor, kelengkapan serta kesamaan terjemahan, dan perbandingan aturan CSS pada ukuran desktop/tablet/HP beserta state menu. Pemeriksaan visual browser tetap perlu dilakukan; alat browser belum tersedia pada sesi terakhir. Tidak ada push atau publikasi otomatis.
