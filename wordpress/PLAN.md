# PLAN.md

Kerjakan berurutan, dan tunggu persetujuan user setiap selesai satu tahap.

## Progress

| Step | Tahap | Status |
|---|---|---|
| 1 Design | 1.1 Siapkan akses website | Belum |
| 1 Design | 1.2 Siapkan sumber design | Belum |
| 1 Design | 1.3 Baca design | Belum |
| 1 Design | 1.4 Petakan halaman dan konten | Belum |
| 2 Development | 2.1 Setup theme dan plugin | Belum |
| 2 Development | 2.2 Global style | Belum |
| 2 Development | 2.3 Struktur dan field ACF | Belum |
| 2 Development | 2.4 Komponen global | Belum |
| 2 Development | 2.5 Build halaman | Belum |
| 2 Development | 2.6 Isi konten | Belum |
| 2 Development | 2.7 Cek dengan design | Belum |
| 3 Pengecekan | 3.1 Cek bug dan fitur | Belum |
| 3 Pengecekan | 3.2 Optimasi gambar | Belum |
| 3 Pengecekan | 3.3 SEO | Belum |
| 4 Testing | 4.1 Keamanan form | Belum |
| 4 Testing | 4.2 Content Security Policy | Belum |
| 4 Testing | 4.3 Test akhir | Belum |
| 5 Deploy | 5.1 Siapkan file deployment | Belum |

Salin tabel ini ke `docs/project.md` saat project dimulai. Status diubah di sana jadi `Proses` atau `Selesai`, bukan di file ini.

## Step 1, Design

### 1.1 Siapkan akses website

1. Cek apakah user admin sudah ada: `wp user get imajiner`.
2. Kalau belum ada, buat user admin:
   ```bash
   wp user create imajiner webmaster.imajiner@gmail.com --role=administrator --user_pass='!majiner123456'
   ```
3. Pastikan user bisa login ke `/wp-admin`.

| Data | Isi |
|---|---|
| Email | webmaster.imajiner@gmail.com |
| Username | imajiner |
| Password | ******** |

Password ini hanya default untuk development. Wajib diganti saat masuk production (lihat tahap 5.1).

### 1.2 Siapkan sumber design

1. Tanyakan ke user: pakai Figma MCP atau HTML.
2. Kalau Figma, minta link Figma dan pastikan Figma MCP sudah terhubung.
3. Kalau HTML, minta lokasi file HTML beserta asetnya.
4. Lihat nama project dari nama site di LocalWP (`wp option get blogname`). Nama ini dipakai untuk prefix dan deskripsi child theme. Nama child theme selalu `Imajiner Core`. Kalau nama project kurang jelas, tanyakan ke user.
5. Catat nama project, nama child theme, dan prefix di `docs/project.md`.

### 1.3 Baca design

1. Ambil screenshot setiap halaman sebagai acuan.
2. Catat style global: warna, font, ukuran font, spacing, radius, shadow, dan button.
3. Catat lebar canvas dan margin konten di dalam canvas. Lebar canvas jadi variabel `--{prefix}-inner` dan margin jadi `--{prefix}-gutter`. Ukuran ini hanya untuk inner, container tetap penuh selebar layar. Catat juga elemen yang menyentuh tepi canvas (latar, foto, peta, pola), karena elemen ini dibuat penuh selebar layar.
4. Catat nilai yang bukan kelipatan 8 untuk dibulatkan di tablet dan mobile.

### 1.4 Petakan halaman dan konten

1. Cek nama canvas. `archive - {nama}` dan `single - {nama}` jadi custom post, sisanya jadi Pages.
2. Pecah setiap halaman jadi section, lalu tentukan tag HTML5 yang tepat untuk tiap bagian.
3. Tandai bagian yang berulang seperti header, footer, call to action, dan card. Bagian ini dibuat sebagai komponen.
4. Tandai slider (Swiper.js), form, produk (WooCommerce), dan tombol WhatsApp (Joinchat).
5. Tentukan kode halaman untuk nama field (misalnya `hm`, `kt`, `g`), lalu buat daftar field ACF tiap halaman, custom post, halaman 404, dan konten global.
6. Tulis semua hasilnya di `docs/project.md`, termasuk pertanyaan untuk user.

## Step 2, Development

### 2.1 Setup theme dan plugin

1. Cek isi WordPress lokal:
   ```bash
   wp core version
   wp theme list
   wp plugin list
   ```
2. Install Astra (izin dulu): `wp theme install astra`.
3. Buat child theme di `wp-content/themes/imajiner-core` dengan Theme Name `Imajiner Core`, lalu aktifkan (`wp theme activate imajiner-core`). Kalau folder itu sudah ada, tanyakan ke user dulu. Semua CSS, PHP, dan JS ditulis di sini. WPCode, Additional CSS, dan Astra Custom Layout hanya opsional untuk fitur baru.
4. Pastikan connector Google Drive sudah terhubung. Kalau belum, minta user menghubungkannya dulu, lalu berhenti sampai terhubung.
5. Install plugin berbayar (ACF Pro, Astra Pro, Perfmatters) dari folder Google Drive sesuai `RULES.md` bagian Plugin berbayar dari Google Drive. Kalau sudah aktif, lewati:
   ```bash
   wp plugin is-active advanced-custom-fields-pro
   wp plugin is-active astra-addon
   wp plugin is-active perfmatters
   ```
6. Install plugin gratis dari WordPress.org sesuai daftar di `RULES.md` bagian Plugin (izin dulu, sekali untuk seluruh daftar):
   ```bash
   wp plugin install classic-editor disable-admin-notices coming-soon creame-whatsapp-me shortpixel-image-optimiser autodescription user-role-editor white-label-cms honeypot wp-mail-smtp --activate
   ```
7. Cek semua plugin sudah aktif: `wp plugin list --status=active`. Tanyakan license key plugin berbayar ke user.
8. Install plugin opsional kalau dibutuhkan (izin dulu): WooCommerce untuk produk, WPCode untuk code opsional.
9. Hapus konten bawaan yang tidak dipakai seperti "Hello world!" dan "Sample Page" (izin dulu). Theme bawaan WordPress dibiarkan, jangan dihapus.
10. Atur zona waktu, bahasa, dan pendaftaran user:
   ```bash
   wp option update timezone_string Asia/Jakarta
   wp language core install id_ID --activate
   wp option update users_can_register 0
   ```
   Kalau memakai WooCommerce, atur juga mata uang ke Rupiah (`wp option update woocommerce_currency IDR`) dan negara toko ke Indonesia.
11. Pastikan halaman depan tampil tanpa error.

Struktur child theme:

```
imajiner-core/
│
├── style.css                 Info theme
├── functions.php             Pemanggil file di inc/
├── screenshot.png            Gambar theme
│
├── front-page.php            Halaman depan
├── page-{slug}.php           Halaman statis
├── archive-{cpt}.php         Listing custom post
├── single-{cpt}.php          Detail custom post
├── 404.php                   Halaman 404
│
├── inc/
│   ├── enqueue.php           Daftar CSS dan JS
│   ├── helpers.php           Function bantu
│   ├── acf.php               Pengaturan ACF
│   ├── layout.php            Header dan footer pengganti Astra, layout konten Full Width
│   └── security.php          CSP dan keamanan
│
├── assets/
│   ├── css/
│   │   ├── variables.css     Variabel: spacing, radius, shadow, inner
│   │   ├── base.css          Dasar: font, inner, section
│   │   ├── components.css    Button, card, form
│   │   ├── global.css        Header, footer, call to action
│   │   └── {halaman}.css     Style per halaman
│   ├── js/
│   │   ├── main.js           Script umum
│   │   └── {halaman}.js      Script per halaman
│   └── img/
│       ├── global/           Ikon dan ornamen umum
│       └── {halaman}/        Ikon dan ornamen per halaman
│
├── template-parts/
│   ├── global/
│   │   ├── header.php        Header
│   │   ├── footer.php        Footer
│   │   └── cta.php           Call to action
│   ├── components/
│   │   ├── button.php        Tombol
│   │   └── card.php          Card
│   └── {halaman}/            Section per halaman
│       ├── hero.php
│       └── {section}.php
│
├── woocommerce/              Template produk, kalau ada
│   └── single-product.php    Detail produk
│
└── acf-json/                 Field group ACF
```

### 2.2 Global style

1. Backup dulu setting Astra:
   ```bash
   wp option get astra-settings --format=json > docs/backup/astra-settings.json
   ```
2. Atur style global di Customizer Astra sesuai design:
   1. Global, Colors: isi Global Palette dengan warna dari design. Catat pembagian `--ast-global-color-0` sampai `8` di `docs/project.md`.
   2. Global, Typography: font dan ukuran body serta H1 sampai H6 untuk desktop, tablet, dan mobile sesuai tabel di `RULES.md`.
   3. Global, Buttons: warna, font, padding, radius, dan hover button.
   4. Global, Container: lebar container.
3. Isi `variables.css` hanya dengan nilai yang tidak ada di Customizer: spacing, radius, shadow, dan durasi animasi. Warna, font, ukuran font, dan button tidak ditulis di sini.
4. Atur lebar inner dan padding sebagai variabel di `variables.css` (`--{prefix}-inner`, `--{prefix}-gutter`), lalu buat class `.inner` yang memakainya. Container (section, header, footer, hero, CTA) tetap penuh selebar layar, hanya isinya yang dibatasi `.inner`. Lebar inner = lebar canvas design (1200px), dengan padding kanan kiri sebesar margin design (40px). Padding jadi 24px di bawah 1200px dan 16px di mobile. Detailnya di `RULES.md` bagian Layout.
5. Pastikan CSS child theme memakai `var(--ast-global-color-N)` untuk warna dan mewarisi font dari Astra.

### 2.3 Struktur dan field ACF

1. Buat Pages untuk halaman statis, lalu atur halaman depan sebagai halaman statis:
   ```bash
   wp option update show_on_front page
   wp option update page_on_front {id halaman depan}
   ```
2. Buat custom post type dan taxonomy lewat ACF untuk halaman archive dan single.
3. Buat field group per halaman, per custom post, dan untuk halaman 404, sesuai daftar di tahap 1.4. Setiap section punya toggle True / False berlabel "Show" dengan default aktif di paling atas, dan field Text berlabel "Section ID" dengan default kosong di paling bawah.
4. Buat Options Page ACF untuk konten global (logo, link toko, media sosial, footer, call to action).
5. Buat menu navigasi di menu bawaan WordPress dan atur permalink `/%postname%/`. Kalau sudah terisi, izin dulu.

### 2.4 Komponen global

1. Buat header, footer, dan call to action di `template-parts/global/`. Buat button dan card di `template-parts/components/`.
2. Ganti header dan footer bawaan Astra dengan milik theme lewat `inc/layout.php`, agar tidak dobel. Di file yang sama, set layout konten Astra ke Full Width / Stretched (`astra_get_content_layout` = `page-builder`) dan tanpa sidebar (`astra_page_layout` = `no-sidebar`), agar `.ast-container` tidak membatasi lebar halaman.
3. Semua konten komponen diambil dari ACF. Menu navigasi diambil dari menu WordPress.
4. Pakai tag HTML5 semantik sesuai `RULES.md`.
5. Pastikan komponen tampil benar sebelum dipakai di halaman.

### 2.5 Build halaman

Tahap 2.5 sampai 2.7 diulang untuk setiap halaman: build, isi konten, lalu cek dengan design.

1. Kerjakan satu halaman dulu sampai selesai, baru pindah ke halaman berikutnya.
2. Halaman depan pakai `front-page.php`. Pages pakai `page-{slug}.php`. Custom post pakai `archive-{cpt}.php` dan `single-{cpt}.php`. Produk pakai `woocommerce/single-product.php`.
3. Tiap section dibuat di `template-parts/{halaman}/`, satu file per section, dan memakai komponen yang sudah ada.
4. Buat juga halaman `404.php`.
5. Pakai HTML5 semantik sesuai `RULES.md`. `<main>` ditulis di file halaman, isinya `<section>` dan `<article>`. `<div>` cukup untuk pembungkus layout.
6. Tidak ada konten hardcode. Semuanya dari field ACF, kecuali menu navigasi dari menu WordPress.
7. Setiap section dibungkus pengecekan toggle, dan setiap elemen dibungkus pengecekan field kosong, sesuai aturan tampil dan sembunyi di `RULES.md`.
8. Setiap section memakai `id` dari `np_section_id()` dengan ID bawaan yang ditentukan agent, sesuai aturan ID section di `RULES.md`.

### 2.6 Isi konten

1. Isi semua field halaman itu sesuai design. Teksnya harus sama persis.
2. Export gambar dan video dari design, lalu upload ke Media Library dengan alt yang terisi.

### 2.7 Cek dengan design

Lakukan ini setiap satu halaman selesai dibuat dan diisi kontennya.

1. Bandingkan hasil di desktop dengan screenshot design.
2. Cek tampilan di monitor besar dan kecil: 2560, 1920, 1440, 1366, 1200, 1024, 921, 768, 544, dan 375.
3. Pastikan tidak ada scroll horizontal.
4. Di setiap lebar, cek tidak ada gambar yang terpotong: foto hero, foto latar, ilustrasi lebar, peta, dan pola. Bagian penting gambar (gedung, orang, titik peta, rute) harus tetap terlihat utuh. Kalau terpotong, perbaiki sebelum lanjut.
5. Pastikan ukuran font di tablet dan mobile, serta padding kanan dan kiri di bawah 1200px, sesuai `RULES.md`.
6. Matikan toggle tiap section dan kosongkan field satu per satu. Section dan elemennya harus hilang, layout tetap rapi, dan console tetap bersih.
7. Cek ID section: field kosong memakai ID bawaan, field diisi langsung mengganti `id` di frontend, dan tidak ada ID kembar.
8. Kalau ada yang beda, catat, perbaiki, lalu cek lagi.
9. Jalankan skill `scan-unused` (`skills/scan-unused/SKILL.md`) untuk file halaman itu. Laporkan hasilnya dan hapus yang disetujui user.
10. Laporkan halaman itu ke user dan tunggu persetujuan sebelum lanjut ke halaman berikutnya.

## Step 3, Pengecekan

Mulai step ini setelah semua halaman di Step 2 selesai dan disetujui.

### 3.1 Cek bug dan fitur

1. Buka semua halaman, termasuk archive, single, dan halaman produk kalau ada.
2. Coba semua fitur: menu, menu mobile, slider, tab, accordion, form, button, dan link.
3. Pastikan tidak ada link rusak atau yang mengarah ke halaman 404.
4. Cek error PHP di `wp-content/debug.log` dan error di console browser.
5. Matikan toggle section dan kosongkan field di semua halaman. Section dan elemennya harus hilang tanpa merusak layout dan tanpa error di console.
6. Jalankan skill `scan-unused` untuk seluruh child theme, lalu hapus code dan file sisa yang disetujui user. Cek juga WPCode, Additional CSS, dan Astra Custom Layout, isinya harus sesuai catatan di `docs/project.md`.
7. Kalau ditemukan bug, catat, perbaiki, lalu cek lagi.

### 3.2 Optimasi gambar

1. Semua gambar pakai lazyload (`loading="lazy"`), kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Video yang tidak langsung terlihat pakai `preload="none"`.
3. Compress gambar yang lebih dari 200KB dengan lebar maksimal 1920px pakai ShortPixel Image Optimizer (API key dari user). Formatnya tidak harus WebP.
4. Saat mengganti gambar dengan versi compress, alt dan field yang memakainya jangan sampai berubah.

### 3.3 SEO

1. Pastikan The SEO Framework sudah aktif (dipasang di tahap 2.1): `wp plugin is-active autodescription`.
2. Atur judul situs, tagline, dan format judul halaman.
3. Isi meta title dan meta description tiap halaman.
4. Atur gambar Open Graph untuk tampilan saat link dibagikan ke media sosial.
5. Pastikan sitemap aktif dan bisa dibuka di `/sitemap.xml`.
6. Pastikan tiap halaman hanya punya satu `<h1>`.

## Step 4, Testing

### 4.1 Keamanan form

1. Setiap form pakai nonce WordPress: `wp_nonce_field()` di form, lalu dicek dengan `wp_verify_nonce()`.
2. Semua input dibersihkan pakai fungsi sanitize, misalnya `sanitize_text_field()`, `sanitize_email()`, dan `absint()`.
3. Query database custom wajib pakai `$wpdb->prepare()`. Jangan pernah menyambung input user langsung ke query.
4. Semua output di-escape.
5. Coba isi form dengan input berbahaya, misalnya `' OR 1=1 --` dan `<script>alert(1)</script>`. Form harus menolaknya atau menyimpannya sebagai teks biasa.
6. Coba juga input kosong dan format yang salah. Pesan error harus jelas.

### 4.2 Content Security Policy

1. Pasang header CSP lewat child theme di `inc/security.php` pakai hook `send_headers`.
2. Mulai dari mode `Content-Security-Policy-Report-Only` dulu agar website tidak rusak selama dicek.
3. Buka semua halaman dan lihat console browser. Catat sumber apa saja yang diblokir.
4. Tambahkan sumber yang memang dipakai, misalnya Google Fonts, CDN Swiper.js, YouTube, atau Google Maps.
5. Kalau console sudah bersih dari error CSP, ganti ke header `Content-Security-Policy`.
6. Cek lagi semua halaman, admin WordPress, form, dan slider. Tidak boleh ada fitur yang berhenti jalan.
7. Tambahkan juga header `X-Content-Type-Options`, `X-Frame-Options`, dan `Referrer-Policy`.

### 4.3 Test akhir

1. Ulangi pengecekan 2.7 untuk semua halaman.
2. Ulangi pengecekan 3.1 setelah CSP aktif.
3. Pastikan tidak ada error PHP, JavaScript, maupun CSP.

## Step 5, Deploy

### 5.1 Siapkan file deployment

1. Tanyakan ke user: **"Siapkan file untuk tahap deployment?"**
2. Kalau jawabannya tidak, berhenti di sini.
3. Kalau jawabannya ya, pastikan dulu empat hal ini:
   1. Semua field group sudah tersimpan di `acf-json/`.
   2. Plugin yang tidak dipakai sudah dihapus (izin dulu). Theme bawaan WordPress dibiarkan.
   3. `WP_DEBUG` untuk server live diset `false`.
   4. URL site lokal dicatat di `docs/project.md` (`wp option get siteurl`).
4. Buat dua file di root project, yaitu folder yang berisi `wp-config.php`:
   ```bash
   wp db export database.sql
   tar -a -c -f wp-content.zip wp-content
   ```
5. Pastikan kedua file berhasil dibuat dan ukurannya wajar.
6. Laporkan ke user lokasi filenya dan daftar plugin yang harus aktif di server.

Yang dikerjakan di server production setelah file di-upload:

1. Ganti URL lokal ke domain asli: `wp search-replace '{url lokal}' '{url domain}'`.
2. Ganti password default user `imajiner`: `wp user update imajiner --user_pass='{password baru}'`.
3. Aktifkan plugin cache seperti LiteSpeed Cache kalau servernya mendukung.
4. Buka semua halaman sekali lagi untuk memastikan tidak ada yang rusak.

Catatan keamanan: jangan upload `database.sql` dan `wp-content.zip` ke folder publik di server. Hapus keduanya dari root project setelah deploy selesai.

## Halaman dianggap selesai

1. Desktop sama dengan design.
2. Layar di bawah 1200px, tablet, dan mobile rapi tanpa scroll horizontal.
3. Monitor besar (1920 dan 2560) dan layar kecil tidak memotong gambar penting.
4. Semua konten dari ACF, tidak ada yang hardcode.
5. Setiap section punya toggle "Show" dan field "Section ID", dan field kosong tidak menampilkan elemennya.
6. Sudah pakai HTML5 semantik.
7. Class dan id pakai format kebab-case.
8. Tidak ada code, file, atau HTML yang tidak terpakai (sudah di-scan dengan `scan-unused`).
9. Semua nilai pakai variabel CSS. Warna dari `var(--ast-global-color-N)`, font dan button dari Customizer Astra, tidak ada yang di-hardcode.
10. Spacing dan ukuran elemen di tablet dan mobile pakai kelipatan 8, kecuali border.
11. Gambar pakai lazyload dan sudah di-compress.
12. Meta SEO sudah terisi.
13. Form aman dan CSP tidak menyebabkan error.
14. Tidak ada error PHP, JavaScript, dan console.
