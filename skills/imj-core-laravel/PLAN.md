# PLAN.md

Alur kerja project ini ada lima step. Kerjakan berurutan, dan tunggu persetujuan user setiap selesai satu tahap. Khusus tahap 2.5 sampai 2.7, persetujuan diminta per halaman atau setelah semua halaman selesai, sesuai pilihan user di tahap 1.4.

Langkah di sini umum untuk CMS apa pun. Kalau project memakai Sunrice CMS, perintah dan lokasi file teknisnya ada di `SUNRICE.md`.

## Progress

| Step | Tahap | Status |
|---|---|---|
| 1 Design | 1.1 Siapkan project dan akses | Belum |
| 1 Design | 1.2 Siapkan sumber design | Belum |
| 1 Design | 1.3 Baca design | Belum |
| 1 Design | 1.4 Petakan halaman dan konten | Belum |
| 2 Development | 2.1 Setup CMS dan asset | Belum |
| 2 Development | 2.2 Global style | Belum |
| 2 Development | 2.3 Struktur dan field CMS | Belum |
| 2 Development | 2.4 Komponen global | Belum |
| 2 Development | 2.5 Build halaman | Belum |
| 2 Development | 2.6 Isi konten | Belum |
| 2 Development | 2.7 Cek dengan design | Belum |
| 2 Development | 2.8 Terjemahan (kalau ada bahasa kedua) | Belum |
| 3 Pengecekan | 3.1 Cek bug dan fitur | Belum |
| 3 Pengecekan | 3.2 Optimasi gambar | Belum |
| 3 Pengecekan | 3.3 SEO | Belum |
| 4 Testing | 4.1 Keamanan form | Belum |
| 4 Testing | 4.2 Content Security Policy | Belum |
| 4 Testing | 4.3 Test akhir | Belum |
| 5 Deploy | 5.1 Siapkan file deployment | Belum |
| 5 Deploy | 5.2 Setup di server | Belum |

Salin tabel ini ke `docs/project.md` saat project dimulai. Status diubah di sana jadi `Proses` atau `Selesai`, bukan di file ini.

## Step 1, Design

### 1.1 Siapkan project dan akses

1. Cek environment:
   ```bash
   php -v
   php artisan --version
   composer show
   php artisan route:list
   ```
2. Syaratnya PHP 8.4 dan Laravel 13. Kalau tidak cocok, berhenti dan laporkan ke user.
3. Cek CMS yang terpasang dari daftar package. Kalau `sunrice/cms` terpasang, baca juga `SUNRICE.md` dan cek versi minimalnya di sana. Kalau belum ada CMS sama sekali, usulkan Sunrice CMS ke user dan tunggu jawabannya.
4. Pastikan `.env` sudah memakai SQLite (`DB_CONNECTION=sqlite`), file `database/database.sqlite` ada, dan koneksinya jalan (`php artisan db:show`), karena user admin disimpan di database. Kalau file belum ada, jalankan `php artisan migrate` (Laravel akan menawarkan membuatnya).
5. Kalau CMS yang disetujui belum terpasang, install dulu (izin dulu) dan ikuti langkah setup di dokumentasinya.
6. Cek apakah user admin sudah ada. Kalau belum, minta user membuatnya sendiri dengan perintah resmi CMS (di Sunrice: `php artisan sunrice:make-admin`). Agent hanya memberi tahu perintahnya, lalu menunggu sampai user selesai.
   1. User yang menjalankan perintah itu di terminal dan mengetik password-nya sendiri.
   2. Agent tidak menjalankan perintah pembuatan admin, tidak membuat migration atau seeder user admin, dan tidak menulis password di file mana pun.
7. Pastikan user bisa login ke halaman admin.
8. Pastikan project sudah repository git. Kalau belum ada `.git`, jalankan `git init` (tidak perlu izin).
9. Tanyakan apakah folder `docs/` masuk Git. Kalau tidak, tambahkan `docs/` ke `.gitignore` dan ingatkan bahwa isinya tidak punya cadangan.

| Data | Isi |
|---|---|
| Email | webmaster.imajiner@gmail.com |
| Username | imajiner |
| Password | Diisi sendiri oleh user saat menjalankan perintah pembuatan admin |

### 1.2 Siapkan sumber design

1. Tanyakan ke user: pakai Figma MCP atau HTML.
2. Kalau Figma, minta link Figma dan pastikan Figma MCP sudah terhubung.
3. Kalau HTML, minta lokasi file HTML beserta asetnya.
4. Tanyakan apakah design sudah disetujui klien, dan catat jawabannya. Kalau ya, ikuti `SKILL.md` bagian Design yang sudah disetujui klien.
5. Lihat nama project dari `APP_NAME` di `.env` atau nama folder project, lalu usulkan nama project dan prefix-nya ke user untuk dikonfirmasi. Contoh: "Nama project Nusa Prima, prefix `np_`. Sudah sesuai?". Jangan bertanya terbuka "apa nama project dan prefix-nya?".
6. Catat nama project dan prefix di `docs/project.md`.

### 1.3 Baca design

1. Ambil screenshot setiap halaman sebagai acuan.
2. Catat style global: warna, font, ukuran font, spacing, radius, shadow, dan button.
3. Kalau design sudah disetujui klien, catat breakpoint, ukuran font, dan jaraknya di tiap ukuran layar, lalu pakai angka itu. Kalau belum, catat nilai yang tidak sesuai standar di `RULES.md` bagian Ukuran: padding, margin, gap, dan radius yang bukan kelipatan 8, ukuran heading ganjil, jarak section, dan radius inner yang tidak lebih kecil dari outer. Kalau canvas bukan 1440px, tanyakan ke user.

### 1.4 Petakan halaman dan konten

1. Cek nama canvas. `archive - {nama}` dan `single - {nama}` jadi collection, sisanya jadi halaman statis.
2. Pecah setiap halaman jadi section, lalu tentukan tag HTML5 yang tepat untuk tiap bagian.
3. Tandai bagian yang muncul dua kali atau lebih, seperti header, footer, call to action, card, button, dan judul section. Semua bagian ini wajib dibuat sebagai komponen. Catat daftarnya di `docs/project.md`.
4. Tandai slider (Swiper.js), termasuk deret yang isinya bisa bertambah, lalu form, video (embed), dan produk (collection produk). Tandai juga data yang rutin bertambah untuk dibuat collection, bukan field berulang.
5. Tentukan kode halaman untuk nama field (misalnya `hm`, `kt`, `g`), lalu buat daftar field tiap halaman, collection, halaman 404, maintenance, search, dan konten global.
6. Tanyakan semua fitur opsional dalam satu pesan, memakai tabel Daftar fitur di `FEATURES.md`. User cukup menjawab ya atau tidak. Dengan begitu struktur CMS cukup dibuat sekali.
7. Tanyakan cara pengecekan: per halaman, atau semua halaman selesai dulu (lihat `SKILL.md` bagian Cara kerja).
8. Tulis semua hasilnya di `docs/project.md`, termasuk pertanyaan untuk user.

## Step 2, Development

### 2.1 Setup CMS dan asset

1. Baca dokumentasi CMS yang dipakai, terutama cara membuat template, field, konten global, dan menu. Untuk Sunrice, lihat `SUNRICE.md`.
2. Hapus route welcome (`Route::get('/', ...)`) di `routes/web.php` kalau CMS yang menangani halaman depan.
3. Siapkan asset, config, dan template awal dari CMS (publish) sesuai dokumentasinya.
4. Atur `.env` sesuai `RULES.md`: `APP_NAME`, `APP_URL`, `APP_LOCALE=id`, dan database SQLite. Atur zona waktu di `config/app.php` jadi `Asia/Jakarta`. Pastikan bahasa utama CMS `id`. Kalau masih `en`, ganti dengan cara resmi CMS sebelum membuat konten apa pun.
5. Ganti CSS bawaan CMS di layout utama dengan `@vite(['resources/css/app.css', 'resources/js/app.js'])`. Langkah ini tidak perlu izin, karena layout hasil publish milik project (lihat `RULES.md` bagian Keputusan yang sudah tetap).
6. Install Tailwind CSS v4 (izin dulu). Styling project wajib pakai Tailwind:
   1. Cek `package.json`. Skeleton Laravel 13 biasanya sudah mencantumkan `tailwindcss` dan `@tailwindcss/vite`, tapi belum ter-install sebelum `npm install`.
   2. Kalau belum tercantum, tambahkan dulu:
      ```bash
      npm install -D tailwindcss @tailwindcss/vite
      ```
   3. Pastikan `vite.config.js` memuat plugin `tailwindcss()` dari `@tailwindcss/vite`.
   4. Pastikan `resources/css/app.css` diawali `@import 'tailwindcss';` dan punya `@source '../**/*.blade.php';`.
   5. Install semua package npm, lalu build:
      ```bash
      npm install
      npm run build
      ```
7. Install package opsional hanya kalau sudah tercatat dibutuhkan di tahap 1.4 (izin dulu), misalnya Swiper.js kalau design punya slider. Jangan install untuk jaga-jaga.
8. Atur halaman depan sesuai cara CMS. Di Sunrice, dipilih di admin (Settings → Site).
9. Pastikan halaman depan tampil tanpa error.

Struktur project. Lokasi layout dan template di bawah memakai contoh Sunrice. Untuk CMS lain, ikuti lokasi dari CMS itu (lihat `RULES.md` bagian Halaman dan collection).

```
{nama-project}/
│
├── config/
│   └── {config CMS}.php              Pengaturan CMS, misalnya sunrice-cms.php
│
├── docs/
│   ├── project.md                    Catatan dan progress
│   └── structure.json                Struktur dan konten CMS, kalau didukung
│
├── public/
│   └── img/
│       ├── global/                   Ikon umum dan gambar halaman 500
│       └── {halaman}/                Gambar yang posisinya dihitung script
│
├── resources/
│   ├── css/
│   │   ├── app.css                   Daftar import dan @source
│   │   ├── theme.css                 Token @theme dan varian layar
│   │   ├── base.css                  Gaya dasar dan @utility
│   │   ├── animations.css            Keyframes dan animasi bersama
│   │   ├── components/               CSS komponen, misalnya rich-text.css
│   │   └── pages/                    CSS halaman, kalau perlu
│   ├── js/
│   │   ├── app.js                    Script umum
│   │   └── {halaman}.js              Script per halaman
│   └── views/
│       ├── cms/
│       │   ├── layout.blade.php      Layout utama
│       │   ├── search.blade.php      Halaman hasil search
│       │   └── collections/
│       │       ├── pages/
│       │       │   └── {slug}.blade.php  Halaman statis
│       │       └── {handle}/
│       │           ├── index.blade.php   Listing collection
│       │           └── show.blade.php    Detail collection
│       ├── global/
│       │   ├── header.blade.php      Header
│       │   ├── footer.blade.php      Footer
│       │   ├── cta.blade.php         Call to action
│       │   └── scripts.blade.php     Script tambahan
│       ├── components/
│       │   ├── button.blade.php      Tombol
│       │   └── card.blade.php        Card
│       ├── sections/
│       │   └── {halaman}/            Section per halaman
│       │       ├── hero.blade.php
│       │       └── {section}.blade.php
│       └── errors/
│           ├── 404.blade.php         Halaman 404
│           ├── 500.blade.php         Halaman error, tanpa database
│           └── 503.blade.php         Halaman maintenance
│
└── routes/
    └── web.php                       Route tambahan di luar CMS
```

### 2.2 Global style

Semua style ditulis dengan Tailwind CSS v4 di `resources/css/`, mengikuti contoh di `RULES.md` bagian Sistem variabel.

1. Isi `@theme` di `theme.css` dengan token warna, font, ukuran font, spacing, radius, dan shadow dari design. Ukuran font dari design yang masih `px` diubah ke `rem` (`px ÷ 16`), sesuai `RULES.md` bagian Ukuran font dalam rem.
2. Matikan warna, font, ukuran teks, radius, shadow, dan breakpoint bawaan Tailwind dengan `--{namespace}-*: initial`.
3. Buat varian `max-desktop`, `max-tablet`, dan `max-mobile` dengan `@custom-variant`.
4. Atur lebar maksimal canvas 1440px (termasuk padding), padding kanan dan kiri mengikuti margin di design di layar 1200px ke atas, lalu 24px di bawah 1200px dan 16px di mobile, sesuai `RULES.md` bagian Layout. Isi juga token jarak section (`--spacing-section`, `--spacing-section-lg`) sesuai bagian Ukuran.
5. Atur ukuran font tablet dan mobile dengan menimpa token `--text-*` di media query, sesuai tabel di `RULES.md`.
6. Kalau design sudah disetujui klien, angka di langkah 3 sampai 5 diganti dengan angka dari design.
7. Di `base.css`, buat `cursor: pointer` untuk link dan button, lalu `@utility` untuk pola dasar: `section`, `container`, dan `btn`.
8. Jalankan `npm run build`, lalu pastikan class dari token (misalnya `text-h1` dan `bg-primary`) muncul di hasil build.

### 2.3 Struktur dan field CMS

1. Buat halaman statis, collection, taxonomy, konten global, dan menu di CMS, sesuai daftar di tahap 1.4.
2. Buat field per halaman dan per collection. Setiap section punya toggle boolean berlabel "Show" dengan default aktif di bawah semua field isi section, lalu field teks "Section ID" di paling bawah grup field section. Setiap halaman statis juga punya field berulang "Informasi tambahan" di paling bawah daftar field, sesuai `RULES.md` bagian Tampil dan sembunyi.
3. Buat konten global untuk logo, link toko, media sosial, footer, dan call to action, ditambah satu untuk masing-masing halaman 404, maintenance, dan search.
4. Buat menu navigasi di menu CMS.
5. Kalau CMS mendukung export dan import struktur, tulis semuanya di `docs/structure.json`, cek dengan `--dry-run`, baru import. Perintah untuk Sunrice ada di `SUNRICE.md`.
6. Perintah import yang bisa menghapus field (misalnya `--force`) hanya dipakai dengan izin user.
7. Susun semua field sesuai `RULES.md` bagian Kerapian field, lalu buka tiap halaman di admin CMS dan pastikan grup, urutan, lebar, label, dan instruksi sudah rapi.
8. Semua field yang dibuat di tahap ini nantinya diisi dengan konten dari design Figma atau HTML (teks, gambar, link, dan video) di tahap 2.6. Jangan hardcode konten itu di template Blade, termasuk sebagai teks contoh atau fallback. Template hanya memanggil field CMS.
9. Cek ini sebelum melapor:
   - [ ] Instruksi field maksimal 3 kata, dan kosong kalau labelnya sudah jelas.
   - [ ] Data yang rutin bertambah sudah jadi collection, bukan field berulang.
   - [ ] Urutan tiap collection sesuai `RULES.md` bagian Keputusan yang sudah tetap.

### 2.4 Komponen global

1. Buat header, footer, dan call to action di `resources/views/global/`. Buat button dan card sebagai Blade component di `resources/views/components/`.
2. Panggil header dan footer dari layout utama, cukup satu kali.
3. Semua konten komponen diambil dari CMS. Menu navigasi diambil dari menu CMS.
4. Pakai tag HTML5 semantik sesuai `RULES.md`.
5. Pastikan komponen tampil benar sebelum dipakai di halaman.

### 2.5 Build halaman

Tahap 2.5 sampai 2.7 diulang untuk setiap halaman: build, isi konten, lalu cek dengan design.

1. Kerjakan satu halaman dulu sampai selesai, baru pindah ke halaman berikutnya.
2. Buat template halaman statis dan collection di lokasi yang dicari CMS (lihat `RULES.md` bagian Halaman dan collection). Di Sunrice: `cms/collections/pages/{slug}.blade.php`, `cms/collections/{handle}/index.blade.php`, dan `show.blade.php`.
3. Tiap section dibuat di `resources/views/sections/{halaman}/`, satu file per section, dan memakai komponen yang sudah ada.
4. Buat juga halaman wajib di luar design sesuai `RULES.md` bagian Halaman wajib di luar design: `errors/404.blade.php`, `errors/500.blade.php`, `errors/503.blade.php` untuk maintenance, dan halaman search.
5. Pakai HTML5 semantik sesuai `RULES.md`. `<main>` ada di layout, isinya `<section>` dan `<article>`. `<div>` cukup untuk pembungkus layout.
6. Tidak ada konten hardcode. Semuanya dari field CMS, kecuali menu navigasi dari menu CMS.
7. Setiap section dibungkus pengecekan toggle, memakai ID dari field "Section ID" dengan ID bawaan, dan setiap elemen dibungkus pengecekan field kosong, sesuai aturan tampil dan sembunyi di `RULES.md`. Komponen informasi tambahan dipanggil sekali di layout utama, bukan di template halaman.
8. Styling ditulis dengan class utility Tailwind langsung di Blade, sesuai `RULES.md` bagian Tailwind CSS. File di `css/pages/` hanya untuk yang tidak bisa ditulis dengan utility. Animasi mengikuti bagian Animasi.
9. Jalankan `npm run build` setelah mengubah CSS atau JS.
10. Cek ini sebelum lanjut ke tahap 2.6:
    - [ ] Semua slider memakai Swiper.js.
    - [ ] Tidak ada teks, gambar, atau link yang ditulis langsung di template.
    - [ ] Semua teks di design punya field, jadi isinya bisa sama persis.

### 2.6 Isi konten

1. Export gambar dari design, lalu upload ke media library CMS dengan alt yang terisi. Gambar harus sudah ada sebelum import konten.
2. Isi semua field halaman itu, termasuk field yang dibuat di tahap 2.3, dengan konten dari design Figma atau HTML, lewat admin CMS atau `docs/structure.json` kalau CMS mendukung import. Teksnya harus sama persis. Konten masuk lewat field CMS, bukan ditulis langsung di template.
3. Kalau lewat import, jalankan `--dry-run` dulu. Isi yang sudah ada tidak boleh tertimpa tanpa izin.
4. Video tidak diupload ke media library. Minta user mengupload video ke YouTube atau platform lain, lalu isi field video dengan link-nya.

### 2.7 Cek dengan design

Lakukan ini setiap satu halaman selesai dibuat dan diisi kontennya.

1. Bandingkan hasil di desktop dengan screenshot design.
2. Cek tampilan di lebar 2560, 1920, 1440, 1366, 1200, 1024, 921, 768, 544, 375, 360, dan 320.
3. Pastikan tidak ada scroll horizontal.
4. Kalau design sudah disetujui klien, bandingkan ukuran font, jarak, dan breakpoint dengan design. Kalau belum, pastikan ukuran font di tablet dan mobile, serta lebar canvas 1440px dan padding kanan dan kiri di tiap ukuran layar, jarak section, kelipatan 8, dan radius bertingkat, sesuai `RULES.md`. Tidak ada ukuran font yang ditulis dalam `px`.
5. Matikan toggle tiap section dan kosongkan field satu per satu. Section dan elemennya harus hilang, layout tetap rapi, dan console tetap bersih.
6. Cek ID section: field kosong pakai ID bawaan, field diisi langsung mengganti `id` di frontend, dan tidak ada ID kembar.
7. Cek informasi tambahan: kosong berarti tidak ada section tambahan. Coba dua baris dengan layout berbeda dan satu baris tanpa gambar. Semuanya tampil di paling bawah, sebelum footer.
8. Cek urutan heading halaman itu, misalnya dengan `curl -s {url} | grep -oE '<h[1-6]'`. Harus ada satu `<h1>` dan levelnya tidak loncat.
9. Pastikan bagian yang berulang (button, card, judul section, dan lainnya) memanggil komponen, tidak ada markup yang disalin ulang, dan tidak ada teks, link, atau gambar yang ditulis langsung di komponen.
10. Kosongkan gambar di setiap jenis card dan pastikan penggantinya tampil.
11. Cocokkan teks dengan design, harus sama persis.
12. Kalau ada yang beda, catat, perbaiki, lalu cek lagi.
13. Jalankan skill `imj-core-unused` untuk file halaman itu. Laporkan hasilnya dan hapus yang disetujui user. Kalau skill itu belum terpasang, minta user menjalankan `npx github:cendysaputra/deflow` dulu.
14. Laporkan halaman itu ke user dan tunggu persetujuan sebelum lanjut ke halaman berikutnya. Kalau user memilih semua halaman dulu, lewati langkah 13 (scan dilakukan sekaligus di tahap 3.1), catat hasil halaman ini di `docs/project.md`, lalu langsung lanjut.

### 2.8 Terjemahan

Hanya kalau ada bahasa kedua, dan dikerjakan setelah semua konten bahasa utama selesai.

1. Terjemahkan entry, global, menu, kategori, form, SEO, alt gambar, dan file bahasa di `lang/`.
2. Maknanya sama dengan bahasa utama, kalimatnya natural dan profesional, bukan terjemahan kata per kata.
3. Nama program dan istilah resmi tidak diterjemahkan. Catat daftarnya di `docs/project.md` supaya konsisten.
4. Slug memakai bahasa itu. Link di dalam konten mengarah ke halaman dalam bahasa yang sama.
5. Buka semua halaman dalam bahasa itu. Tidak boleh ada teks bahasa utama yang tertinggal, dan layout tetap rapi kalau kalimatnya lebih panjang.

## Step 3, Pengecekan

Mulai step ini setelah semua halaman di Step 2 selesai dan disetujui.

### 3.1 Cek bug dan fitur

1. Buka semua halaman, termasuk listing dan detail collection.
2. Coba semua fitur: menu, menu mobile, slider, tab, accordion, form, button, dan link.
3. Pastikan tidak ada link rusak atau yang mengarah ke halaman 404.
4. Cek error di `storage/logs/laravel.log` dan error di console browser.
5. Matikan toggle section dan kosongkan field di semua halaman. Section dan elemennya harus hilang tanpa merusak layout dan tanpa error di console.
6. Jalankan skill `imj-core-unused` untuk seluruh project, lalu hapus code, route, dan file sisa percobaan (misalnya `docs/contoh.json`) yang disetujui user. `docs/project.md` dan `docs/structure.json` (kalau ada) tidak ikut dihapus.
7. Pastikan `npm run build` selesai tanpa error.
8. Buka URL yang tidak ada (harus tampil halaman 404). Coba search dengan kata kunci yang ada hasilnya dan yang tidak ada hasilnya (harus tampil daftar hasil dan pesan hasil kosong).
9. Cek halaman 500 tanpa database: render `errors/500.blade.php` saat koneksi database sengaja dibuat salah di lokal, lalu kembalikan. Halaman harus tetap tampil.
10. Coba semua aksi CMS di tiap jenis konten: tambah, edit, simpan, publish, hapus, dan pulihkan. Jalankan di dalam transaksi database yang dibatalkan, supaya data asli tidak berubah. File upload dan cache tidak ikut dibatalkan, jadi bersihkan sendiri sesudahnya.
11. Ubah urutan collection di CMS, pastikan website ikut berubah, lalu kembalikan.
12. Coba semua fitur opsional yang dipilih di tahap 1.4, sesuai `FEATURES.md`.
13. Cek maintenance (izin dulu): jalankan `php artisan down --render="errors::503"`, buka website (harus tampil halaman maintenance), lalu `php artisan up`.
14. Kalau ditemukan bug, catat, perbaiki, lalu cek lagi.

### 3.2 Optimasi gambar

1. Semua gambar pakai lazyload (`loading="lazy"`), kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Video tampil lewat embed, bukan file di media library. Embed yang tidak langsung terlihat pakai `loading="lazy"`.
3. Compress gambar yang lebih dari 200KB dengan lebar maksimal 1920px. Formatnya tidak harus WebP.
4. Saat mengganti gambar dengan versi compress, alt dan field yang memakainya jangan sampai berubah.

### 3.3 SEO

1. Pakai fitur SEO dari CMS kalau ada (di Sunrice: `<x-sunrice-cms::seo>` dan kartu "Search and sharing" tiap entry). Kalau tidak ada, buat field SEO per halaman: meta title, meta description, dan gambar Open Graph.
2. Cek isinya per halaman, lalu lengkapi yang kosong.
3. Atur judul situs dan format judul halaman di layout.
4. Isi meta title dan meta description tiap halaman.
5. Pastikan sitemap bisa dibuka di `/sitemap.xml` dan tidak memuat halaman yang tidak ingin diindeks. Kalau CMS belum menyediakannya, pakai `spatie/laravel-sitemap` (izin dulu).
6. Selama development, website disembunyikan dari mesin pencari lewat pengaturan CMS (di Sunrice: `SUNRICE_NOINDEX=true`). Di production pengaturan itu dimatikan, dan `robots.txt` tidak boleh memblokir halaman publik.
7. Pastikan tiap halaman hanya punya satu `<h1>`, dan urutan heading tidak loncat.

## Step 4, Testing

### 4.1 Keamanan form

1. Pastikan form publik memakai fitur form CMS kalau ada (di Sunrice: `<x-sunrice-cms::form>`). Form yang dibuat sendiri wajib `@csrf`, validasi Form Request, `throttle`, dan honeypot.
2. Field wajib dan aturan validasi (misalnya `email`) sudah diatur.
3. Cek alamat email penerima dan pesan terima kasih.
4. Semua output di-escape dengan `{{ }}`.
5. Coba kirim form berkali-kali dalam waktu singkat. Pengiriman berikutnya harus ditahan dengan pesan tunggu.
6. Coba isi form dengan input berbahaya, misalnya `' OR 1=1 --` dan `<script>alert(1)</script>`. Form harus menolaknya atau menyimpannya sebagai teks biasa.
7. Coba juga input kosong dan format yang salah. Pesan error harus jelas.

### 4.2 Content Security Policy

CSP memakai fitur CMS kalau ada (cara Sunrice ada di `SUNRICE.md`). Kalau tidak ada, pasang lewat middleware `SecurityHeaders` yang didaftarkan di `bootstrap/app.php`.

1. Aktifkan dalam mode Report-Only dulu agar website tidak rusak selama dicek.
2. Buka semua jenis halaman dan lihat console browser. Catat sumber apa saja yang dilaporkan.
3. Tambahkan sumber yang memang dipakai, misalnya Google Fonts, YouTube, Google Maps, atau script tambahan yang tercatat di `docs/project.md`.
4. Pastikan script dan style inline memakai nonce, dan tidak ada event handler inline.
5. Kalau console sudah bersih, matikan Report-Only.
6. Cek lagi semua halaman, halaman admin, form, dan slider. Tidak boleh ada fitur yang berhenti jalan.
7. Pastikan header `X-Content-Type-Options`, `X-Frame-Options` (atau `frame-ancestors`), dan `Referrer-Policy` terkirim.

### 4.3 Test akhir

1. Ulangi pengecekan 2.7 untuk semua halaman.
2. Ulangi pengecekan 3.1 setelah CSP aktif.
3. Pastikan tidak ada error Laravel, JavaScript, maupun CSP.

## Step 5, Deploy

### 5.1 Siapkan file deployment

1. Tanyakan ke user: **"Siapkan file untuk tahap deployment?"**
2. Kalau jawabannya tidak, berhenti di sini.
3. Kalau jawabannya ya, pastikan dulu enam hal ini:
   1. `docs/structure.json` (kalau dipakai) sudah sama dengan struktur CMS terakhir.
   2. Package yang tidak dipakai sudah dihapus (izin dulu).
   3. `npm run build` sudah dijalankan dan folder `public/build/` terisi.
   4. URL site lokal dicatat di `docs/project.md` (`APP_URL` di `.env`).
   5. Semua perubahan sudah di-commit, karena `git archive` hanya membawa file yang sudah di-commit. Kalau belum, minta izin user untuk commit.
   6. Folder `docs/` tidak ikut ke server. Kalau `docs/` sudah ada di `.gitignore`, lewati langkah ini. Kalau belum, tambahkan baris ini ke `.gitattributes` di root project, lalu commit:
      ```
      docs export-ignore
      ```
4. Buat dua file di root project, yaitu folder yang berisi file `artisan`:
   ```bash
   php artisan tinker --execute "DB::statement(\"vacuum into 'database.sqlite'\");"
   git archive --format=zip --output={nama-project}.zip HEAD
   ```
5. Jangan menyalin database dengan `cp`. Kalau SQLite memakai WAL, data terbaru masih ada di `database.sqlite-wal`, jadi salinannya bisa tidak lengkap. `vacuum into` selalu menghasilkan salinan lengkap. Kalau file tujuan sudah ada, perintahnya gagal, jadi hapus dulu salinan lama di root project (bukan yang di folder `database/`). Cocokkan jumlah baris satu atau dua tabel dengan database asli.
6. `git archive` hanya membawa file yang sudah di-commit. Folder `vendor/`, `node_modules/`, file `.env`, dan `database/database.sqlite` tidak ikut. File upload di `storage/app/public/` dan hasil build di `public/build/` ditambahkan ke zip secara terpisah kalau tidak masuk Git. Salin database saat tidak ada yang sedang mengubah konten di admin CMS.
7. Pastikan kedua file berhasil dibuat dan ukurannya wajar.
8. Laporkan ke user lokasi filenya dan daftar isi `.env` yang harus diisi di server.

### 5.2 Setup di server

Tanyakan ke user siapa yang mengerjakan langkah di server:

1. **User sendiri.** Agent berhenti setelah tahap 5.1 dan memberikan daftar langkah di bawah untuk dijalankan user.
2. **Agent lewat SSH.** User memberi host, port, dan username SSH. Data akses tidak ditulis di file mana pun. Tes koneksi dulu (izin dulu). Kalau SSH gagal, berhenti dan laporkan pesan error-nya ke user.

Kalau server dikelola RunCloud, jalankan skill `imj-core-runcloud` dulu. Document root web app harus mengarah ke folder `public/`, bukan root project. Kedua file deployment di-upload ke folder home di server, bukan ke folder publik.

1. Buat file `.env` dengan `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL` domain asli, dan `DB_CONNECTION=sqlite`. `APP_KEY` diisi user dengan nilai yang sama seperti di lokal, supaya data yang dienkripsi tetap bisa dibaca. Agent tidak menulis `APP_KEY` di file lain atau di laporan.
2. Install package dan siapkan aplikasi:
   ```bash
   composer install --no-dev --optimize-autoloader
   php artisan storage:link
   php artisan optimize
   ```
   Tambahkan perintah setup dari CMS kalau ada (di Sunrice: `php artisan sunrice:assets`).
3. Taruh `database.sqlite` di `database/database.sqlite` server, di luar folder `public/`. Kalau menimpa database lama, hapus juga `database.sqlite-wal` dan `database.sqlite-shm` milik database lama itu (izin dulu). Pastikan file dan folder `database/`, `storage/`, dan `bootstrap/cache/` bisa ditulis oleh user web server. Kalau server harus memakai MySQL, tanyakan ke user dulu, karena data SQLite perlu dipindahkan dengan cara lain.
4. User admin di server dibuat atau diatur sendiri oleh user dengan perintah resmi CMS. Agent tidak membuat atau mengubah password admin.
5. Buka semua halaman sekali lagi untuk memastikan tidak ada yang rusak.

Catatan keamanan: jangan upload `database.sqlite` dan `{nama-project}.zip` ke folder publik di server. Hapus keduanya dari root project setelah deploy selesai, dan jangan masukkan ke Git.

## Halaman dianggap selesai

1. Desktop sama dengan design.
2. Layar di bawah 1200px, tablet, dan mobile rapi tanpa scroll horizontal.
3. Semua konten dari CMS, tidak ada yang hardcode. Bagian yang berulang memakai Blade component.
4. Setiap section punya toggle "Show" dan field "Section ID", setiap halaman statis punya field "Informasi tambahan", dan field kosong tidak menampilkan elemennya.
5. Sudah pakai HTML5 semantik, dan heading mengikuti hierarki `<h1>` sampai `<h6>` tanpa loncat.
6. Styling pakai class utility Tailwind dari token project. Class custom dan id pakai format kebab-case.
7. Semua nilai pakai variabel, tidak ada nilai langsung.
8. Ukuran mengikuti design yang sudah disetujui klien. Kalau belum disetujui, sesuai standar di `RULES.md` bagian Ukuran: jarak section 120px atau 160px (72px di tablet dan mobile), padding, margin, gap, dan radius kelipatan 8 (4 kalau perlu), heading angka genap, dan radius inner lebih kecil dari outer.
9. Gambar pakai lazyload dan sudah di-compress. Video memakai embed.
10. Meta SEO sudah terisi.
11. Form memakai fitur form CMS (atau form sendiri yang aman), dan CSP tidak menyebabkan error.
12. Tidak ada error Laravel, JavaScript, dan console.
13. Tidak ada code, file, atau route yang tidak terpakai (sudah di-scan dengan `imj-core-unused`).
