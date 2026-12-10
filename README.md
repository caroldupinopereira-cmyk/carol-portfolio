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
- `assets/js/main.js`: terjemahan yang dipakai halaman dan kontrol menu/bahasa.
- `assets/js/editorial.js`: konfigurasi animasi (`CONFIG`), interaksi pembuka, dan menu aktif.
- `assets/js/depth-carousel.js`: carousel sertifikat.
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

## Batasan Intellecta

Intellecta masih berupa prototipe. Modul Python memakai pandas, tetapi endpoint Flask `/upload` belum tersedia. Frontend mengarah ke `http://127.0.0.1:5000/upload`. GitHub Pages tidak menjalankan backend Python.

## Publikasi

Repository ditujukan untuk GitHub Pages di `https://caroldupinopereira-cmyk.github.io/carol-portfolio/`, dengan branch `main` dan folder root. Commit dan push diperlukan agar perubahan lokal tersedia untuk deployment. Versi query pada stylesheet dan script membantu membedakan cache antar revisi.

Jika alamat hosting berubah, perbarui canonical, metadata sosial, robots.txt, sitemap.xml, dan alamat absolut di 404.html.

## Verifikasi

Pembersihan diperiksa melalui sintaks JavaScript/CSS, referensi lokal dan anchor, kelengkapan serta kesamaan terjemahan, dan perbandingan aturan CSS pada ukuran desktop/tablet/HP beserta state menu. Pemeriksaan visual browser tetap perlu dilakukan; alat browser belum tersedia pada sesi terakhir. Tidak ada push atau publikasi otomatis.
