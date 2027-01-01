# RULES.md

Aturan yang berlaku untuk semua pekerjaan di project ini. Aturan di sini umum untuk project Laravel dengan CMS apa pun. Kalau project memakai Sunrice CMS, baca juga `SUNRICE.md` untuk cara teknisnya.

## Laravel dan project

1. Pakai Laravel dengan CMS untuk mengelola konten. Syaratnya PHP 8.4 dan Laravel 13.
2. Nama project dipakai di tiga tempat: `APP_NAME` di `.env` berisi `{Nama Project}`, lalu `name` di `composer.json` dan `package.json` berisi `{nama-project}`.
3. Semua code ditulis di dalam project: `app/`, `resources/`, `routes/`, dan `config/`.
4. Jangan ubah isi `vendor/`, `public/vendor/`, dan `node_modules/`. Perubahan dilakukan lewat cara resmi Laravel dan CMS, misalnya publish, config, dan override template.
5. Nama custom yang bisa bentrok, seperti helper PHP, config key, event JS, dan key storage, pakai prefix project (lihat Penulisan prefix).
6. Database di lokal memakai SQLite, dengan file `database/database.sqlite`.

### Penulisan prefix

Prefix project cukup satu singkatan, misalnya `np` untuk "Nusa Prima". Tanda pemisahnya mengikuti tempat prefix itu ditulis:

| Dipakai di | Pemisah | Contoh |
|---|---|---|
| Helper PHP, variabel PHP, config key, key cache dan session | `_` | `np_format_phone()`, `$np_items`, `np_menu_cache` |
| Class CSS custom, id, atribut `data-*`, event JS, key `localStorage` | `-` | `.np-header`, `#np-main-menu`, `data-np-slider`, `np-menu-open`, `np-theme` |

1. Tanda `-` tidak boleh dipakai di nama function dan variabel PHP, karena dibaca sebagai tanda kurang.
2. Nama field CMS tidak memakai prefix project, tetapi kode halaman (lihat Penamaan field).
3. Class dan Blade component bawaan project (misalnya `<x-button>`, `section`, `btn`) tidak perlu prefix, karena tidak berisiko bentrok.
4. Contoh code di file ini memakai prefix `np` dan variabel `$values`. Ganti prefix dengan milik project, dan sesuaikan nama variabel dengan cara CMS mengirim data ke template.

## Susunan file

| File atau folder | Isi |
|---|---|
| Layout utama | Head, header, main, footer. Lokasinya mengikuti CMS. Tanpa aturan CMS: `resources/views/layouts/app.blade.php` |
| Template halaman dan collection | Lokasinya mengikuti CMS. Tanpa aturan CMS: `resources/views/pages/` dan `resources/views/{collection}/` |
| `resources/views/sections/{halaman}/` | Section per halaman, satu file per section |
| `resources/views/global/` | Header, footer, dan call to action |
| `resources/views/components/` | Komponen kecil seperti button dan card |
| `resources/views/errors/` | Halaman 404, 500, dan maintenance (503) |
| `resources/css/app.css` | Daftar import dan `@source` saja |
| `resources/css/theme.css` | Token `@theme` dan varian layar |
| `resources/css/base.css` | Gaya dasar elemen dan `@utility` |
| `resources/css/animations.css` | `@keyframes` dan gaya animasi bersama |
| `resources/css/components/`, `resources/css/pages/` | CSS yang tidak bisa ditulis dengan utility, misalnya ornamen. Dibuat hanya kalau perlu |
| `resources/js/app.js` | Script umum dan init komponen |
| `resources/js/{halaman}.js` | Script per halaman, misalnya slider |
| `public/img/` | Ikon antarmuka, gambar yang posisinya dihitung script, dan gambar halaman 500 |
| `docs/structure.json` | Struktur dan konten CMS, kalau CMS mendukung export dan import struktur (misalnya Sunrice) |
| `docs/project.md` | Catatan dan progress project |

1. Template halaman hanya memanggil section dengan `@include`. Isi section ada di `resources/views/sections/{halaman}/`.
2. Gambar konten disimpan di media library CMS dan dipilih lewat field. Gambar hiasan yang mungkin diganti user (latar, garis, ornamen) juga dibuat jadi field. Yang tetap di `public/img/` hanya ikon antarmuka, gambar yang posisinya dihitung script, dan gambar halaman 500.
3. Route welcome bawaan Laravel di `routes/web.php` dihapus agar halaman depan CMS tampil.

Daftar file lengkapnya ada di `PLAN.md` tahap 2.1.

## Keputusan yang sudah tetap

Hal di bawah ini sudah diputuskan. Agent langsung menjalankannya sesuai tabel dan tidak menanyakannya lagi ke user.

| Topik | Keputusan |
|---|---|
| Database lokal | SQLite (`database/database.sqlite`). Tidak pindah ke MySQL kecuali user memintanya |
| Isi `vendor/` | Tidak pernah ditambal. Kalau ada bug di CMS atau package lain, cari jalan lewat config, publish, atau override template. Kalau tidak ada jalan resmi, laporkan bug-nya ke user, jangan tanya "mau ditambal atau tidak" |
| CSS bawaan CMS di layout | Diganti dengan `@vite(['resources/css/app.css', 'resources/js/app.js'])` sebagai bagian tahap 2.1. Layout hasil publish adalah milik project, jadi tidak perlu izin |
| Nama project dan prefix | Agent mengusulkan sendiri dari `APP_NAME` atau nama folder project, contohnya "Nusa Prima" dengan prefix `np_`. User cukup mengonfirmasi. Ditanyakan dari awal hanya kalau namanya benar-benar tidak jelas. Setelah dikonfirmasi dan tercatat di `docs/project.md`, jangan ditanyakan lagi |
| Bahasa situs | Indonesia: `APP_LOCALE=id` dan bahasa utama CMS `id`. Kalau bahasa utama CMS masih `en`, ganti di tahap 2.1 sebelum ada konten, dengan cara resmi CMS-nya. Bahasa kedua ditanyakan sekali di tahap 1.4 bersama fitur opsional lain |
| Repository git | Wajib ada, karena file deployment dibuat dengan `git archive`. Kalau project belum punya `.git`, jalankan `git init` di tahap 1.1 tanpa bertanya |
| Bug di package (termasuk CMS) | Diatasi di code project, misalnya override class di `app/` lalu didaftarkan di `bootstrap/app.php`. Bug-nya dicatat di `docs/project.md` dan dilaporkan ke user untuk diteruskan ke pembuat package. Override ini sementara: begitu package merilis perbaikannya, update package, hapus override beserta pendaftarannya, lalu tes ulang tanpa override |
| Fitur bawaan CMS | Kalau CMS sudah menyediakan fitur (template halaman, search, form, SEO, sitemap, CSP, header keamanan), fitur itu yang dipakai. Dibuat sendiri hanya kalau CMS tidak menyediakannya |
| CMS tertentu | Kalau project memakai CMS yang punya aturan sendiri, cara teknisnya mengikuti CMS itu. Untuk Sunrice, ikuti `SUNRICE.md` |
| Cadangan database | Dibuat hanya sebelum mengubah struktur yang sudah berisi data (menghapus atau memindahkan field, ganti bahasa utama, update CMS). Simpan satu salinan di luar folder project dengan cara di `PLAN.md` tahap 5.1, bukan dengan `cp`. Import pertama dan perubahan kecil tidak perlu cadangan |
| Folder `docs/` di Git | Ditanyakan sekali di tahap 1.1. Kalau user memilih tidak, tambahkan `docs/` ke `.gitignore` dan ingatkan bahwa isinya tidak punya cadangan |
| Urutan collection | Tanggal upload, terbaru di atas. Urutan manual hanya kalau diaktifkan di CMS. Template mengikuti pengaturan CMS dan tidak mengurutkan sendiri |
| Asset hasil publish di `public/vendor/` | Tidak diedit manual. Perubahan yang muncul setelah perintah resmi CMS (misalnya publish asset setelah update) itu wajar. Kalau folder ini sudah masuk Git, perubahannya ikut di-commit |
| Swiper.js dan library lain | Di-install hanya kalau sudah tercatat dibutuhkan di tahap 1.4, tidak di-install di awal untuk jaga-jaga. Semua slider wajib memakai Swiper.js, tidak dibuat sendiri |
| Field halaman 404, maintenance, dan search | Dibuat sebagai konten global CMS, satu per halaman, pada tahap 2.3. Tidak dibuat sebelum tahap 2.3 |

### File dan data yang dilindungi

1. `docs/project.md` dan `docs/structure.json` (kalau ada) tidak pernah dihapus, termasuk saat membersihkan file sisa. Yang boleh dihapus dari `docs/` hanya file percobaan seperti `docs/contoh.json`.
2. Data CMS tidak dihapus langsung dari tabel database (misalnya tabel activity log atau cache). Hapus lewat admin CMS atau perintah resmi CMS, dan bersihkan cache dengan `php artisan cache:clear` atau `php artisan optimize:clear`.
3. Kalau user meminta pembersihan, sebutkan dulu apa saja yang akan dihapus, lalu tunggu persetujuan.

## Pengaturan Laravel

| Kunci di `.env` | Isi |
|---|---|
| `APP_NAME` | `{Nama Project}` |
| `APP_URL` | URL site lokal, misalnya `http://{nama-project}.test` |
| `APP_LOCALE` | `id` |
| `DB_CONNECTION` | `sqlite` |

1. Zona waktu diatur di `config/app.php` (`'timezone' => 'Asia/Jakarta'`), bukan di `.env`. Laravel 13 tidak membaca `APP_TIMEZONE` dari `.env`.
2. File `.env` tidak masuk Git dan tidak ikut di file deployment.
3. Di production, `APP_ENV=production` dan `APP_DEBUG=false`.
4. Pendaftaran user dari publik tidak dibuka. User admin dibuat manual oleh user dengan perintah resmi CMS (lihat `PLAN.md` tahap 1.1). Agent tidak membuat user admin dan tidak menulis password-nya.

## Package

Package utama, dipasang di setiap project:

| Package | Fungsi |
|---|---|
| CMS project, misalnya Sunrice CMS (`sunrice/admin`, `sunrice/cms`) | Admin, field konten, collection, taxonomy, global, dan menu. Kalau project belum punya CMS, usulkan Sunrice ke user |
| Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`) | Semua styling, lewat Vite. Wajib di-install di awal project (lihat `PLAN.md` tahap 2.1) |
| Vite | Build CSS dan JS |

Package opsional, dipasang sesuai kebutuhan project:

| Package | Fungsi |
|---|---|
| Swiper.js | Slider, kalau ada di design atau ada deret yang isinya bisa bertambah |
| `spatie/laravel-sitemap` | Sitemap, hanya kalau CMS belum menyediakannya |

Semua package di-install setelah dapat izin user. Package di luar daftar ini juga harus izin dulu.

## Script tambahan

Selama development, semua code ditulis di file project. Script pihak ketiga seperti Google Analytics, pixel, dan kode verifikasi diperlakukan sebagai tambahan setelah development selesai.

1. ID atau kuncinya disimpan di `.env`, lalu dibaca lewat file `config/`. Jangan ditulis langsung di template.
2. Script dimuat lewat satu partial, misalnya `resources/views/global/scripts.blade.php`.
3. Kalau ID kosong, script tidak dirender.
4. Setiap script tambahan dicatat di `docs/project.md`: nama, fungsi, dan sumbernya, agar bisa didaftarkan di CSP.
5. Script dan style inline selalu diberi nonce CSP (`Vite::cspNonce()`, atau helper dari CMS seperti `cms_nonce()` di Sunrice). Jangan pakai event handler inline seperti `onclick=""` atau link `javascript:`, karena tidak jalan saat CSP aktif.

## Konten dan CMS

1. Tidak ada konten yang di-hardcode. Ini berlaku untuk background image, background video, judul, deskripsi, gambar, video, label button, link, dan lainnya.
2. Semua konten dibuat jadi field di CMS, kecuali menu navigasi yang memakai menu CMS. Field dibuat sesuai isi masing-masing halaman.
3. Kalau CMS mendukung export dan import struktur, struktur dan konten ditulis di `docs/structure.json`. Selalu cek dengan mode uji coba (`--dry-run`) dulu sebelum import.
4. Collection dan taxonomy dibuat lewat CMS, bukan dengan model dan migration sendiri.
5. Rename field lewat cara resmi CMS supaya nilainya ikut pindah.
6. Setiap section dan setiap field mengikuti aturan tampil dan sembunyi di bawah.
7. Output di-escape dengan `{{ }}`. Rich text dicetak dengan `{!! !!}` hanya kalau CMS sudah membersihkannya saat disimpan (cek di dokumentasinya). Kalau tidak, bersihkan dulu. Field bertipe code tidak dibersihkan, jangan dicetak mentah.
8. Halaman 404, maintenance, search, dan konten global juga punya field sendiri.
9. Tipe dan format tiap field mengikuti dokumentasi CMS yang dipakai.
10. Video tidak diupload ke media library. Video diupload dulu ke platform video (YouTube, Vimeo, atau lainnya) oleh user, lalu di website hanya ditampilkan lewat embed. Field video berisi link-nya.
11. Teks sama persis dengan design, termasuk tanda baca dan huruf besar. Jangan merapikan atau meringkas kalimat.
12. Data yang belum ada dari klien ditandai jelas, misalnya `[Nama]`, dan dicatat di `docs/project.md`.

### Tampil dan sembunyi

Berlaku di semua halaman, collection, dan konten global.

**Toggle per section**

1. Setiap section punya satu field toggle bertipe boolean, dengan default aktif.
2. Toggle aktif berarti section tampil. Toggle nonaktif berarti section tidak dirender sama sekali di frontend, termasuk pembungkusnya.
3. Nama field toggle memakai pola `{kode halaman}_tampil_{section}`, misalnya `hm_tampil_komunitas`.
4. Toggle ditaruh di bawah semua field isi section itu, dengan label "Show". Jangan ditaruh di atas field. Urutan grup field section: field isi, toggle "Show", lalu "Section ID".
5. Halaman yang belum pernah disimpan dianggap aktif. Section hanya disembunyikan kalau toggle memang dimatikan.

**ID section**

1. Setiap section punya satu field teks untuk ID, default kosong.
2. Field ID ditaruh paling bawah di grup field section itu, setelah toggle "Show", dengan label "Section ID" dan instruksi "Contoh: section-name".
3. Nama field ID memakai pola `{kode halaman}_id_{section}`, misalnya `hm_id_komunitas`.
4. Agent menentukan ID bawaan (fallback) untuk setiap section di template, dalam format kebab-case sesuai nama section, misalnya `komunitas`.
5. Kalau field kosong, `id` section memakai ID bawaan. Kalau field diisi user, `id` langsung diganti dengan isi field itu.
6. Isi field dibersihkan dengan `Str::slug()`, jadi spasi dan huruf besar otomatis berubah ke format kebab-case. Kalau hasilnya kosong, pakai ID bawaan.
7. ID section dipakai untuk link anchor, misalnya `#komunitas` di menu. ID dalam satu halaman tidak boleh kembar.

**Informasi tambahan**

Setiap halaman statis punya field berulang "Informasi tambahan", supaya user bisa menambah section sendiri tanpa mengubah template.

1. Field ditaruh paling bawah di daftar field halaman, setelah semua grup section dan sebelum pengaturan SEO. Default kosong.
2. Setiap baris berisi judul (`text`), deskripsi (rich text), gambar, dan layout: gambar kanan, kiri, atas, atau bawah. Jumlah barisnya bebas.
3. Nama fieldnya sama di semua halaman, yaitu `informasi_tambahan`, tanpa kode halaman. Dengan begitu komponennya cukup dipanggil sekali di layout utama, setelah isi halaman dan sebelum footer, bukan di setiap template.
4. Satu baris tampil sebagai satu section dengan `container` dan jarak yang sama seperti section lain. Baris tanpa gambar tampil sebagai teks saja. Baris kosong tidak dirender.
5. Di tablet dan mobile, gambar kiri dan kanan jadi satu kolom.
6. Judul memakai `<h2>`. Heading di dalam deskripsi mulai dari `<h3>`, tidak boleh `<h1>`.
7. Deskripsi dicetak dengan `{!! !!}` hanya kalau CMS sudah membersihkannya saat disimpan. Kalau tidak, bersihkan dulu sebelum dicetak.
8. Style isi rich text (paragraf, list, link, heading, kutipan) dibuat sekali di `resources/css/components/rich-text.css`, dipakai juga untuk rich text lain.
9. Dibuat sebagai satu komponen, misalnya `<x-section-info>`.

**Field kosong**

1. Kalau field kosong, elemennya tidak dirender di frontend, termasuk pembungkus, label, dan ikon pendampingnya. Pengecualian: gambar card (lihat bagian Card dan daftar).
2. Kalau semua field dalam satu blok kosong, blok itu juga tidak dirender.
3. Field berulang tanpa isi tidak merender list atau slider kosong.
4. Layout tetap rapi saat ada elemen yang hilang.

**Tanpa error di console**

1. Section atau elemen yang disembunyikan tidak boleh menimbulkan error di console browser atau error di log Laravel.
2. JavaScript mengecek dulu apakah elemennya ada sebelum dijalankan.
3. CSS dan JS milik section yang disembunyikan tidak boleh merusak section lain.

Contoh:

```blade
@if ($values['hm_tampil_hero'] ?? true)
    <section id="{{ Str::slug($values['hm_id_hero'] ?? '') ?: 'hero' }}" class="section">

        @if (! empty($values['hm_hero_judul']))
            <h1 class="text-h1 text-heading">{{ $values['hm_hero_judul'] }}</h1>
        @endif

    </section>
@endif
```

Di layout utama, `$info` berisi field `informasi_tambahan` halaman yang sedang dibuka (cara membacanya di Sunrice ada di `SUNRICE.md`):

```blade
<main>
    @yield('content')

    <x-section-info :items="$info ?? []" />
</main>
```

```js
// Slider testimoni
const slider = document.querySelector('[data-testimoni-slider]');

if (slider) {
  new Swiper(slider);
}
```

### Penamaan field

Nama field pakai snake_case dengan susunan `{kode halaman}_{section}_{isi}`.

| Bagian | Contoh |
|---|---|
| Kode halaman, 1 sampai 2 huruf | `hm` untuk beranda, `kt` untuk kontak, `g` untuk global |
| Field biasa | `hm_hero_judul`, `kt_bantuan_tombol`, `g_logo` |
| Toggle section | `hm_tampil_komunitas` |
| ID section | `hm_id_komunitas` |
| Informasi tambahan halaman | `informasi_tambahan`, sama di semua halaman |
| Isi berulang | `hm_keunggulan` dengan sub field `judul` dan `teks` |
| Alt gambar khusus | `hm_hero_visual_alt` |

1. Daftar kode halaman dicatat di `docs/project.md` agar tidak ada yang kembar.
2. Field berulang hanya untuk isi yang jumlahnya tetap, misalnya tiga keunggulan di satu section. Data yang rutin ditambah atau diganti (testimoni, FAQ, manajemen, penghargaan, lowongan, laporan, dokumen) dibuat collection sendiri, dan kelompoknya memakai taxonomy. Collection tidak harus punya halaman detail. Kalau ragu, tanyakan ke user di tahap 1.4.
3. Konten global (logo, link toko, media sosial, footer, call to action) pakai konten global CMS.
4. Menu navigasi pakai menu CMS.

### Kerapian field

Field dipakai user untuk mengubah konten sendiri, jadi harus mudah dicari dan diisi, bukan sekadar ada. Cara teknisnya mengikuti CMS yang dipakai. Untuk Sunrice lihat `SUNRICE.md` bagian Struktur dan konten.

1. Field tiap section dikelompokkan dalam satu grup (tab, group, atau section, sesuai fitur CMS) berlabel nama section, misalnya "Hero" atau "Tentang Kami". Urutan grup sama dengan urutan section di frontend dari atas ke bawah.
2. Urutan field di dalam grup mengikuti urutan tampil di frontend, misalnya judul, deskripsi, gambar, lalu button. Toggle "Show" dan field "Section ID" selalu paling bawah grup. Field "Informasi tambahan" paling bawah halaman.
3. Label memakai bahasa Indonesia yang singkat dan mudah dipahami user awam, misalnya "Judul" atau "Gambar latar". Label tidak memakai nama field (`hm_hero_judul`) dan tidak mengulang nama section.
4. Instruksi (teks bantuan di bawah field) diisi hanya kalau menambah informasi, misalnya "Maksimal 2 baris" atau "Ukuran 1920×800px". Panjangnya 2 sampai 3 kata, tidak pernah kalimat. Kalau label sudah jelas, kosongkan. Berlaku juga untuk sub field berulang dan toggle "Show". Field "Section ID" selalu memakai "Contoh: section-name".
5. Field yang berpasangan disusun berdampingan lewat lebar field, dan setiap baris terisi penuh, misalnya gambar desktop dan mobile 50% dan 50%, label 33% dan judul 66%, atau "Show" 33% dan "Section ID" 66%. Teks panjang, rich text, dan field berulang tetap 100%.
6. Tipe field sesuai isinya: field gambar untuk gambar, field link untuk button (bukan dua field teks terpisah), `text` untuk judul satu baris, rich text untuk deskripsi, textarea untuk teks pendek beberapa baris tanpa format, dan toggle untuk tampil atau sembunyi.
7. Placeholder diisi contoh isi kalau membantu user.
8. Field yang hanya berlaku di kondisi tertentu ditampilkan dengan kondisi, misalnya field URL video hanya muncul kalau jenis media "Video".
9. Field section tidak dibuat wajib diisi, karena field kosong memang menyembunyikan elemennya. Wajib diisi hanya untuk isi utama collection, misalnya nama di testimonial.
10. Tidak ada field yang tidak dipakai di template, field kembar, atau field uji coba.
11. Setelah field selesai dibuat, buka halamannya di admin CMS dan cek: grup urut, lebar field rapi, serta label dan instruksi jelas.

## Halaman dan collection

Lihat nama canvas di Figma untuk menentukan jenis halamannya:

| Nama canvas | Dibuat sebagai |
|---|---|
| `archive - {nama}` | Halaman listing collection |
| `single - {nama}` | Halaman detail collection |
| Selain itu | Halaman statis |

1. Lokasi dan nama file template mengikuti cara CMS mencari template, supaya halaman otomatis memakai file yang benar. Contohnya di Sunrice, halaman statis ada di `cms/collections/pages/{slug}.blade.php` (lihat `SUNRICE.md`). Tanpa aturan CMS, pakai `resources/views/pages/{slug}.blade.php`, `resources/views/{collection}/index.blade.php`, dan `show.blade.php`.
2. Kalau design berupa HTML, tanyakan ke user mana yang archive dan mana yang single. Slug mengikuti nama file HTML, misalnya `tentang-kami.html` jadi `/tentang-kami`. Bahasa kedua memakai slug bahasa itu.
3. Kalau design memuat produk, buat collection produk. Kalau butuh keranjang dan pembayaran, tanyakan dulu ke user karena itu di luar cakupan CMS.

### Halaman wajib di luar design

Selain halaman dari design, setiap project wajib punya empat halaman ini, walaupun tidak ada di design:

| Halaman | Dibuat dengan | Isi |
|---|---|---|
| 404 | `resources/views/errors/404.blade.php` | Judul, deskripsi, dan button kembali ke beranda dari global CMS |
| 500 | `resources/views/errors/500.blade.php` | Judul, deskripsi, dan link ke beranda. Teks dari file bahasa di `lang/`, gambar dari `public/` |
| Maintenance | `resources/views/errors/503.blade.php`, tampil saat `php artisan down` | Logo, judul, dan deskripsi dari global CMS |
| Search | Fitur search CMS kalau ada. Kalau tidak ada, route `GET /search` dengan view `resources/views/search.blade.php` | Form search, jumlah hasil, daftar hasil, pagination, dan pesan kalau hasil kosong |

1. Kalau design punya tampilan untuk halaman ini, ikuti design. Kalau tidak ada, pakai style global dan komponen yang sudah ada (header, footer, card, button), lalu laporkan ke user bahwa tampilannya dibuat tanpa design.
2. Teks seperti judul, deskripsi, label button, placeholder form search, dan pesan hasil kosong berasal dari global CMS, tidak di-hardcode (kecuali halaman 500). Global ini ditulis di `docs/structure.json` pada tahap 2.3, satu global per halaman. Kalau teksnya tidak ada di design, tanyakan ke user.
3. Maintenance:
   1. Dinyalakan dengan `php artisan down --render="errors::503"`, supaya halamannya sudah di-render saat perintah dijalankan dan tetap tampil walaupun database sedang tidak bisa diakses. Matikan dengan `php artisan up`.
   2. Agent tidak menjalankan `php artisan down` tanpa izin user.
   3. Kalau user perlu tetap bisa membuka website selama maintenance, pakai opsi `--secret` dan berikan link-nya ke user. Jangan tulis secret-nya di file.
   4. Kalau user ingin menyalakannya dari CMS, dengan countdown atau mati otomatis, pakai cara di `FEATURES.md` bagian Maintenance dari CMS.
4. Search:
   1. Kalau CMS punya fitur search, pakai fitur dan view-nya. Jangan membuat route atau view search sendiri.
   2. Kalau tidak ada, buat route `GET /search` di `routes/web.php` dengan parameter `q`. Validasi panjang kata kunci, cari di judul dan isi halaman serta collection yang relevan, lalu batasi hasil dengan pagination.
   3. Tampilannya disesuaikan dengan design, memakai layout, komponen, dan class Tailwind project.
   4. Kata kunci dicetak dengan `{{ }}`, tidak pernah dengan `{!! !!}`.
5. Halaman 404 dan search tetap memakai layout utama dengan header dan footer.
6. Halaman 500 tidak membaca database, karena harus tetap tampil saat database bermasalah. Halaman ini tidak memakai layout utama, global CMS, menu, atau komponen yang membaca CMS.

## Komponen

Website dibangun dari komponen. Markup yang sama tidak boleh ditulis ulang di beberapa tempat, dan komponen tidak boleh berisi konten hardcode.

1. Elemen yang muncul dua kali atau lebih wajib dibuat satu Blade component, lalu dipanggil di mana pun dibutuhkan. Contohnya header, footer, call to action, card, button, judul section, dan item slider.
2. Komponen hanya berisi markup dan class Tailwind. Semua isinya (teks, link, gambar, ikon) dikirim lewat props atau slot, dan nilainya berasal dari field CMS. Komponen tidak membaca field halaman tertentu.
3. Perbedaan tampilan dibuat sebagai varian lewat prop, misalnya `variant="outline"`, bukan komponen baru yang isinya hampir sama.
4. Konten global seperti header, footer, dan call to action disimpan di satu tempat, jadi cukup diubah sekali.
5. Sebelum membuat komponen baru, cek dulu apakah sudah ada yang bisa dipakai. Daftar komponen dicatat di `docs/project.md`.
6. Header, footer, dan call to action disimpan di `resources/views/global/`. Komponen kecil dibuat sebagai Blade component di `resources/views/components/`, misalnya `<x-button>`.
7. Kalau komponen dipanggil tanpa isi wajibnya (misalnya button tanpa link), komponen tidak menampilkan apa pun.
8. Deretan class Tailwind yang sama tidak disalin ke banyak file. Kalau berulang, jadikan komponen.

### Card dan daftar

1. Gambar card yang kosong diganti logo situs di latar `#F5F5F5` (token `--color-placeholder`). Dibuat satu komponen dan dipakai di semua card. Tidak dipakai untuk logo perusahaan dan foto di belakang teks.
2. Judul card dan judul sorotan ikut menjadi link, bukan hanya gambarnya.
3. Ikon panah di akhir link menempel di kata terakhir (bungkus keduanya dengan `whitespace-nowrap`), supaya tidak turun sendiri ke baris baru di layar kecil.
4. Deret yang isinya bisa bertambah disiapkan jadi slider Swiper.js. Panah hanya muncul kalau isinya tidak muat.
5. Pagination lebih dari 5 halaman dipersingkat, misalnya `1 2 3 … 10`, dan tetap satu baris di layar 320px.

Contoh memanggil komponen button:

```blade
<x-button :href="$hero['button_url'] ?? null" variant="primary">
    {{ $hero['button_label'] ?? '' }}
</x-button>
```

Isi `resources/views/components/button.blade.php`:

```blade
@props(['href' => null, 'variant' => 'primary'])

@if ($href && trim($slot) !== '')
    <a href="{{ $href }}" {{ $attributes->class(['btn', 'btn-outline' => $variant === 'outline']) }}>
        {{ $slot }}
    </a>
@endif
```

## HTML5 semantik

Pakai tag sesuai fungsinya agar struktur halaman jelas.

| Tag | Dipakai untuk |
|---|---|
| `<header>` | Kepala situs, section, atau article |
| `<nav>` | Menu navigasi. Beri `aria-label` kalau ada lebih dari satu |
| `<main>` | Isi utama halaman, cukup satu per halaman |
| `<section>` | Blok konten yang punya judul |
| `<article>` | Item mandiri seperti card, post, produk, atau testimoni |
| `<aside>` | Konten pendukung seperti sidebar |
| `<footer>` | Kaki situs, section, atau article |
| `<figure>` | Gambar yang punya keterangan (`<figcaption>`) |
| `<ul>` `<ol>` | List dan grid item |
| `<div>` | Pembungkus layout yang tidak punya makna |

1. Heading mengikuti hierarki `<h1>`, `<h2>`, `<h3>`, dan seterusnya (lihat bagian Hierarki heading).
2. `<button>` untuk aksi, `<a>` untuk pindah halaman.
3. Semua gambar punya alt yang diisi di media library. Kalau kosong, pakai judul item. `alt=""` hanya untuk gambar hiasan. Semua input form punya `<label>`.
4. `<header>`, `<main>`, dan `<footer>` situs hanya boleh ada satu, dan ketiganya ditulis di layout utama.

### Hierarki heading

Heading selalu mengikuti hierarki `<h1>`, `<h2>`, `<h3>`, `<h4>`, dan seterusnya, di setiap halaman termasuk listing, detail, 404, search, dan maintenance.

| Level | Dipakai untuk |
|---|---|
| `<h1>` | Judul utama halaman, satu kali per halaman. Biasanya judul hero atau judul entry |
| `<h2>` | Judul tiap section |
| `<h3>` | Judul di dalam section, misalnya judul card, item FAQ, atau sub bagian |
| `<h4>` sampai `<h6>` | Sub bagian di bawahnya, kalau memang ada |

1. Urutan heading tidak boleh loncat, misalnya dari `<h2>` langsung ke `<h4>`.
2. Level heading ditentukan oleh struktur konten, bukan ukuran visual di design. Kalau ukurannya berbeda dari level heading, levelnya tetap dan ukurannya diatur dengan class ukuran, misalnya `<h2 class="text-h3">`.
3. Teks kecil di atas judul (eyebrow, label, kategori) bukan heading. Pakai `<p>` atau `<span>`.
4. Komponen yang punya judul (card, accordion) menerima prop level heading, agar levelnya sesuai tempat komponen itu dipakai.
5. Header, footer, dan menu tidak memakai heading, kecuali memang judul.

## Penulisan code

1. Pakai clean code. Nama jelas, tidak ada code dobel, tidak ada code yang tidak terpakai. Code yang tidak terpakai dicari dengan skill `imj-core-unused`.
2. Komentar di dalam code hanya 2 sampai 3 kata sebagai penanda bagian, pakai bahasa Indonesia, misalnya `// Slider testimoni`. Aturan lengkapnya ada di bagian Komentar di code.
3. Jangan menulis blok penjelasan atau "Catatan:" di akhir file. Penjelasan cara kerja, cara memanggil komponen, atau alasan sebuah keputusan ditulis di `docs/project.md`, bukan di file code.
4. Code ditulis rapi dan tidak bertumpuk. Beri satu baris kosong antar blok agar mudah dibaca.
5. Styling ditulis dengan class utility Tailwind langsung di Blade (lihat bagian Tailwind CSS). Class custom hanya untuk `@utility` dan penanda kondisi, dengan format kebab-case.
6. JavaScript pakai vanilla JS, kecuali memang butuh library.
7. Logic tidak ditulis di template. Template hanya menampilkan data, pengolahan data ada di controller, helper, atau view composer.

### Komentar di code

Komentar hanya penanda bagian, 2 sampai 3 kata. Jangan menulis komentar bergaya AI (AI slop).

| Jangan | Contoh yang dilarang |
|---|---|
| Menjelaskan ulang apa yang sudah jelas dari code | `// Loop setiap item lalu tampilkan` |
| Kalimat panjang atau lebih dari satu baris | `// Fungsi ini bertanggung jawab untuk mengambil data dan ...` |
| Menceritakan proses atau perubahan | `// Diperbaiki sesuai permintaan`, `// Sekarang pakai flex`, `// Ditambahkan untuk fix bug` |
| Catatan untuk user atau untuk diri sendiri | `// Catatan: pastikan field sudah diisi`, `// TODO: rapikan nanti` |
| Hiasan | Emoji, garis pemisah `=====` atau `-----`, huruf kapital semua, banner ASCII |
| Docblock otomatis di setiap function | `@param` dan `@return` yang hanya mengulang nama variabel |
| Komentar penutup tag | `<!-- end hero -->`, `// end if` |

1. Satu komentar untuk satu blok. Jangan beri komentar di setiap baris.
2. Kalau nama function, variabel, atau class sudah menjelaskan isinya, tidak perlu komentar sama sekali.
3. Tidak ada blok komentar penjelasan di awal maupun di akhir file, termasuk di Blade component dan section.
4. Komentar bawaan dari code Figma MCP, file HTML sumber, atau boilerplate dihapus, tidak disalin.

Contoh:

```blade
{{-- Hero --}}
<section class="section">
    <div class="container grid grid-cols-2 gap-48 max-tablet:grid-cols-1 max-tablet:gap-24">
        <h1 class="text-h1 text-heading">{{ $values['hm_hero_judul'] }}</h1>
    </div>
</section>
```

## Tailwind CSS

Semua styling memakai Tailwind CSS v4. File CSS dipecah per fungsi supaya tidak menumpuk, tetapi hasil build tetap satu file (lihat Susunan file).

1. Style ditulis sebagai class utility Tailwind langsung di Blade, misalnya `text-h1 text-heading py-section`.
2. Class utility memakai token project dari `@theme`, bukan nilai bawaan Tailwind atau nilai langsung (lihat Sistem variabel).
3. Responsive ditulis dengan varian project: `max-tablet:` dan `max-mobile:`. Desktop jadi gaya dasar, lalu tablet dan mobile menimpanya.
4. Pola yang berulang dibuat jadi Blade component, misalnya `<x-button>` dan `<x-card>`, agar deretan class tidak disalin ke banyak file.
5. `@utility` di `base.css` hanya untuk pola dasar yang dipakai di hampir semua section: `section`, `container`, dan `btn`.
6. Jangan menulis CSS biasa dengan selector class untuk styling yang bisa ditulis dengan utility. Kalau tidak bisa, misalnya isi rich text, ornamen, atau animasi khusus, pakai `@layer components` di `components/{nama}.css` atau `pages/{halaman}.css`, lalu daftarkan import-nya di `app.css`.
7. Kondisi dari JavaScript ditulis dengan class `is-*` dan varian Tailwind, misalnya `class="hidden [&.is-open]:block"`, atau atribut `data-*` dengan varian `data-[state=open]:`.

### Penamaan class custom

Class custom (nama `@utility`, class `is-*`) dan id ditulis dengan format kebab-case, yaitu huruf kecil semua dan antar kata dipisah satu tanda hubung.

| Benar | Salah |
|---|---|
| `section` | `Section` |
| `btn-outline` | `btn--outline` |
| `is-open` | `isOpen` |
| `#main-menu` | `#mainMenu` |

1. Variasi `@utility` pakai nama tambahan, misalnya `btn` dengan `btn-outline`.
2. Kondisi elemen pakai awalan `is`, misalnya `is-open` dan `is-active`.
3. Elemen yang dipakai JavaScript ditandai dengan atribut `data-*`, bukan dengan class.

## Sistem variabel

1. Nilai yang dipakai berulang disimpan sebagai token di `@theme` pada `resources/css/theme.css`. Contohnya warna, font, ukuran font, spacing, radius, dan shadow.
2. Setiap token otomatis menjadi class utility Tailwind. Contoh: `--color-primary` menjadi `text-primary` dan `bg-primary`, `--text-h1` menjadi `text-h1`, `--spacing-section` menjadi `py-section`.
3. Warna, font, ukuran teks, radius, shadow, dan breakpoint bawaan Tailwind dimatikan. Yang tersedia hanya token project.
4. Jangan pakai nilai langsung seperti `w-[123px]` atau `text-[#333]`. Kalau nilainya belum ada, tambahkan tokennya dulu. Inline style juga tidak dipakai.
5. Ukuran font tablet dan mobile diatur sekali di `theme.css` dengan menimpa token di media query, jadi `text-h1` otomatis mengecil tanpa menulis `max-tablet:` di setiap elemen.
6. Ukuran font ditulis dalam `rem`, bukan `px`. Lihat bagian Ukuran font dalam rem.

Contoh `resources/css/app.css`:

```css
@import 'tailwindcss';
@import './theme.css';
@import './base.css';
@import './animations.css';
@import './components/rich-text.css';
@import './pages/home.css';

@source '../**/*.blade.php';
```

Contoh `resources/css/theme.css`:

```css
/* Varian layar */
@custom-variant max-desktop (@media (max-width: 1199px));
@custom-variant max-tablet (@media (max-width: 921px));
@custom-variant max-mobile (@media (max-width: 544px));

@theme {
  /* Matikan bawaan */
  --color-*: initial;
  --font-*: initial;
  --text-*: initial;
  --radius-*: initial;
  --shadow-*: initial;
  --breakpoint-*: initial;

  /* Warna */
  --color-primary: #0f766e;
  --color-heading: #111827;
  --color-placeholder: #f5f5f5;

  /* Font */
  --font-body: 'Inter', sans-serif;

  /* Ukuran font */
  --text-h1: 3.5rem;
  --text-body: 1rem;

  /* Spacing */
  --spacing-section: 120px;
  --spacing-section-lg: 160px;
}

/* Ukuran tablet */
@media (max-width: 921px) {
  :root {
    --text-h1: 2.5rem;
    --text-body: 0.875rem;
    --spacing-section: 72px;
    --spacing-section-lg: 72px;
  }
}

/* Ukuran mobile */
@media (max-width: 544px) {
  :root {
    --text-h1: 2rem;
  }
}
```

Contoh `resources/css/base.css`:

```css
/* Link dan button */
@layer base {
  a,
  button,
  [role='button'] {
    cursor: pointer;
  }
}

/* Section */
@utility section {
  padding-block: var(--spacing-section);
}

@utility section-lg {
  padding-block: var(--spacing-section-lg);
}
```

Nilai warna, font, dan ukuran di contoh hanya ilustrasi. Isinya diambil dari design.

## Ukuran font dalam rem

1. Semua ukuran font ditulis dalam `rem`, termasuk token `--text-*` di desktop, tablet, dan mobile.
2. Kalau design memakai `px`, agent wajib mengubahnya ke `rem` dengan rumus `px ÷ 16`. Contoh: 56px jadi `3.5rem`, 18px jadi `1.125rem`, 14px jadi `0.875rem`.
3. Hasil pembagian ditulis apa adanya, maksimal 4 angka di belakang koma, tanpa dibulatkan ke ukuran lain. Pengecualian: heading dibulatkan dulu ke angka genap (lihat bagian Ukuran). Contoh: teks 15px jadi `0.9375rem`.
4. Font size di `html` tidak diubah, tetap bawaan browser 16px. Jangan pakai trik `html { font-size: 62.5%; }`.
5. Nilai `px` dari design boleh dicatat di `docs/project.md` sebagai referensi, tapi di code hanya `rem`.

## Ukuran

Bagian Ukuran, Layout, dan Style CSS berlaku untuk design yang belum disetujui klien. Kalau design sudah disetujui, angkanya mengikuti design (lihat `SKILL.md` bagian Design yang sudah disetujui klien).

1. Ukuran desktop mengikuti Figma atau HTML, kecuali yang diatur di bagian ini dan bagian Layout. Kalau design berbeda dari standar, pakai standar dan catat perbedaannya di laporan.
2. Padding, margin, gap, dan radius pakai kelipatan 8 di semua ukuran layar, misalnya 8, 16, 24, 32, 40, 48. Nilai design yang tidak pas dibulatkan ke kelipatan 8 terdekat.
3. Kelipatan 4 (4, 12, 20) hanya dipakai kalau kelipatan 8 tidak cocok, misalnya jarak icon dengan teks, isi badge, atau radius elemen kecil.
4. Di tablet dan mobile, lebar dan tinggi elemen juga pakai kelipatan 8.
5. Border jadi pengecualian, boleh 1px atau 2px.
6. Ukuran font heading (H1 sampai H6) selalu angka genap dalam `px` di semua ukuran layar, baru diubah ke `rem`. Angka ganjil atau desimal dari design dibulatkan ke angka genap terdekat, misalnya 45px jadi 46px (`2.875rem`). Tablet dan mobile mengikuti tabel di bagian Style CSS.

### Jarak section

| | Desktop, 922px ke atas | Tablet, 921px ke bawah | Mobile, 544px ke bawah |
|---|---|---|---|
| Padding atas dan bawah section | 120px atau 160px | 72px | 72px |

1. Di desktop, pilih 120px atau 160px yang paling dekat dengan design. Kalau design tidak jelas, pakai 120px.
2. Nilainya disimpan sebagai token `--spacing-section` (120px) dan `--spacing-section-lg` (160px) di `theme.css`, lalu diubah jadi 72px lewat media query `max-width: 921px`. Pakai class `section` atau `section-lg`.
3. Header, hero, dan footer boleh mengikuti design, tetap kelipatan 8.

### Radius bertingkat

1. Radius elemen di dalam (inner) harus lebih kecil dari radius pembungkusnya (outer), misalnya gambar di dalam card.
2. Rumusnya: radius inner = radius outer dikurangi padding. Contoh: card radius 24px dengan padding 16px, jadi radius gambarnya 8px.
3. Kalau hasilnya 0 atau kurang, pakai 4px atau 8px, selama tetap lebih kecil dari outer.
4. Bentuk pill dan lingkaran (button pill, badge, avatar) jadi pengecualian.

## Layout

| | Desktop, 1200px ke atas | Di bawah 1200px | Tablet, 921px ke bawah | Mobile, 544px ke bawah |
|---|---|---|---|---|
| Lebar canvas | Maksimal 1440px | Mengikuti layar | Mengikuti layar | Mengikuti layar |
| Padding kanan dan kiri | Mengikuti margin di design, misalnya 64px | 24px | 24px | 16px |

1. Canvas mengikuti frame Figma 1440px. Lebar maksimal `container` 1440px sudah termasuk padding kanan dan kiri, dan posisinya di tengah. Contoh: dengan margin design 64px, lebar konten di layar 1440px adalah 1312px.
2. Di layar lebih lebar dari 1440px, canvas tetap 1440px di tengah. Di layar 1200px sampai 1439px, padding tetap sama dan lebar konten ikut menyempit, jadi section dibuat dengan lebar fleksibel, bukan lebar `px` tetap dari Figma.
3. Di layar yang lebih kecil dari 1200px, padding kanan dan kiri jadi 24px, dan 16px di mobile.
4. Layar antara 922px dan 1199px, misalnya laptop kecil dan tablet landscape, tetap memakai susunan dan ukuran font desktop. Yang berubah hanya padding.
5. Nilai di atas disimpan sebagai variabel.
6. Kalau canvas di design bukan 1440px, tanyakan ke user sebelum lanjut.

## Style CSS

1. Style global seperti warna, font, ukuran, dan button mengikuti Figma atau HTML.
2. Ukuran font desktop mengikuti design, dengan heading selalu angka genap, lalu diubah ke `rem`. Tablet dan mobile pakai tabel di bawah, ditulis dengan menimpa token `--text-*` di media query (lihat Sistem variabel).
3. Breakpoint (atau breakpoint dari design yang sudah disetujui) ditulis sebagai varian Tailwind yang dibuat dengan `@custom-variant`: `max-tablet:` untuk `max-width: 921px` dan `max-mobile:` untuk `max-width: 544px`. Tambahan `max-desktop:` untuk `max-width: 1199px` hanya dipakai untuk padding kanan dan kiri.
4. Breakpoint bawaan Tailwind (`sm:`, `md:`, `lg:`) dimatikan dan tidak dipakai.
5. Tidak boleh ada scroll horizontal di ukuran layar mana pun.

| Elemen | Tablet | Mobile |
|---|---|---|
| H1 | 2.5rem (40px) | 2rem (32px) |
| H2 | 2rem (32px) | 1.5rem (24px) |
| H3 | 1.5rem (24px) | 1.25rem (20px) |
| H4 | 1.25rem (20px) | 1.125rem (18px) |
| H5 | 1rem (16px) | 1rem (16px) |
| H6 | 0.875rem (14px) | 0.875rem (14px) |
| Body | 0.875rem (14px) | 0.875rem (14px) |
| Label button | 0.875rem (14px) | 0.875rem (14px) |

Nilai `px` di dalam kurung hanya referensi. Di code ditulis `rem`.

## Gambar dan video

1. Semua gambar pakai lazyload (`loading="lazy"`), kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Setiap gambar punya atribut `width` dan `height` agar layout tidak bergeser saat dimuat.
3. Gambar di atas 200KB di-compress dengan lebar maksimal 1920px. Formatnya bebas (JPG, PNG, WebP, atau SVG), tidak harus WebP.
4. Video tidak diupload ke media library. User mengupload video ke YouTube, Vimeo, atau platform lain, lalu agent hanya memasang embed dari link di field CMS.
5. Embed video (`<iframe>`) yang tidak langsung terlihat saat halaman dibuka pakai `loading="lazy"`. Sumber embed didaftarkan di CSP (`frame-src`).
6. Kalau link video belum ada, tanyakan ke user. Jangan memakai file video lokal sebagai pengganti.

## Animasi

1. Elemen yang akan dianimasikan disembunyikan sebelum terlihat di layar, bukan saat animasinya mulai. Kalau tidak, section terlihat, hilang, lalu muncul lagi.
2. Penyembunyian hanya aktif kalau JavaScript jalan, misalnya lewat class di `<html>` yang dipasang script kecil di `<head>` (dengan nonce). Kalau script animasi gagal dimuat, isi tetap tampil setelah beberapa detik.
3. Elemen yang langsung terlihat saat halaman dibuka, terutama judul dan gambar hero, tidak menunggu lama untuk tampil.
4. Semua animasi mati kalau pengunjung memilih kurangi animasi (`prefers-reduced-motion`), dan isinya langsung tampil.
5. Animasi tanpa henti dijeda saat di luar layar (`IntersectionObserver`).
6. Semua yang mengikuti scroll memakai satu listener bersama, bukan satu listener per elemen.
7. Slider menghitung ulang posisi hanya saat lebar layar berubah. Tinggi layar di mobile berubah terus saat address bar muncul dan hilang.

## Fitur dan library

1. Semua slider pakai Swiper.js, termasuk yang sederhana. Jangan membuat slider sendiri.
2. Library lain boleh dipakai asal masih rutin di-update, aman, dan banyak penggunanya.
3. Minta izin dulu sebelum menambah library.
4. Library cukup dimuat di halaman yang membutuhkannya.

### Cek keamanan sebelum install

Berlaku untuk setiap library atau package baru, termasuk yang diminta langsung oleh user.

1. Sebelum install, cek dulu versi terbaru, tanggal update terakhir, dan catatan kerentanannya.
2. Sumber pengecekan: halaman resmi dan repository package itu, GitHub Security Advisories, `composer audit` untuk package Composer, dan `npm audit` untuk package npm.
3. Kalau ada indikasi kerentanan, jangan langsung install. Beri tahu user dulu: apa kerentanannya, versi mana yang terdampak, dan apakah sudah ada perbaikannya.
4. Sertakan saran, misalnya pakai versi yang sudah diperbaiki atau pakai package lain yang setara.
5. Keputusan install tetap di user. Kalau user tetap ingin lanjut, catat di `docs/project.md`.
6. Kalau pengecekan tidak bisa dilakukan, misalnya tidak ada akses internet, sampaikan ke user bahwa package itu belum dicek.

## Keamanan

1. Form publik (kontak, permintaan penawaran, pendaftaran) memakai fitur form dari CMS kalau ada, misalnya Forms Sunrice. Jangan membuat form dan route kirim sendiri kalau CMS sudah menyediakannya.
2. Form yang dibuat sendiri wajib `@csrf`, validasi dengan Form Request, middleware `throttle`, dan honeypot untuk menahan spam.
3. Query database pakai Eloquent atau query builder. Jangan menyambung input user langsung ke query mentah.
4. Content Security Policy memakai fitur CMS kalau ada (di Sunrice lewat `config/sunrice-cms.php`). Kalau tidak ada, pasang lewat middleware sendiri. Selalu dites dulu dalam mode Report-Only.
5. CSP tidak boleh membuat fitur atau halaman admin berhenti jalan.
