# SUNRICE.md

Aturan tambahan kalau project Laravel memakai Sunrice CMS (`sunrice/admin` dan `sunrice/cms`). Cek dengan `composer show sunrice/cms`. Kalau tidak terpasang, file ini diabaikan.

## Prinsip

1. `RULES.md` dan `PLAN.md` tetap berlaku. File ini hanya mengisi cara teknisnya di Sunrice.
2. Untuk hal teknis (lokasi template, nama perintah, config, fitur bawaan), cara Sunrice yang diikuti. Kalau ada aturan DeFlow yang berbeda dengan cara kerja Sunrice, ikuti Sunrice, lalu laporkan perbedaannya ke user supaya aturan DeFlow diperbarui.
3. Fitur yang sudah disediakan Sunrice dipakai, tidak dibuat ulang: template halaman, search, form, SEO, sitemap, CSP, dan header keamanan.
4. Sunrice masih versi awal. Baca dokumentasinya sebelum menulis code, jangan menebak:
   1. Utamakan `vendor/sunrice/cms/docs/`, karena isinya sesuai versi yang terpasang. Panduan utamanya `building-a-site.md`. Perintah panel admin ada di `vendor/sunrice/admin/docs/commands.md`.
   2. Kalau `vendor/` belum ada, baca di repo resmi: https://github.com/Digital-Citra-Kreatif/sunrice-cms/tree/main/docs

## Versi

1. `sunrice/admin` dan `sunrice/cms` minimal versi 0.8.12, dengan constraint `^0.8.12` di `composer.json`. Cek dengan `composer show sunrice/admin sunrice/cms`.
2. Versi di bawah 0.8.12 punya bug di Windows: `sunrice:install` dan `sunrice:assets` gagal dengan error "published to ... outside public/", karena pemisah path `\` dan `/` tercampur. Bug ini sudah diperbaiki di 0.8.12.
3. Kalau versinya lebih lama, update dulu (izin dulu), jangan membuat override:
   ```bash
   composer require sunrice/admin:^0.8.12 sunrice/cms:^0.8.12
   composer audit
   php artisan migrate
   php artisan sunrice:assets
   ```
4. Kalau project masih punya override lama untuk bug ini (`app/Foundation/Application.php` dan barisnya di `bootstrap/app.php`), hapus setelah update, lalu pastikan `php artisan sunrice:assets` berhasil tanpa override.
5. Setiap selesai install atau update Sunrice, jalankan `php artisan sunrice:assets`. Perintah ini mengganti isi `public/vendor/sunrice-admin` dan `public/vendor/sunrice-cms`, jadi banyak file berubah di `git status`. Itu wajar, bukan hasil edit manual. Kalau folder itu sudah masuk Git, commit perubahannya.

## Setup

| Hal | Cara di Sunrice |
|---|---|
| Install awal | `php artisan sunrice:install`. Agent tidak membuat user admin lewat perintah ini. Cek pilihan untuk melewati pembuatan user di `php artisan sunrice:install --help` |
| Asset dan template awal | `php artisan sunrice:assets` lalu `php artisan vendor:publish --tag=sunrice-cms-templates` |
| Config | `php artisan vendor:publish --tag=sunrice-cms-config`, hasilnya `config/sunrice-cms.php` |
| Layout utama | `resources/views/cms/layout.blade.php` hasil publish. Ganti `site.css` bawaan dengan `@vite(['resources/css/app.css', 'resources/js/app.js'])`. Template ini milik project, jadi tidak perlu izin |
| User admin | Dibuat sendiri oleh user dengan `php artisan sunrice:make-admin`. Agent hanya memberi tahu perintahnya |
| Bahasa utama CMS | Harus `id`. Kalau masih `en`, jalankan `php artisan sunrice:switch-main-language id --dry-run`, lalu tanpa `--dry-run`. Sebaiknya dilakukan sebelum ada konten |
| Halaman depan | Dipilih di admin (Settings → Site) dari entry Pages. Selama belum dipilih, `/` tampil 404 |

## Struktur dan konten

1. Struktur (blueprint, fieldset, collection, taxonomy, global, menu) dan konten ditulis di `docs/structure.json`, lalu di-import:
   ```bash
   php artisan sunrice:export-structure docs/contoh.json --entries
   php artisan sunrice:import-structure docs/structure.json --dry-run
   php artisan sunrice:import-structure docs/structure.json
   ```
   Perintah pertama hanya untuk melihat contoh format. Flag `--force` menghapus field, jadi hanya dipakai dengan izin user.
2. `docs/structure.json` tidak pernah dihapus, dan harus sama dengan struktur CMS terakhir sebelum deploy.
3. Rename field hanya lewat `php artisan sunrice:rename-field`, agar nilainya ikut pindah.
4. Field dibuat di **Blueprint** (Structure → Blueprints), satu blueprint untuk tiap jenis konten: halaman, collection, taxonomy, global, atau form. Field yang hanya dipakai satu halaman cukup di blueprint halaman itu.
5. **Fieldset** (Structure → Fieldsets) hanya untuk grup field yang dipakai di lebih dari satu blueprint, misalnya section CTA yang muncul di beberapa halaman, atau jenis block di field `flexible`. Fieldset dimasukkan ke blueprint lewat field bertipe `fieldset`. Kalau tidak ada field yang dipakai ulang, daftar Fieldsets memang kosong.
6. Section yang dibuat sebagai komponen dan dipakai di beberapa halaman, fieldnya dibuat sebagai fieldset, supaya field dan komponennya sama-sama satu sumber.
7. Tipe dan format tiap field mengikuti `vendor/sunrice/cms/docs/fields.md`.
8. Isi berulang seperti slider, FAQ, dan testimoni pakai field berulang Sunrice.
9. Konten global dibaca lewat `Cms::global('{handle}')`, menu lewat `Cms::menu('{handle}')`.
10. Field halaman 404, maintenance, dan search dibuat sebagai global set, satu per halaman, di tahap 2.3.
11. Data CMS dihapus lewat admin atau perintah Sunrice, bukan langsung dari tabel database.
12. Kerapian field (`RULES.md` bagian Kerapian field) di blueprint Sunrice:
   - Field tiap section dibungkus field bertipe `group` berlabel nama section.
   - Lebar field diatur dengan `width` (`25`, `33`, `50`, `66`, `75`, atau `100`).
   - Instruksi 2 sampai 3 kata diisi di `instructions`. `hint` hanya untuk catatan singkat di samping label kalau benar-benar perlu.
   - Contoh isi di `placeholder`, satuan di `prefix` atau `suffix`, misalnya `Rp` atau `m²`.
   - Field kondisional memakai `condition` (Visibility, Add condition di builder).
   - Button memakai field bertipe `link`.

## Template

| Halaman | File di `resources/views/` |
|---|---|
| Halaman statis | `cms/collections/pages/{slug}.blade.php`. Halaman depan dengan slug `home` memakai `cms/collections/pages/home.blade.php` |
| Listing collection | `cms/collections/{handle}/index.blade.php` |
| Detail collection | `cms/collections/{handle}/show.blade.php` |
| Search | `cms/search.blade.php` hasil publish |
| 404 | `errors/404.blade.php` hasil publish |

1. Jangan taruh halaman statis di `cms/{slug}.blade.php`. File itu hanya terpakai kalau dipilih manual per entry.
2. Search memakai fitur search Sunrice. Jangan membuat route atau view search sendiri. Tampilan `cms/search.blade.php` disesuaikan dengan design.

## SEO, form, dan keamanan

| Hal | Cara di Sunrice |
|---|---|
| SEO | `<x-sunrice-cms::seo>` di layout dan kartu "Search and sharing" di tiap entry. Jangan membuat field SEO sendiri |
| Sitemap | `/sitemap.xml` dibuat otomatis. Tidak install `spatie/laravel-sitemap` |
| Form publik | Forms Sunrice: field dari blueprint, dipasang dengan `<x-sunrice-cms::form handle="..." />`. CSRF, honeypot, validasi, dan batas 5 kiriman per menit per IP sudah ditangani. Email penerima dan pesan terima kasih diatur di Structure → Forms |
| CSP | `SUNRICE_SITE_CSP_ENABLED=true`, dites dulu dengan `SUNRICE_SITE_CSP_REPORT_ONLY=true`. Sumber tambahan di `site.csp.sources` pada `config/sunrice-cms.php`, misalnya `'frame-src' => ['https://www.youtube-nocookie.com']`. Tidak membuat middleware CSP sendiri |
| Script inline | `nonce="{{ cms_nonce() }}"` |
| Header keamanan | Sudah dikirim lewat `site.headers` (`X-Content-Type-Options`, framing, `Referrer-Policy`). Cukup dicek |

## Deploy

1. Di server, setelah `composer install`, jalankan juga `php artisan sunrice:assets`.
2. Pastikan `docs/structure.json` sudah sama dengan struktur CMS terakhir.
3. User admin di server dibuat atau diatur sendiri oleh user dengan `php artisan sunrice:make-admin`.
4. Selama development, sembunyikan website dari mesin pencari dengan `SUNRICE_NOINDEX=true` di `.env`. Di production nilainya `false` atau dihapus.
