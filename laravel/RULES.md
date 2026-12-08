# RULES.md

Aturan yang berlaku untuk semua pekerjaan di project ini.

## Laravel dan project

1. Pakai Laravel dengan Sunrice CMS (`sunrice/admin` dan `sunrice/cms`). Syaratnya PHP 8.4 dan Laravel 13.
2. Nama project dipakai di tiga tempat: `APP_NAME` di `.env` berisi `{Nama Project}`, lalu `name` di `composer.json` dan `package.json` berisi `{nama-project}`.
3. Semua code ditulis di dalam project: `app/`, `resources/`, `routes/`, dan `config/`.
4. Jangan ubah isi `vendor/`, `public/vendor/`, dan `node_modules/`. Perubahan dilakukan lewat cara resmi Laravel dan Sunrice, misalnya publish, config, dan override template.
5. Nama custom yang bisa bentrok, seperti helper PHP, config key, event JS, dan key storage, pakai prefix project, misalnya `np_` atau `np-`.
6. Database di lokal memakai SQLite, dengan file `database/database.sqlite`.

## Susunan file

| File atau folder | Isi |
|---|---|
| `resources/views/cms/layout.blade.php` | Layout utama: head, header, main, footer |
| `resources/views/cms/` | Template halaman dan collection, mengikuti aturan nama Sunrice |
| `resources/views/sections/{halaman}/` | Section per halaman, satu file per section |
| `resources/views/global/` | Header, footer, dan call to action |
| `resources/views/components/` | Komponen kecil seperti button dan card |
| `resources/views/errors/` | Halaman 404 dan maintenance (503) |
| `resources/views/cms/search.blade.php` | Halaman hasil search dari fitur search Sunrice |
| `resources/css/app.css` | Tailwind CSS: token `@theme`, varian layar, dan `@utility` |
| `resources/js/app.js` | Script umum dan init komponen |
| `resources/js/{halaman}.js` | Script per halaman, misalnya slider |
| `public/img/` | Gambar dekorasi milik project seperti ikon dan ornamen, dipisah per halaman |
| `config/sunrice-cms.php` | Pengaturan Sunrice, termasuk sumber tambahan CSP (`site.csp.sources`) |
| `docs/structure.json` | Struktur dan konten CMS |
| `docs/project.md` | Catatan dan progress project |

1. Template halaman hanya memanggil section dengan `@include`. Isi section ada di `resources/views/sections/{halaman}/`.
2. Gambar konten disimpan di media library CMS dan dipilih lewat field. Folder `public/img/` hanya untuk gambar dekorasi.
3. Route welcome bawaan Laravel di `routes/web.php` dihapus agar halaman depan CMS tampil.

Daftar file lengkapnya ada di `PLAN.md` tahap 2.1.

## Keputusan yang sudah tetap

Hal di bawah ini sudah diputuskan. Agent langsung menjalankannya sesuai tabel dan tidak menanyakannya lagi ke user.

| Topik | Keputusan |
|---|---|
| Database lokal | SQLite (`database/database.sqlite`). Tidak pindah ke MySQL kecuali user memintanya |
| Isi `vendor/` | Tidak pernah ditambal. Kalau ada bug di Sunrice atau package lain, cari jalan lewat config, publish, atau override template. Kalau tidak ada jalan resmi, laporkan bug-nya ke user, jangan tanya "mau ditambal atau tidak" |
| `site.css` di `cms/layout.blade.php` | Diganti dengan `@vite(...)` sebagai bagian tahap 2.1. Template ini hasil publish milik project, jadi tidak perlu izin |
| Nama project dan prefix | Agent mengusulkan sendiri dari `APP_NAME` atau nama folder project, contohnya "Nusa Prima" dengan prefix `np_`. User cukup mengonfirmasi. Ditanyakan dari awal hanya kalau namanya benar-benar tidak jelas |
| Bahasa situs | Indonesia: `APP_LOCALE=id` dan bahasa utama CMS `id`. Kalau bahasa utama CMS masih `en`, ganti dengan `php artisan sunrice:switch-main-language id` di tahap 2.1, sebelum ada konten. Bahasa lain hanya kalau design memuatnya, dan baru ditanyakan saat itu |
| Repository git | Wajib ada, karena file deployment dibuat dengan `git archive`. Kalau project belum punya `.git`, jalankan `git init` di tahap 1.1 tanpa bertanya |
| Bug di package (termasuk Sunrice) | Diatasi di code project, misalnya override class di `app/` lalu didaftarkan di `bootstrap/app.php`. Bug-nya dicatat di `docs/project.md` dan dilaporkan ke user untuk diteruskan ke pembuat package |
| Sitemap dan CSP | Pakai fitur bawaan Sunrice: `/sitemap.xml` dibuat otomatis, CSP dan header keamanan diatur di `config/sunrice-cms.php`. Tidak membuat middleware CSP sendiri dan tidak install spatie |
| Halaman depan | Dipilih di admin (Settings → Site) dari entry Pages. Selama belum dipilih, `/` tampil 404. Template-nya `cms/collections/pages/home.blade.php` kalau slug-nya `home` |
| Swiper.js dan library lain | Di-install hanya kalau sudah terlihat dibutuhkan di design (tahap 1.4), tidak di-install di awal untuk jaga-jaga |
| Field halaman 404, maintenance, dan search | Dibuat sebagai global CMS di `docs/structure.json` pada tahap 2.3, dibaca lewat `Cms::global()`. Tidak dibuat sebelum tahap 2.3 |

### File dan data yang dilindungi

1. `docs/project.md` dan `docs/structure.json` tidak pernah dihapus, termasuk saat membersihkan file sisa. Yang boleh dihapus dari `docs/` hanya file percobaan seperti `docs/contoh.json`.
2. Data CMS tidak dihapus langsung dari tabel database (misalnya tabel activity log atau cache). Hapus lewat admin CMS atau perintah resmi Sunrice, dan bersihkan cache dengan `php artisan cache:clear` atau `php artisan optimize:clear`.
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
4. Pendaftaran user dari publik tidak dibuka. User admin dibuat manual oleh user dengan perintah artisan Sunrice (lihat `PLAN.md` tahap 1.1). Agent tidak membuat user admin dan tidak menulis password-nya.

## Package

Package utama, dipasang di setiap project:

| Package | Fungsi |
|---|---|
| Sunrice CMS (`sunrice/admin`, `sunrice/cms`) | Admin, field konten, collection, taxonomy, global, dan menu |
| Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`) | Semua styling, lewat Vite. Wajib di-install di awal project (lihat `PLAN.md` tahap 2.1) |
| Vite | Build CSS dan JS |

Package opsional, dipasang sesuai kebutuhan project:

| Package | Fungsi |
|---|---|
| Swiper.js | Slider, hanya kalau ada di design |

Semua package di-install setelah dapat izin user. Package di luar daftar ini juga harus izin dulu.

## Script tambahan

Selama development, semua code ditulis di file project. Script pihak ketiga seperti Google Analytics, pixel, dan kode verifikasi diperlakukan sebagai tambahan setelah development selesai.

1. ID atau kuncinya disimpan di `.env`, lalu dibaca lewat file `config/`. Jangan ditulis langsung di template.
2. Script dimuat lewat satu partial, misalnya `resources/views/global/scripts.blade.php`.
3. Kalau ID kosong, script tidak dirender.
4. Setiap script tambahan dicatat di `docs/project.md`: nama, fungsi, dan sumbernya, agar bisa didaftarkan di CSP.
5. Script dan style inline selalu diberi `nonce="{{ cms_nonce() }}"`. Jangan pakai event handler inline seperti `onclick=""` atau link `javascript:`, karena tidak jalan saat CSP aktif.

## Konten dan CMS

1. Tidak ada konten yang di-hardcode. Ini berlaku untuk background image, background video, judul, deskripsi, gambar, video, label button, link, dan lainnya.
2. Semua konten dibuat jadi field di Sunrice CMS, kecuali menu navigasi yang memakai menu CMS. Field dibuat sesuai isi masing-masing halaman.
3. Struktur (blueprint, fieldset, collection, taxonomy, global, menu) dan konten ditulis di `docs/structure.json`, lalu di-import dengan perintah Sunrice. Selalu jalankan `--dry-run` dulu.
4. Collection dan taxonomy dibuat lewat CMS, bukan dengan model dan migration sendiri.
5. Rename field hanya lewat `php artisan sunrice:rename-field`, agar nilainya ikut pindah.
6. Setiap section dan setiap field mengikuti aturan tampil dan sembunyi di bawah.
7. Output di-escape dengan `{{ }}`. Rich text sudah dibersihkan saat disimpan, jadi dicetak dengan `{!! !!}`. Field bertipe code tidak dibersihkan, jangan dicetak mentah.
8. Halaman 404, maintenance, search, dan konten global juga punya field sendiri.
9. Tipe dan format tiap field mengikuti `vendor/sunrice/cms/docs/fields.md`.

### Tampil dan sembunyi

Berlaku di semua halaman, collection, dan konten global.

**Toggle per section**

1. Setiap section punya satu field toggle bertipe boolean, dengan default aktif.
2. Toggle aktif berarti section tampil. Toggle nonaktif berarti section tidak dirender sama sekali di frontend, termasuk pembungkusnya.
3. Nama field toggle memakai pola `{kode halaman}_tampil_{section}`, misalnya `hm_tampil_komunitas`.
4. Toggle ditaruh paling atas di grup field section itu, dengan label "Show".
5. Halaman yang belum pernah disimpan dianggap aktif. Section hanya disembunyikan kalau toggle memang dimatikan.

**Field kosong**

1. Kalau field kosong, elemennya tidak dirender di frontend, termasuk pembungkus, label, dan ikon pendampingnya.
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
    <section class="section">

        @if (! empty($values['hm_hero_judul']))
            <h1 class="text-h1 text-heading">{{ $values['hm_hero_judul'] }}</h1>
        @endif

    </section>
@endif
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
| Isi berulang | `hm_testimoni` dengan sub field `nama` dan `teks` |
| Alt gambar khusus | `hm_hero_visual_alt` |

1. Daftar kode halaman dicatat di `docs/project.md` agar tidak ada yang kembar.
2. Isi berulang seperti slider, FAQ, dan testimoni pakai field berulang dari Sunrice.
3. Konten global (logo, link toko, media sosial, footer, call to action) pakai global CMS, dibaca lewat `Cms::global()`.
4. Menu navigasi pakai menu CMS, dibaca lewat `Cms::menu()`.

## Halaman dan collection

Lihat nama canvas di Figma untuk menentukan jenis halamannya:

| Nama canvas | Dibuat sebagai |
|---|---|
| `archive - {nama}` | Halaman listing collection (`collections/{handle}/index.blade.php`) |
| `single - {nama}` | Halaman detail collection (`collections/{handle}/show.blade.php`) |
| Selain itu | Halaman statis (`collections/pages/{slug}.blade.php`) |

1. Semua template di atas ada di `resources/views/cms/`. Lokasinya mengikuti urutan pencarian template Sunrice: halaman statis otomatis dicari di `cms/collections/pages/{slug}.blade.php`. Jangan taruh di `cms/{slug}.blade.php`, karena file itu hanya terpakai kalau dipilih manual per entry.
2. Kalau design berupa HTML, tanyakan ke user mana yang archive dan mana yang single.
3. Kalau design memuat produk, buat collection produk. Kalau butuh keranjang dan pembayaran, tanyakan dulu ke user karena itu di luar cakupan CMS.

### Halaman wajib di luar design

Selain halaman dari design, setiap project wajib punya tiga halaman ini, walaupun tidak ada di design:

| Halaman | Dibuat dengan | Isi |
|---|---|---|
| 404 | `resources/views/errors/404.blade.php` | Judul, deskripsi, dan button kembali ke beranda dari global CMS |
| Maintenance | `resources/views/errors/503.blade.php`, tampil saat `php artisan down` | Logo, judul, dan deskripsi dari global CMS |
| Search | Fitur search Sunrice dengan view `resources/views/cms/search.blade.php` (sudah ada dari hasil publish template) | Form search, jumlah hasil, daftar hasil, pagination, dan pesan kalau hasil kosong |

1. Kalau design punya tampilan untuk halaman ini, ikuti design. Kalau tidak ada, pakai style global dan komponen yang sudah ada (header, footer, card, button), lalu laporkan ke user bahwa tampilannya dibuat tanpa design.
2. Teks seperti judul, deskripsi, label button, placeholder form search, dan pesan hasil kosong berasal dari global CMS, tidak di-hardcode. Global ini ditulis di `docs/structure.json` pada tahap 2.3, satu global per halaman. Kalau teksnya tidak ada di design, tanyakan ke user.
3. Maintenance:
   1. Dinyalakan dengan `php artisan down --render="errors::503"`, supaya halamannya sudah di-render saat perintah dijalankan dan tetap tampil walaupun database sedang tidak bisa diakses. Matikan dengan `php artisan up`.
   2. Agent tidak menjalankan `php artisan down` tanpa izin user.
   3. Kalau user perlu tetap bisa membuka website selama maintenance, pakai opsi `--secret` dan berikan link-nya ke user. Jangan tulis secret-nya di file.
   4. Laravel tidak punya jadwal selesai otomatis. Kalau user membutuhkannya, laporkan dulu sebelum membuat fitur tambahan.
4. Search:
   1. Pakai fitur search Sunrice dan file `cms/search.blade.php` hasil publish. Jangan membuat route atau view search sendiri. Cara kerjanya dibaca dulu di `vendor/sunrice/cms/docs/`.
   2. Tampilan file itu disesuaikan dengan design, memakai layout, komponen, dan class Tailwind project.
   3. Kata kunci dicetak dengan `{{ }}`, tidak pernah dengan `{!! !!}`.
5. Halaman 404 dan search tetap memakai layout utama dengan header dan footer.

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

1. Satu `<h1>` per halaman, dan urutan heading tidak loncat.
2. `<button>` untuk aksi, `<a>` untuk pindah halaman.
3. Semua gambar punya alt. Semua input form punya `<label>`.
4. `<header>`, `<main>`, dan `<footer>` situs hanya boleh ada satu, dan ketiganya ditulis di `cms/layout.blade.php`.

## Penulisan code

1. Pakai clean code. Nama jelas, tidak ada code dobel, tidak ada code yang tidak terpakai.
2. Komentar di dalam code cukup 2 sampai 3 kata sebagai penanda, pakai bahasa Indonesia.
3. Kalau perlu penjelasan lebih, taruh di paling bawah file dengan kalimat pendek.
4. Code ditulis rapi dan tidak bertumpuk. Beri satu baris kosong antar blok agar mudah dibaca.
5. Styling ditulis dengan class utility Tailwind langsung di Blade (lihat bagian Tailwind CSS). Class custom hanya untuk `@utility` dan penanda kondisi, dengan format kebab-case.
6. JavaScript pakai vanilla JS, kecuali memang butuh library.
7. Logic tidak ditulis di template. Template hanya menampilkan data, pengolahan data ada di controller, helper, atau view composer.

Contoh:

```blade
{{-- Hero --}}
<section class="section">
    <div class="container grid grid-cols-2 gap-48 max-tablet:grid-cols-1 max-tablet:gap-24">
        <h1 class="text-h1 text-heading">{{ $values['hm_hero_judul'] }}</h1>
    </div>
</section>

{{--
Catatan:
Background hero diambil dari field hm_hero_video.
Kalau video kosong, pakai hm_hero_gambar.
--}}
```

## Tailwind CSS

Semua styling memakai Tailwind CSS v4. Tidak ada file CSS per halaman atau per komponen.

1. Style ditulis sebagai class utility Tailwind langsung di Blade, misalnya `text-h1 text-heading py-section`.
2. Class utility memakai token project dari `@theme`, bukan nilai bawaan Tailwind atau nilai langsung (lihat Sistem variabel).
3. Responsive ditulis dengan varian project: `max-tablet:` dan `max-mobile:`. Desktop jadi gaya dasar, lalu tablet dan mobile menimpanya.
4. Pola yang berulang dibuat jadi Blade component, misalnya `<x-button>` dan `<x-card>`, agar deretan class tidak disalin ke banyak file.
5. `@utility` di `app.css` hanya untuk pola dasar yang dipakai di hampir semua section: `section`, `container`, dan `btn`.
6. Jangan menulis CSS biasa dengan selector class untuk styling elemen. Kalau benar-benar tidak bisa dengan utility, misalnya style isi rich text, pakai `@layer components` di `app.css` dan catat alasannya di komentar.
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

1. Nilai yang dipakai berulang disimpan sebagai token di `@theme` pada `resources/css/app.css`. Contohnya warna, font, ukuran font, spacing, radius, dan shadow.
2. Setiap token otomatis menjadi class utility Tailwind. Contoh: `--color-primary` menjadi `text-primary` dan `bg-primary`, `--text-h1` menjadi `text-h1`, `--spacing-section` menjadi `py-section`.
3. Warna, font, ukuran teks, radius, shadow, dan breakpoint bawaan Tailwind dimatikan. Yang tersedia hanya token project.
4. Jangan pakai nilai langsung seperti `w-[123px]` atau `text-[#333]`. Kalau nilainya belum ada, tambahkan tokennya dulu. Inline style juga tidak dipakai.
5. Ukuran font tablet dan mobile diatur sekali di `app.css` dengan menimpa token di media query, jadi `text-h1` otomatis mengecil tanpa menulis `max-tablet:` di setiap elemen.

Contoh `resources/css/app.css`:

```css
@import 'tailwindcss';

@source '../**/*.blade.php';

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

  /* Font */
  --font-body: 'Inter', sans-serif;

  /* Ukuran font */
  --text-h1: 56px;
  --text-body: 16px;

  /* Spacing */
  --spacing-section: 120px;
}

/* Font tablet */
@media (max-width: 921px) {
  :root {
    --text-h1: 40px;
    --text-body: 14px;
  }
}

/* Font mobile */
@media (max-width: 544px) {
  :root {
    --text-h1: 32px;
  }
}

/* Section */
@utility section {
  padding-block: var(--spacing-section);
}
```

Nilai warna, font, dan ukuran di contoh hanya ilustrasi. Isinya diambil dari design.

## Ukuran

1. Desktop mengikuti ukuran di Figma atau HTML.
2. Di tablet dan mobile, spacing dan ukuran elemen (padding, margin, gap, lebar, tinggi) pakai kelipatan 8, misalnya 8, 16, 24, 32, 40, 48.
3. Border jadi pengecualian, boleh 1px atau 2px.
4. Ukuran font tidak wajib kelipatan 8. Tablet dan mobile mengikuti tabel di bagian Style CSS.

## Layout

| | Desktop, 1200px ke atas | Di bawah 1200px | Tablet, 921px ke bawah | Mobile, 544px ke bawah |
|---|---|---|---|---|
| Lebar canvas | 1200px | Mengikuti layar | Mengikuti layar | Mengikuti layar |
| Padding kanan dan kiri | Tidak ada | 24px | 24px | 16px |

1. Di layar 1200px ke atas, konten memakai lebar penuh 1200px tanpa padding kanan dan kiri, dan posisinya di tengah.
2. Di layar yang lebih kecil dari 1200px, konten diberi padding kanan dan kiri agar tidak menempel ke tepi layar.
3. Layar antara 922px dan 1199px, misalnya laptop kecil dan tablet landscape, tetap memakai susunan dan ukuran font desktop. Yang berubah hanya padding.
4. Nilai di atas disimpan sebagai variabel.

## Style CSS

1. Style global seperti warna, font, ukuran, dan button mengikuti Figma atau HTML.
2. Ukuran font desktop mengikuti design. Tablet dan mobile pakai tabel di bawah, ditulis dengan menimpa token `--text-*` di media query (lihat Sistem variabel).
3. Breakpoint ditulis sebagai varian Tailwind yang dibuat dengan `@custom-variant`: `max-tablet:` untuk `max-width: 921px` dan `max-mobile:` untuk `max-width: 544px`. Tambahan `max-desktop:` untuk `max-width: 1199px` hanya dipakai untuk padding kanan dan kiri.
4. Breakpoint bawaan Tailwind (`sm:`, `md:`, `lg:`) dimatikan dan tidak dipakai.
5. Tidak boleh ada scroll horizontal di ukuran layar mana pun.

| Elemen | Tablet | Mobile |
|---|---|---|
| H1 | 40px | 32px |
| H2 | 32px | 24px |
| H3 | 24px | 20px |
| H4 | 20px | 18px |
| H5 | 16px | 16px |
| H6 | 14px | 14px |
| Body | 14px | 14px |
| Label button | 14px | 14px |

## Gambar dan video

1. Semua gambar pakai lazyload (`loading="lazy"`), kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Setiap gambar punya atribut `width` dan `height` agar layout tidak bergeser saat dimuat.
3. Gambar di atas 200KB di-compress dengan lebar maksimal 1920px. Formatnya bebas (JPG, PNG, WebP, atau SVG), tidak harus WebP.
4. Video yang tidak langsung terlihat saat halaman dibuka pakai `preload="none"`.

## Fitur dan library

1. Slider pakai Swiper.js.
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

1. Form publik (kontak, permintaan penawaran, pendaftaran) memakai Forms Sunrice: field-nya dari blueprint, dipasang di template dengan `<x-sunrice-cms::form handle="..." />`. CSRF, honeypot, validasi, dan batas pengiriman (5 kali per menit per IP) sudah ditangani Sunrice. Jangan membuat form dan route kirim sendiri.
2. Kalau tetap butuh form di luar Forms Sunrice, wajib `@csrf`, validasi dengan Form Request, dan middleware `throttle`. Tanyakan dulu ke user.
3. Query database pakai Eloquent atau query builder. Jangan menyambung input user langsung ke query mentah.
4. Content Security Policy memakai fitur Sunrice (`SUNRICE_SITE_CSP_ENABLED`) dan dites dulu dalam mode Report-Only (`SUNRICE_SITE_CSP_REPORT_ONLY=true`).
5. CSP tidak boleh membuat fitur atau halaman admin berhenti jalan.
