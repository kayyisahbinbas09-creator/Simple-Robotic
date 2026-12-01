# simplerobotic — Starter Project

Ini adalah **starter scaffold**, bukan salinan website simplerobotic yang sudah ada. File ini dibuat karena file website sebelumnya belum tersedia di percakapan ini.

## Isi
- `index.html` — struktur halaman dan placeholder konten
- `style.css` — styling responsif awal
- `script.js` — navigasi mobile, pencarian materi, loading screen, dan tombol kembali ke atas
- `assets/` — folder untuk aset asli

## Cara menggunakan
1. Ekstrak ZIP ini.
2. Upload folder/file ini ke Claude bersama aset asli simplerobotic (logo, Kiyyo, poster, font, foto/screenshot, video/link, dan materi).
3. Minta Claude **mengembangkan starter ini menjadi website final**, bukan menganggap placeholder sebagai aset final.
4. Sebelum mengganti atau menghapus konten, Claude harus mempertahankan keputusan desain dan struktur yang sudah disepakati.

## Instruksi penting untuk Claude
- Gunakan HTML, CSS, dan JavaScript biasa (Vanilla JS), tanpa React/Vue/framework.
- Seluruh UI dan materi berbahasa Indonesia. Hero headline tetap: “Start Your Robotics Journey Here!”
- Pertahankan palet: Citrus Zest `#FFA62B`, Sea Breeze `#86C5FF`, Amalfi Tile `#2E5AA7`, Cream Gelato `#F8E6A0`, putih, navy `#17243A`, abu muda `#F5F7FA`.
- Ganti placeholder Kiyyo dan poster dengan aset asli dari user. Jangan mendesain ulang Kiyyo.
- Enam tutorial: Robot Dasar, Robot Bluetooth, Hand Gesture AI, Line Follower, Robot Transporter, Smart Parking AI.
- Robot Bluetooth, Hand Gesture AI, dan Line Follower memakai bentuk robot dasar yang sama. Rujuk komponen dasar ke Robot Dasar; jangan mengarang detail komponen/urutan yang belum diberikan.
- Empat Learning Guides: How to Prompt AI, Teachable Machine, GitHub Tutorial, Deploy Website to Vercel.
- Teachable Machine harus menjelaskan Image, Audio, dan Pose secara umum. Link contoh Image Project milik user: https://teachablemachine.withgoogle.com/models/Ut3jhP_LQ/
- Jangan membuat screenshot palsu. Gunakan screenshot asli yang disediakan user; jika belum ada, gunakan placeholder yang jelas.
- Bagian “Pembelajaran dari SKL” harus menunggu refleksi asli yang ditulis user. Jangan menulis refleksi pribadi atas nama user.
- Jangan memasukkan password, API key, token, atau credential apa pun ke website publik. Jika ada di kode yang diberikan, ganti dengan placeholder aman dan beri tahu user.
- Jangan mengarang link sosial, video, kode, komponen, atau detail tutorial. Tandai yang belum tersedia sebagai placeholder.
- Tidak perlu login, backend, dark mode, atau quiz.
- Navbar: Beranda, Proyek (menuju Project Showcase), Panduan Belajar, Tentang. Pencarian mencakup Tutorial Proyek dan Panduan Belajar.
- Tambahkan responsive mobile navigation, aksesibilitas dasar, smooth scrolling, reduced-motion, dan copy-code button pada blok kode tutorial ketika materi kode sudah dimasukkan.
- Loading animation Kiyyo hanya sekali saat halaman dibuka; setelah selesai, Kiyyo diam. Loading maksimal 2–3 detik.
- Project Showcase dan Project Tutorials dapat memakai carousel horizontal. Pastikan mobile swipe/scroll nyaman dan indikator dapat diakses.
- Tutorial detail ditampilkan bertumpuk di bawah daftar/carousel tutorial.
- Footer lengkap: navigasi, deskripsi, sosial media sebagai placeholder yang bisa diedit.
- Sebelum selesai, uji tampilan desktop dan mobile serta semua tautan/fitur.

## Update: Learning Guides (Teachable Machine, GitHub, Vercel)
- Tiga panduan lengkap ada di `index.html` (bagian `#guides`), dengan urutan: Hasil Akhir, Pengenalan, Yang Kamu Butuhkan, Tutorial Langkah demi Langkah, Tips & Masalah Umum.
- Panduan ini sengaja dibuat TANPA screenshot; langkah dijelaskan lewat teks dan tautan resmi.
- Tautan contoh GitHub/Vercel belum diisi karena belum ada URL asli. Tambahkan tombol di tempat yang ditandai komentar HTML pada bagian "Hasil Akhir".

## Update: aset asli
- Kiyyo: `assets/mascot/kiyyo.webp` (dipakai di loading screen, Hero, dan Panduan Belajar) dan `kiyyo-icon.png` (favicon).
- Lima poster: `assets/posters/poster-*.webp`. Klik poster menuju tutorial yang sesuai.
- Semua gambar dikonversi ke WebP agar ringan. Ukuran piksel asli tidak diubah.

## Update: Project Tutorials
- Enam tutorial (Robot Dasar, Robot Bluetooth, Hand Gesture AI, Line Follower, Robot Transporter, Smart Parking AI) ada di `index.html` bagian `#tutorials`, dengan bagian: Pengenalan, Hasil Akhir, Komponen, Cara Kerja, Langkah, Source Code, Video, Tips.
- Isi hanya dari materi pemilik website. Bagian yang belum ada (kode asli, web controller, sebagian link video) berupa placeholder.
- **Cara mengisi kode asli:** buka blok `<code id="code-...">` pada tutorial terkait, hapus class `is-placeholder`, lalu tempel kode. Ganti `<` dengan `&lt;` dan `&` dengan `&amp;`. Tombol Salin Kode aktif otomatis.
- Smart Parking AI: ganti Wi-Fi, password, dan credential dengan placeholder (`YOUR_WIFI_NAME`, `YOUR_WIFI_PASSWORD`, dst.) sebelum menempel kode. Jangan publikasikan API key atau token.
- Video demonstrasi hanya berupa tombol tautan ke YouTube (tanpa embed). Foto robot tidak ditampilkan.
