# Portofolio Carol Dupino Pereira

Website perkenalan pribadi Carol Dupino Pereira, mahasiswa semester 3 Program Studi Sains Data di Institut Teknologi Sains Bandung (ITSB).

Website ini menjadi ruang untuk memperkenalkan diri dan mendokumentasikan perjalanan belajar di bidang sains data, pemrograman, dan kecerdasan buatan.

## Isi website

- Profil singkat
- Hal-hal yang sedang dipelajari
- Sertifikat pembelajaran
- Informasi kontak
- Prototipe proyek Intellecta

## Struktur proyek

```text
.
├── index.html
├── assets/
│   ├── images/
│   └── certificates/
└── projects/
    └── intellecta/
        ├── index.html
        ├── css/
        ├── js/
        └── backend/
```

## Menjalankan secara lokal

Gunakan **Live Server** di Visual Studio Code: klik kanan `index.html`, lalu pilih **Open with Live Server**.

Alternatif dari terminal di folder project:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Buka `http://localhost:8000`. Tekan `Ctrl+C` untuk menghentikan server. Setelah pembaruan, gunakan `Ctrl+F5` di browser.

## Status

Portofolio ini masih dalam tahap pengembangan dan akan diperbarui mengikuti perjalanan belajar Carol.


## Tampilan dan perilaku

- Tema sinematik midnight, violet, dan emas; acuan di `DESIGN-DIRECTION.md`.
- Empat bahasa: Indonesia, Inggris, Portugis, dan Tetun.
- Latar video H.264: desktop 720p dan HP 480p (lebar hingga 700px).
- Video memakai poster sampai pengguna menekan putar jika Save Data atau reduced motion aktif.
- Pemutaran dijeda ketika pembuka keluar layar atau tab disembunyikan; jeda manual dipertahankan.
- Pratinjau sertifikat dan kartu kontak memakai aset lokal.

Video aktif ada di `assets/videos/hero-background-desktop.mp4` dan `hero-background-mobile.mp4`. File `hero-background.mp4` adalah sumber HEVC dan `hero-background-web.mp4` adalah konversi awal; keduanya tidak dimuat halaman utama.

## Batasan Intellecta

`projects/intellecta/` masih berupa prototipe. Modul Python memakai pandas, tetapi endpoint Flask `/upload` belum tersedia dalam repo. Antarmuka masih menunjuk `http://127.0.0.1:5000/upload`; bentuk respons frontend dan modul Python juga perlu diselaraskan. GitHub Pages hanya melayani file statis sehingga tidak menjalankan backend Python.

## Publikasi

Konfigurasi saat ini mengarah ke `https://caroldupinopereira-cmyk.github.io/carol-portfolio/`. Website utama tidak membutuhkan build. Untuk GitHub Pages berbasis branch, gunakan folder root repo yang berisi `index.html` dan `.nojekyll`.

Jika alamat hosting berubah, perbarui canonical, Open Graph, Twitter image, `robots.txt`, `sitemap.xml`, serta tautan absolut di `404.html`.

## Status verifikasi

Pemeriksaan statis meliputi sintaks JavaScript, kelengkapan referensi terjemahan, aset dan anchor lokal, serta decoding varian video. Logika kontrol video telah diperiksa dengan simulasi.

Pengujian visual desktop/HP masih tertunda: alat computer-use tidak dapat memastikan URL Chrome pada sesi pemeriksaan. Sebelum publikasi, periksa menu HP, empat bahasa, keterbacaan di adegan video terang, kontrol video, sertifikat, dan kontak di browser. Tautan eksternal belum diverifikasi secara daring. Tidak ada publikasi otomatis yang dilakukan dari sesi ini.

## Editorial landing preview

The opening uses Carol Dupino Pereira's full name and transparent portrait. The reference author/book layout is adapted to a learning notebook and journal; it does not claim published books. Existing portfolio content remains below.

- `index.html`: navigation, portrait/name composition, reading card and letter.
- `assets/css/editorial.css`: responsive layout, hover, focus and reduced-motion styles.
- `assets/js/editorial.js`: isolated cursor and scroll parallax, event-driven through requestAnimationFrame.
- `assets/images/learning-notebook.svg`: local vector notebook artwork.

Run `python -m http.server 8000 --bind 127.0.0.1` from this directory and open http://localhost:8000, or use VS Code Live Server. No build or package install is required. The former gooey navigation and cursor controller were removed from main.js to avoid competing handlers; the old gooey stylesheet is no longer loaded.

Verified: JavaScript syntax, local files and anchors, CSS parsing, and simulated scroll/cursor/reset/reduced-motion behavior. Visual browser verification remains pending.

Latest editorial revision: navigation uses HOME / ABOUT ME / CAROL / BOOKS / JOURNAL with a CONTACT pill. The book card is labeled The Latest Book / Also by Carol and remains explicitly a notebook cover concept. The letter links SEAL & SEND to the existing contact section. The role labels follow the requested editorial copy. PEREIRA is solid charcoal. Browser access was unavailable during final verification; desktop/mobile visual inspection remains pending.
