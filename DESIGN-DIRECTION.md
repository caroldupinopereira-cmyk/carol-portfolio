# Arah visual portofolio

> Dokumen ini menyimpan riwayat desain. Sebagian file dan fitur lama yang disebut di bawah telah dihapus pada pembersihan 8 Desember 2026. Daftar kode aktif dan cara preview ada di README.md.

## Tahap 1 — acuan dari video

Sumber: `assets/videos/hero-background.mp4`, dengan tinjauan cuplikan pada detik 2, 10, dan 22. Ini merupakan tinjauan sampel, bukan pemeriksaan setiap frame.

Video menampilkan karakter dan efek energi biru–ungu, cahaya keemasan, serta pemandangan pegunungan yang terang. Suasananya dramatis, fantasi, dan sinematik. Ada pita hitam di bagian atas dan bawah gambar sumber.

## Palet yang dipilih

Warna berikut merupakan interpretasi desain dari cuplikan video, bukan hasil pengukuran warna dominan.

| Peran | Warna | Pemakaian |
| --- | --- | --- |
| Midnight | `#080A12` | Latar utama dan transisi dari video |
| Deep indigo | `#121426` | Permukaan kartu dan bagian halaman |
| Violet | `#A78BFA` | Aksen utama, tautan, dan fokus keyboard |
| Antique gold | `#D8B477` | Tombol utama, penomoran, dan detail pilihan |
| Mist white | `#F2F0F7` | Judul dan teks utama |
| Muted lavender | `#B8B4C9` | Teks pendukung pada permukaan gelap |

## Tipografi dan komposisi

- Pertahankan Newsreader untuk judul agar terasa elegan dan DM Sans untuk isi agar mudah dibaca.
- Nama Carol dan identitas Sains Data harus jelas pada bagian pembuka.
- Berikan ruang pada video; kurangi globe, grid bergerak, dan partikel tambahan yang bersaing dengan adegan.
- Gunakan kartu indigo dengan garis tipis, sudut lembut, dan cahaya violet yang terbatas pada interaksi.
- Gunakan emas secara hemat untuk tindakan utama dan detail penting.
- Pertahankan isi portofolio dalam bahasa yang lugas; nuansa donghua diterapkan pada visual.

## Video dan keterbacaan

- Lapisan gelap lebih kuat di belakang teks dan tetap ada di seluruh area karena terang adegan berubah.
- Transisi bawah memudar ke midnight agar menyambung dengan bagian berikutnya.
- Hindari filter ungu yang terlalu kuat karena video sudah memiliki beragam warna.
- Pada tahap implementasi, tinjau pemotongan video dan pita hitam pada desktop serta HP. Jangan melakukan zoom besar sebelum memeriksa posisi karakter.
- Sediakan poster, kontrol jeda, dan perilaku untuk preferensi reduced motion.
- Verifikasi kontras teks pada adegan paling terang serta paling gelap di browser.

## Langkah berikutnya

Tahap 2 menerapkan arah ini pada bagian pembuka terlebih dahulu: komposisi teks dan foto, tombol, lapisan video, serta pengurangan dekorasi. Tahap 1 belum mengubah tampilan halaman.

## Status penerapan

- Tahap 2: bagian pembuka telah memakai palet baru, nama, bingkai foto sederhana, kontrol video empat bahasa, dan dukungan reduced motion untuk autoplay.
- Tahap 3: tema telah diterapkan pada profil, pembelajaran, proyek, sertifikat, kontak, navigasi, dan footer. Gambar sertifikat dan warna identitas platform tetap dipertahankan.
- Pemeriksaan statis: sintaks JavaScript, keseimbangan blok CSS, dan kontras warna teks utama terhadap permukaan kartu. Pemeriksaan visual browser desktop dan HP masih diperlukan.

- Tahap 5: pratinjau sertifikat ditampilkan utuh; kanal kontak memiliki label dan deskripsi yang terlihat serta tata letak responsif.
- Tahap 6: varian video 720p untuk desktop dan 480p untuk HP; sumber dimuat saat pemutaran diperlukan. Save Data dan reduced motion memakai poster hingga pengguna memilih putar. Video dijeda saat keluar viewport atau tab disembunyikan; jeda manual tetap dipertahankan.

- Revisi tipografi: Space Grotesk untuk judul dan Manrope untuk isi menggantikan Newsreader/DM Sans. Judul pembuka memakai bobot 700 tanpa italic, dengan skala yang disesuaikan di HP.

- Revisi palet terbaru: aksen emas diganti lavender dingin `#c4b5fd`, hover `#ddd6fe`; diterapkan pada tombol, navigasi, kartu profil depan/belakang, dan detail halaman. Bagian palet awal di atas merupakan riwayat arah desain.

- Nuansa per bagian: Tentang saya ungu gelap, Mata Kuliah biru malam dengan aksen biru es, Proyek indigo-violet, Sertifikat abu gelap-lavender, Kontak ungu yang lebih terang. Gradasi berbagi warna pada batas bagian agar Galaxy tetap menyambung.


## Revisi pembuka — 7 Desember 2026

Pembuka mengikuti referensi editorial pengguna: krem #f7f5f1, oranye merah #ff482d, nama lengkap Carol Dupino Pereira dalam tiga baris besar, dan foto jas yang diberikan pengguna. Foto asli disimpan sebagai assets/images/carol-suit.png; latar putih disatukan memakai CSS multiply. Video dan kartu lanyard diganti pada pembuka. Bagian lain tetap memakai tema sebelumnya. CSS revisi berada di assets/css/editorial.css. Referensi aset lokal telah diperiksa; tinjauan visual browser masih diperlukan.


### Pembersihan pembuka
Kode video, parallax portrait, SplitText judul, efek gooey, dan modul lanyard yang tidak digunakan dihapus. Aturan hero lama di style.css dibuang sehingga editorial.css menjadi sumber gaya pembuka. Ukuran nama disesuaikan agar tidak terpotong; foto memakai tampilan normal dengan latar putih asli, tanpa multiply. Aset video dan kartu lama tetap disimpan sebagai sumber, tidak dimuat halaman. Pemeriksaan sintaks JS, CSS, dan referensi lokal lolos; tampilan browser belum diverifikasi.


### Foto di depan nama
Foto pembuka memakai carol-suit-cutout.png dengan alpha transparan. Nama berada pada z-index 0 dan foto pada z-index 2 tanpa blend mode, sehingga tubuh menutupi huruf sementara area luar siluet tetap menampilkan nama. Di HP foto menumpuk 65px ke area nama. Foto sumber tetap disimpan.

### Interaksi kursor
Pembuka memakai parallax halus: foto bergerak hingga 16px horizontal/10px vertikal dengan rotasi maksimal 1,2 derajat; nama bergerak berlawanan. Gerakan kembali netral saat kursor keluar, jendela kehilangan fokus, ukuran berubah, atau tab disembunyikan. Efek hanya aktif pada pointer presisi, layar di atas 600px, dan tanpa preferensi reduced motion. Kartu proyek dan tombol kontak juga memiliki respons hover.

### Editorial layout refinement
The reference layout is personalized to Carol Dupino Pereira. Center CAROL navigation, reading notebook and journal letter replace the selected-project card. Landing styles are consolidated in editorial.css; isolated editorial.js handles cursor and scroll depth with reduced-motion and mobile guards. The earlier cursor/navigation implementation is removed from main.js. Existing portfolio sections and translations remain available below.


### Entrance and interactive motion
Added progressive Web Animations entrance for name lines, portrait image and side content; card tilt, badge rotation and magnetic contact hover. Entrance targets child elements so parent parallax transforms remain independent. Reduced motion cancels entrance and disables transforms; content stays visible without JavaScript. Source recording could not be decoded with available tools, so this is an interpretation, not a verified motion match. JS syntax, CSS parsing and simulated interactions passed; visual browser review is pending.


## Studi animasi dari rekaman — 11 Desember 2026

Rekaman 12,91 detik ditinjau melalui cuplikan berurutan tiap 0,25 detik. Perilaku terlihat: intro gelap dengan outline nama menjadi solid, reveal lingkaran, susunan elemen masuk, outline huruf mengikuti kedekatan kursor, sampul bergeser, surat diketik lalu dilipat menjadi amplop dan disegel. Rekaman tidak menunjukkan pembukaan isi buku. Implementasi menyesuaikan identitas Carol, empat catatan belajar, empat bahasa, dan segel C; tetap memakai situs statis tanpa React. Animasi dan ukuran merupakan rekonstruksi, bukan salinan sumber asli.


### Lensa kursor — 12 Desember 2026

Tinjauan tambahan melalui Video Understanding pada jendela 2,7–8,7 detik menunjukkan bahwa outline bersifat lokal berbentuk lingkaran, bukan penggantian satu huruf penuh. Pada detik sekitar 4,7 dan 7,0, area foto menampilkan guratan merah. Implementasi diperbarui memakai mask melingkar pada fill nama dan foto, outline siluet yang dipotong pada lingkaran yang sama, dan lapisan garis foto PNG transparan. Ukuran radius dan jeda mengikuti interpretasi rekaman; belum diverifikasi berdampingan dalam browser karena koneksi alat tidak tersedia saat revisi.


### Pembersihan aset — 12 Desember 2026

Aset video, foto sumber versi lama, kartu identitas, dan carousel sertifikat yang disebut dalam catatan historis di atas telah dihapus dari direktori aktif setelah audit referensi. Kode dan aset yang dipakai versi sekarang tercantum di README.md.
