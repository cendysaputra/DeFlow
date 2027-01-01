# PLAN.md

Kerjakan berurutan, dan tunggu persetujuan user setiap selesai satu tahap. Khusus tahap 2.5 sampai 2.7, persetujuan diminta per halaman atau setelah semua halaman selesai, sesuai pilihan user di tahap 1.4.

## Progress


| Step          | Tahap                          | Status |
| ------------- | ------------------------------ | ------ |
| 1 Design      | 1.1 Siapkan akses website      | Belum  |
| 1 Design      | 1.2 Siapkan sumber design      | Belum  |
| 1 Design      | 1.3 Baca design                | Belum  |
| 1 Design      | 1.4 Petakan halaman dan konten | Belum  |
| 2 Development | 2.1 Setup theme dan plugin     | Belum  |
| 2 Development | 2.2 Global style               | Belum  |
| 2 Development | 2.3 Struktur dan field ACF     | Belum  |
| 2 Development | 2.4 Komponen global            | Belum  |
| 2 Development | 2.5 Build halaman              | Belum  |
| 2 Development | 2.6 Isi konten                 | Belum  |
| 2 Development | 2.7 Cek dengan design          | Belum  |
| 2 Development | 2.8 Terjemahan (kalau ada bahasa kedua) | Belum |
| 3 Pengecekan  | 3.1 Cek bug dan fitur          | Belum  |
| 3 Pengecekan  | 3.2 Optimasi gambar            | Belum  |
| 3 Pengecekan  | 3.3 SEO                        | Belum  |
| 4 Testing     | 4.1 Keamanan form              | Belum  |
| 4 Testing     | 4.2 Content Security Policy    | Belum  |
| 4 Testing     | 4.3 Test akhir                 | Belum  |
| 5 Deploy      | 5.1 Siapkan file deployment    | Belum  |
| 5 Deploy      | 5.2 Akses server lewat SSH     | Belum  |
| 5 Deploy      | 5.3 Upload dan setup di server | Belum  |


Salin tabel ini ke `docs/project.md` saat project dimulai. Status diubah di sana jadi `Proses` atau `Selesai`, bukan di file ini.

## Step 1, Design

### 1.1 Siapkan akses website

1. Cek apakah user admin sudah ada: `wp user get imajiner`.
2. Kalau belum ada, buat user admin tanpa menulis password di perintah:
   ```bash
    wp user create imajiner webmaster.imajiner@gmail.com --role=administrator
   ```
3. Password diatur manual oleh user lewat LocalWP, sesuai tabel di bawah. Agent tidak menulis atau menyimpan password di file mana pun, termasuk password acak yang ditampilkan WP-CLI saat user dibuat.
4. Pastikan user bisa login ke `/wp-admin`.


| Data     | Isi                                                                 |
| -------- | ------------------------------------------------------------------- |
| Email    | [webmaster.imajiner@gmail.com](mailto:webmaster.imajiner@gmail.com) |
| Username | imajiner                                                            |
| Password | user settings manual melalui WP Local                               |


### 1.2 Siapkan sumber design

1. Tanyakan ke user: pakai Figma MCP atau HTML.
2. Kalau Figma, minta link Figma dan pastikan Figma MCP sudah terhubung.
3. Kalau HTML, minta lokasi file HTML beserta asetnya.
4. Tanyakan apakah design sudah disetujui klien, dan catat jawabannya. Kalau ya, ikuti `SKILL.md` bagian Design yang sudah disetujui klien.
5. Lihat nama project dari nama site di LocalWP (`wp option get blogname`). Nama ini dipakai untuk prefix dan deskripsi child theme. Nama child theme selalu `Imajiner Core`. Kalau nama project kurang jelas, tanyakan ke user.
6. Catat nama project, nama child theme, dan prefix di `docs/project.md`.

### 1.3 Baca design

1. Ambil screenshot setiap halaman sebagai acuan.
2. Catat style global: warna, font, ukuran font, spacing, radius, shadow, dan button.
3. Catat lebar canvas dan margin konten di dalam canvas. Lebar canvas jadi variabel `--{prefix}-inner` dan margin jadi `--{prefix}-gutter`. Ukuran ini hanya untuk inner, container tetap penuh selebar layar. Catat juga elemen yang menyentuh tepi canvas (latar, foto, peta, pola), karena elemen ini dibuat penuh selebar layar.
4. Kalau design sudah disetujui klien, catat breakpoint, ukuran font, dan jaraknya di tiap ukuran layar, lalu pakai angka itu. Kalau belum, catat nilai yang tidak sesuai standar di `RULES.md` bagian Ukuran: padding, margin, gap, dan radius yang bukan kelipatan 8, ukuran heading ganjil, jarak section, dan radius inner yang tidak lebih kecil dari outer. Kalau canvas bukan 1440px, tanyakan ke user.

### 1.4 Petakan halaman dan konten

1. Cek nama canvas. `archive - {nama}` dan `single - {nama}` jadi custom post, sisanya jadi Pages. Pengecualian: berita atau artikel memakai Posts bawaan WordPress, dan produk memakai WooCommerce. Cocokkan juga dengan tabel konten yang berpotensi jadi custom post di `RULES.md` (Testimonial, Berita, Product, Projects, Portfolio, Gallery, Management, Type, Unit, Cluster), lalu konfirmasi ke user.
2. Pecah setiap halaman jadi section, lalu tentukan tag HTML5 yang tepat untuk tiap bagian.
3. Tandai bagian yang muncul dua kali atau lebih, seperti header, footer, call to action, card, button, dan judul section. Semua bagian ini wajib dibuat sebagai komponen. Catat daftarnya di `docs/project.md`.
4. Tandai slider (Swiper.js), termasuk deret yang isinya bisa bertambah, lalu form (Fluent Forms), video (embed), produk (WooCommerce), dan tombol WhatsApp (Joinchat).
5. Tentukan kode halaman untuk nama field (misalnya `hm`, `kt`, `g`), lalu buat daftar field ACF tiap halaman, custom post, halaman 404, halaman search, dan konten global. Catat juga teks halaman maintenance (judul dan deskripsi) untuk SeedProd.
6. Tanyakan semua fitur opsional dalam satu pesan, memakai tabel Daftar fitur di `FEATURES.md`. User cukup menjawab ya atau tidak. Dengan begitu struktur ACF cukup dibuat sekali.
7. Tanyakan cara pengecekan: per halaman, atau semua halaman selesai dulu (lihat `SKILL.md` bagian Cara kerja).
8. Tulis semua hasilnya di `docs/project.md`, termasuk pertanyaan untuk user.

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
4. Tanyakan ke user: "File plugin pro (ACF Pro, Astra Pro, Perfmatters) diambil dari mana?" Pertanyaan ini sekaligus izin memasang plugin berbayar. Kalau jawabannya link Google Drive dan connector Google Drive belum terhubung, minta user menghubungkannya dulu, lalu berhenti sampai terhubung. Plugin utama gratis dari WordPress.org di langkah 6 tidak perlu izin.
5. Install plugin berbayar dari sumber yang diberikan user, sesuai `RULES.md` bagian Plugin berbayar. Kalau sudah aktif, lewati:
   ```bash
    wp plugin is-active advanced-custom-fields-pro
    wp plugin is-active astra-addon
    wp plugin is-active perfmatters
   ```
6. Install plugin gratis dari WordPress.org sesuai daftar di `RULES.md` bagian Plugin. Langsung jalankan tanpa izin, setelah cek keamanan:
   ```bash
    wp plugin install classic-editor disable-admin-notices coming-soon creame-whatsapp-me shortpixel-image-optimiser autodescription user-role-editor white-label-cms fluentform honeypot wp-mail-smtp --activate
   ```
7. Cek semua plugin sudah aktif: `wp plugin list --status=active`. Tanyakan license key plugin berbayar ke user (agar user bisa input manual).
8. Install plugin opsional kalau dibutuhkan (izin dulu): WooCommerce untuk produk, WPCode untuk code opsional.
9. Hapus konten bawaan yang tidak dipakai seperti "Hello world!" dan "Sample Page", serta theme bawaan WordPress (Twenty Twenty-Five dan lainnya), izin dulu. Astra dan `Imajiner Core` tidak dihapus:
   ```bash
    wp theme list --field=name | grep '^twenty' | xargs -r wp theme delete
   ```
10. Atur zona waktu, bahasa, pendaftaran user, dan sembunyikan dari mesin pencari selama development:
    ```bash
    wp option update timezone_string Asia/Jakarta
    wp language core install id_ID --activate
    wp option update users_can_register 0
    wp option update blog_public 0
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
├── home.php                  Listing berita, kalau ada
├── single.php                Detail berita, kalau ada
├── 404.php                   Halaman 404
├── search.php                Halaman hasil search
├── searchform.php            Form search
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
│   │   ├── base.css          Dasar: reset, inner, section
│   │   ├── components.css    Varian button, card, form
│   │   ├── global.css        Header, footer, call to action
│   │   └── {halaman}.css     Style per halaman
│   ├── js/
│   │   ├── main.js           Script umum
│   │   └── {halaman}.js      Script per halaman
│   └── img/
│       ├── global/           Ikon umum
│       └── {halaman}/        Gambar yang posisinya dihitung script
│
├── template-parts/
│   ├── global/
│   │   ├── header.php        Header
│   │   ├── footer.php        Footer
│   │   ├── cta.php           Call to action
│   │   └── info.php          Informasi tambahan
│   ├── components/
│   │   ├── button.php        Tombol
│   │   └── card.php          Card
│   └── {halaman}/            Section per halaman
│       ├── hero.php
│       └── {section}.php
│
├── woocommerce/              Template produk, kalau ada
│   ├── archive-product.php   Listing produk
│   └── single-product.php    Detail produk
│
└── acf-json/                 Field group ACF
```

### 2.2 Global style

1. Atur style global di Customizer Astra sesuai design:
   1. Global, Colors: isi Global Palette dengan warna dari design. Catat pembagian `--ast-global-color-0` sampai `8` di `docs/project.md`.
   2. Global, Typography: font dan ukuran body serta H1 sampai H6 untuk desktop, tablet, dan mobile sesuai tabel di `RULES.md`.
   3. Global, Buttons: warna, font, padding, radius, dan hover button.
   4. Global, Container: lebar container, diisi 1440px.
2. Isi `variables.css` hanya dengan nilai yang tidak ada di Customizer: spacing, radius, shadow, dan durasi animasi. Warna, font, ukuran font, dan button tidak ditulis di sini.
3. Atur lebar inner dan padding sebagai variabel di `variables.css` (`--{prefix}-inner`, `--{prefix}-gutter`), lalu buat class `.inner` yang memakainya. Container (section, header, footer, hero, CTA) tetap penuh selebar layar, hanya isinya yang dibatasi `.inner`. Lebar inner 1440px, dengan padding kanan kiri sebesar margin design (misalnya 64px). Padding jadi 24px di bawah 1200px dan 16px di mobile. Tambahkan juga variabel jarak section (`--{prefix}-section`, `--{prefix}-section-lg`). Detailnya di `RULES.md` bagian Ukuran dan Layout.
4. Kalau design sudah disetujui klien, angka di langkah 1 sampai 3 diganti dengan angka dari design, termasuk breakpoint Astra (`RULES.md` bagian Style CSS).
5. Pastikan CSS child theme memakai `var(--ast-global-color-N)` untuk warna dan mewarisi font dari Astra.

### 2.3 Struktur dan field ACF

1. Buat Pages untuk halaman statis, lalu atur halaman depan sebagai halaman statis:
   ```bash
    wp option update show_on_front page
    wp option update page_on_front {id halaman depan}
   ```
   Kalau ada halaman berita atau artikel, atur juga halaman Posts: `wp option update page_for_posts {id halaman berita}`.
2. Buat custom post type dan taxonomy lewat ACF sesuai hasil tahap 1.4 dan aturan custom post di `RULES.md`. Berita dan artikel memakai Posts bawaan WordPress. Setelah itu jalankan `wp rewrite flush`.
3. Buat field group per halaman, per custom post, dan untuk halaman 404 dan search, sesuai daftar di tahap 1.4. Field halaman 404 dan search ditaruh di Options Page, karena keduanya bukan post. Setiap section punya toggle True / False berlabel "Show" dengan default aktif di bawah semua field isi section, lalu field Text berlabel "Section ID" dengan default kosong di paling bawah, dengan instruksi "Contoh: section-name". Buat juga satu field group "Informasi tambahan" untuk semua Pages (`RULES.md` bagian Tampil dan sembunyi).
4. Buat Options Page ACF untuk konten global (logo, link toko, media sosial, footer, call to action), serta untuk field halaman 404 dan search.
5. Buat form di Fluent Forms sesuai design, atur Email Notifications ke alamat dari user, lalu sediakan field ACF Select untuk memilih form-nya (lihat `RULES.md` bagian Form).
6. Buat menu navigasi di menu bawaan WordPress dan atur permalink `/%postname%/`. Kalau sudah terisi, izin dulu.
7. Susun semua field group sesuai `RULES.md` bagian Kerapian field ACF, lalu buka tiap halaman di admin dan pastikan field tampil di dalam kotak metabox (Style Standard, bukan Seamless), serta tab, urutan, lebar, label, dan Instructions sudah rapi.
8. Semua field yang dibuat di tahap ini nantinya diisi dengan konten dari design Figma atau HTML (teks, gambar, link, dan video) di tahap 2.6. Jangan hardcode konten itu di template, termasuk sebagai teks contoh atau fallback. Template hanya memanggil field.
9. Cek ini sebelum melapor:
   - [ ] Instructions maksimal 3 kata, dan kosong kalau labelnya sudah jelas.
   - [ ] Data yang rutin bertambah sudah jadi custom post, bukan Repeater.
   - [ ] Urutan tiap custom post sesuai `RULES.md` bagian Urutan daftar.

### 2.4 Komponen global

1. Buat header, footer, dan call to action di `template-parts/global/`. Buat button dan card di `template-parts/components/`.
2. Ganti header dan footer bawaan Astra dengan milik theme lewat `inc/layout.php`, agar tidak dobel. Di file yang sama, set layout konten Astra ke Full Width / Stretched (`astra_get_content_layout` = `page-builder`) dan tanpa sidebar (`astra_page_layout` = `no-sidebar`), agar `.ast-container` tidak membatasi lebar halaman.
3. Semua konten komponen diambil dari ACF. Menu navigasi diambil dari menu WordPress.
4. Pakai tag HTML5 semantik sesuai `RULES.md`.
5. Pastikan komponen tampil benar sebelum dipakai di halaman.

### 2.5 Build halaman

Tahap 2.5 sampai 2.7 diulang untuk setiap halaman: build, isi konten, lalu cek dengan design.

1. Kerjakan satu halaman dulu sampai selesai, baru pindah ke halaman berikutnya.
2. Halaman depan pakai `front-page.php`. Pages pakai `page-{slug}.php`. Custom post pakai `archive-{cpt}.php` dan `single-{cpt}.php`. Berita atau artikel pakai `home.php` dan `single.php`. Produk pakai `woocommerce/archive-product.php` dan `woocommerce/single-product.php`.
3. Tiap section dibuat di `template-parts/{halaman}/`, satu file per section, dan pakai komponen yang sudah ada.
4. Buat juga halaman wajib di luar design sesuai `RULES.md` bagian Halaman wajib di luar design: `404.php`, `search.php` dengan `searchform.php`, dan tampilan halaman maintenance di SeedProd. Maintenance mode tetap mati.
5. Pakai HTML5 semantik sesuai `RULES.md`. `<main>` ditulis di file halaman, isinya `<section>` dan `<article>`. `<div>` cukup untuk pembungkus layout.
6. Tidak ada konten hardcode. Semuanya dari field ACF, kecuali menu navigasi dari menu WordPress.
7. Setiap section dibungkus pengecekan toggle, dan setiap elemen dibungkus pengecekan field kosong, sesuai aturan tampil dan sembunyi di `RULES.md`.
8. Setiap section memakai `id` dari `np_section_id()` dengan ID bawaan yang ditentukan agent, sesuai aturan ID section di `RULES.md`.
9. Heading mengikuti hierarki `<h1>` sampai `<h6>` sesuai `RULES.md`: satu `<h1>`, judul section `<h2>`, judul di dalam section `<h3>`, tanpa loncat level.
10. Form memakai Fluent Forms, tidak ditulis manual dengan HTML.
11. Panggil `template-parts/global/info` di baris terakhir `<main>` semua Pages.
12. Animasi mengikuti `RULES.md` bagian Animasi.
13. Cek ini sebelum lanjut ke tahap 2.6:
    - [ ] Semua slider memakai Swiper.js.
    - [ ] Tidak ada teks, gambar, atau link yang ditulis langsung di template.
    - [ ] Semua teks di design punya field, jadi isinya bisa sama persis.

### 2.6 Isi konten

1. Export gambar dari design, lalu upload ke Media Library dengan alt yang terisi. Lakukan ini dulu, supaya field gambar di langkah berikutnya bisa langsung diisi.
2. Isi semua field halaman itu, termasuk field yang dibuat di tahap 2.3, dengan konten dari design Figma atau HTML. Teksnya harus sama persis. Konten masuk lewat field ACF, bukan ditulis langsung di template. Field gambar diisi dengan gambar dari Media Library yang sudah diupload.
3. Video tidak diupload ke Media Library. Minta user mengupload video ke YouTube atau platform lain, lalu isi field video dengan link embed-nya.

### 2.7 Cek dengan design

Lakukan ini setiap satu halaman selesai dibuat dan diisi kontennya.

1. Bandingkan hasil di desktop dengan screenshot design.
2. Cek tampilan di monitor besar dan kecil: 2560, 1920, 1440, 1366, 1200, 1024, 921, 768, 544, 375, 360, dan 320.
3. Pastikan tidak ada scroll horizontal.
4. Di setiap lebar, cek tidak ada gambar yang terpotong: foto hero, foto latar, ilustrasi lebar, peta, dan pola. Bagian penting gambar (gedung, orang, titik peta, rute) harus tetap terlihat utuh. Kalau terpotong, perbaiki sebelum lanjut.
5. Kalau design sudah disetujui klien, bandingkan ukuran font, jarak, dan breakpoint dengan design. Kalau belum, pastikan ukuran font di tablet dan mobile, padding kanan dan kiri di bawah 1200px, jarak section, kelipatan 8, dan radius bertingkat sesuai `RULES.md`.
6. Matikan toggle tiap section dan kosongkan field satu per satu. Section dan elemennya harus hilang, layout tetap rapi, dan console tetap bersih.
7. Cek ID section: field kosong pakai ID bawaan, field diisi langsung mengganti `id` di frontend, dan tidak ada ID kembar.
8. Cek urutan heading halaman itu, misalnya dengan `curl -s {url} | grep -oE '<h[1-6]'`. Harus ada satu `<h1>` dan levelnya tidak loncat.
9. Pastikan bagian yang berulang (button, card, judul section, dan lainnya) memanggil komponen, tidak ada markup yang disalin ulang, dan tidak ada teks, link, atau gambar yang ditulis langsung di komponen.
10. Cek informasi tambahan: kosong berarti tidak ada section tambahan. Coba dua baris dengan layout berbeda dan satu baris tanpa gambar. Semuanya tampil di paling bawah, sebelum footer. Hapus isi percobaan sesudahnya.
11. Kosongkan gambar di setiap jenis card dan pastikan penggantinya tampil, lalu kembalikan.
12. Cocokkan teks dengan design, harus sama persis.
13. Kalau ada yang beda, catat, perbaiki, lalu cek lagi.
14. Jalankan skill `imj-core-unused` untuk file halaman itu. Laporkan hasilnya dan hapus yang disetujui user. Kalau skill itu belum terpasang, minta user menjalankan `npx github:cendysaputra/deflow` dulu.
15. Laporkan halaman itu ke user dan tunggu persetujuan sebelum lanjut ke halaman berikutnya. Kalau user memilih semua halaman dulu, lewati langkah 14 (scan dilakukan sekaligus di tahap 3.1), catat hasil halaman ini di `docs/project.md`, lalu langsung lanjut.

### 2.8 Terjemahan

Hanya kalau ada bahasa kedua, dan dikerjakan setelah semua konten bahasa utama selesai.

1. Terjemahkan Pages, custom post, Options Page, menu, taxonomy, form, SEO, alt gambar, dan teks antarmuka theme.
2. Maknanya sama dengan bahasa utama, kalimatnya natural dan profesional, bukan terjemahan kata per kata.
3. Nama program dan istilah resmi tidak diterjemahkan. Catat daftarnya di `docs/project.md` supaya konsisten.
4. Slug memakai bahasa itu. Link di dalam konten mengarah ke halaman dalam bahasa yang sama.
5. Buka semua halaman dalam bahasa itu. Tidak boleh ada teks bahasa utama yang tertinggal, dan layout tetap rapi kalau kalimatnya lebih panjang.

## Step 3, Pengecekan

Mulai step ini setelah semua halaman di Step 2 selesai dan disetujui.

### 3.1 Cek bug dan fitur

1. Buka semua halaman, termasuk archive, single, dan halaman produk kalau ada.
2. Coba semua fitur: menu, menu mobile, slider, tab, accordion, form, button, dan link.
3. Pastikan tidak ada link rusak atau yang mengarah ke halaman 404.
4. Cek error PHP di `wp-content/debug.log` dan error di console browser.
5. Matikan toggle section dan kosongkan field di semua halaman. Section dan elemennya harus hilang tanpa merusak layout dan tanpa error di console.
6. Jalankan skill `imj-core-unused` untuk seluruh child theme, lalu hapus code dan file sisa yang disetujui user. Cek juga WPCode, Additional CSS, dan Astra Custom Layout, isinya harus sesuai catatan di `docs/project.md`.
7. Cek maintenance mode SeedProd (izin dulu sebelum dinyalakan): nyalakan, buka website di browser yang tidak login (harus tampil halaman maintenance), lalu matikan lagi.
8. Buka URL yang tidak ada (harus tampil halaman 404). Coba search dengan kata kunci yang ada hasilnya dan yang tidak ada hasilnya (harus tampil daftar hasil dan pesan hasil kosong).
9. Coba semua aksi admin di tiap custom post memakai post percobaan: tambah, edit, simpan, terbitkan, buang ke Trash, pulihkan, lalu hapus permanen post percobaan itu. Jangan memakai konten asli.
10. Kalau ada daftar dengan urutan manual, ubah angka Order, pastikan website ikut berubah, lalu kembalikan.
11. Coba semua fitur opsional yang dipilih di tahap 1.4, sesuai `FEATURES.md`.
12. Kalau ditemukan bug, catat, perbaiki, lalu cek lagi.

### 3.2 Optimasi gambar

1. Semua gambar pakai lazyload (`loading="lazy"`), kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Video tampil lewat embed, bukan file di Media Library. Embed yang tidak langsung terlihat pakai `loading="lazy"`.
3. Compress gambar yang lebih dari 200KB dengan lebar maksimal 1920px pakai ShortPixel Image Optimizer versi gratis ([download](https://downloads.wordpress.org/plugin/shortpixel-image-optimiser.latest-stable.zip), slug `shortpixel-image-optimiser`). API key atau lisensinya diinput sendiri oleh user. Kalau API key belum diisi, minta user mengisinya dulu, karena ShortPixel tidak bisa compress tanpa itu. Formatnya tidak harus WebP.
4. Saat mengganti gambar dengan versi compress, alt dan field yang memakainya jangan sampai berubah.

### 3.3 SEO

1. Pastikan The SEO Framework sudah aktif (dipasang di tahap 2.1): `wp plugin is-active autodescription`.
2. Atur judul situs, tagline, dan format judul halaman.
3. Isi meta title dan meta description tiap halaman.
4. Atur gambar Open Graph untuk tampilan saat link dibagikan ke media sosial.
5. Pastikan sitemap aktif dan bisa dibuka di `/sitemap.xml`.
6. Pastikan tiap halaman hanya punya satu `<h1>`, dan urutan heading tidak loncat.
7. Pastikan tidak ada file `robots.txt` fisik di root WordPress. Selama di lokal, `blog_public` tetap `0`, jadi `/robots.txt` memang memblokir seluruh website. Isi `/robots.txt` baru dicek di server production (tahap 5.3) sesuai `RULES.md` bagian SEO dan robots.txt.

## Step 4, Testing

### 4.1 Keamanan form

1. Pastikan semua form memakai Fluent Forms, tidak ada form HTML manual.
2. Pastikan WP Armour aktif dan melindungi semua form.
3. Kirim tes dari setiap form. Email harus sampai lewat WP Mail SMTP ke alamat yang diberikan user, dan submission-nya muncul di Fluent Forms, Entries.
4. Coba isi form dengan input berbahaya, misalnya `' OR 1=1 --` dan `<script>alert(1)</script>`. Form harus menolaknya atau mengirimnya sebagai teks biasa.
5. Coba juga input kosong dan format yang salah. Pesan error harus jelas dan dalam Bahasa Indonesia.
6. Kalau ada pemrosesan input custom (hook Fluent Forms, AJAX, atau REST), pastikan pakai nonce, input di-sanitize, output di-escape, dan query database pakai `$wpdb->prepare()`.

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
   2. Plugin yang tidak dipakai sudah dihapus (izin dulu). Theme bawaan WordPress sudah dihapus.
   3. Maintenance mode SeedProd dalam keadaan mati, kecuali user meminta tetap aktif.
   4. URL site lokal dicatat di `docs/project.md` (`wp option get siteurl`).
4. Buat dua file di root project, yaitu folder yang berisi `wp-config.php`. `wp-config.php` lokal tidak ikut karena server memakai config sendiri. Folder `docs/`, `.git`, dan `.claude` juga tidak ikut, agar tidak bisa dibuka orang lewat domain:
   ```bash
    wp db export database.sql
    tar -czf project.tar.gz \
      --exclude=./wp-config.php --exclude=./database.sql --exclude=./project.tar.gz \
      --exclude=./docs --exclude=./.git --exclude=./.claude .
   ```
5. Pastikan kedua file berhasil dibuat dan ukurannya wajar. Cek isi arsip tidak memuat folder itu: `tar -tzf project.tar.gz | grep -E '^\./(docs|\.git|\.claude)/'` harus kosong.

### 5.2 Akses server lewat SSH

1. Kalau server dikelola RunCloud, jalankan skill `imj-core-runcloud` dulu untuk menyiapkan web app, database, dan akses SSH. Folder tujuannya adalah `rootPath` dari RunCloud.
2. Minta data akses SSH ke user: host, port, username, dan folder tujuan (document root domain). Kalau folder tujuan belum ada di server, agent yang membuatnya di tahap 5.3. Login pakai SSH key atau password dari user.
3. Data akses dan password tidak ditulis di repo, `docs/project.md`, atau file lain.
4. Tes koneksi (izin dulu):
   ```bash
    ssh -p {port} {user}@{host} "pwd && wp --info"
   ```
5. Kalau SSH gagal (ditolak, timeout, atau user tidak punya akses), berhenti dan laporkan ke user: host dan user yang dicoba, serta pesan error-nya. Jangan mencoba cara lain seperti FTP atau panel hosting tanpa arahan user.
6. Kalau SSH berhasil tapi WP-CLI tidak tersedia di server, laporkan juga ke user sebelum lanjut.

### 5.3 Upload dan setup di server

Nama database dan user database sama dengan nama project dalam format camelCase yang diawali huruf kecil. Contoh: project "Name Project" menjadi `nameProject`, bukan `NameProject`.

1. Buat database `nameProject` dan user database `nameProject`. Kalau user SSH tidak punya akses membuat database, minta user membuatnya di panel hosting dengan nama itu. Kalau hosting menambah prefix otomatis (misalnya `cpuser_nameProject`), bagian setelah prefix tetap `nameProject`, lalu laporkan nama lengkapnya ke user.
2. Password database dibuat atau diberikan oleh user, dan tidak ditulis di repo atau `docs/project.md`.
3. Upload file ke folder home di server, bukan ke folder publik:
   ```bash
    scp -P {port} project.tar.gz database.sql {user}@{host}:~/
   ```
4. Di server, buat dulu folder tujuan kalau belum ada, ekstrak project ke sana, buat `wp-config.php`, lalu import database. Kalau folder tujuan sudah ada dan berisi file, berhenti dan tanyakan ke user sebelum menimpa:
   ```bash
    mkdir -p {document root}
    tar -xzf ~/project.tar.gz -C {document root}
    cd {document root}
    wp config create --dbname=nameProject --dbuser=nameProject --dbpass='{password dari user}' --dbhost=localhost
    wp db import ~/database.sql
   ```
   Kalau prefix tabel di lokal bukan `wp_`, tambahkan `--dbprefix={prefix}` saat `wp config create`.
5. Ganti URL lokal ke domain asli. Jalankan dulu dengan `--dry-run` untuk melihat jumlah perubahan, lalu tanpa `--dry-run`:
   ```bash
    wp search-replace '{url lokal}' '{url domain}' --all-tables --skip-columns=guid --dry-run
    wp search-replace '{url lokal}' '{url domain}' --all-tables --skip-columns=guid
   ```
   URL domain memakai `https://` kalau SSL sudah terpasang.
6. Pastikan `WP_DEBUG` bernilai `false`, lalu jalankan `wp rewrite flush`.
7. Izinkan mesin pencari (izin dulu): `wp option update blog_public 1`, lalu cek `/robots.txt` sesuai `RULES.md`.
8. Password user `imajiner` di server diatur manual oleh user. Agent tidak mengubahnya.
9. Aktifkan plugin cache seperti LiteSpeed Cache kalau servernya mendukung (izin dulu).
10. Hapus `project.tar.gz` dan `database.sql` dari server dan dari root project lokal.
11. Pastikan catatan project tidak bisa dibuka dari domain: `{url domain}/docs/project.md` harus 404.
12. Kalau form masih memakai alamat email sementara, minta alamat akhir ke user, ganti di Fluent Forms, lalu kirim tes.
13. Buka semua halaman di domain asli untuk memastikan tidak ada yang rusak, lalu laporkan hasilnya ke user beserta daftar plugin yang aktif.

## Halaman dianggap selesai

1. Desktop sama dengan design.
2. Layar di bawah 1200px, tablet, dan mobile rapi tanpa scroll horizontal.
3. Monitor besar (1920 dan 2560) dan layar kecil tidak memotong gambar penting.
4. Semua konten dari ACF, tidak ada yang hardcode. Bagian yang berulang memakai komponen.
5. Setiap section punya toggle "Show" dan field "Section ID", setiap halaman di Pages punya field "Informasi tambahan", dan field kosong tidak menampilkan elemennya.
6. Sudah pakai HTML5 semantik, dan heading mengikuti hierarki `<h1>` sampai `<h6>` tanpa loncat.
7. Class dan id pakai format kebab-case.
8. Tidak ada code, file, atau HTML yang tidak terpakai (sudah di-scan dengan `imj-core-unused`).
9. Semua nilai pakai variabel CSS. Warna dari `var(--ast-global-color-N)`, font dan button dari Customizer Astra, tidak ada yang di-hardcode.
10. Ukuran mengikuti design yang sudah disetujui klien. Kalau belum disetujui, sesuai standar di `RULES.md` bagian Ukuran: jarak section 120px atau 160px (72px di tablet dan mobile), padding, margin, gap, dan radius kelipatan 8 (4 kalau perlu), heading angka genap, dan radius inner lebih kecil dari outer.
11. Gambar pakai lazyload dan sudah di-compress. Video memakai embed.
12. Meta SEO sudah terisi.
13. Form memakai Fluent Forms, submission tersimpan di Entries, aman, dan CSP tidak menyebabkan error.
14. Tidak ada error PHP, JavaScript, dan console.