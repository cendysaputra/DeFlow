# DeFlow

Standar kerja agent AI (Claude Code, Codex, Cursor, atau lainnya), build website dari design Figma atau HTML.

## Isi

Ada dua folder, satu untuk tiap stack. Isinya tiga file dengan nama yang sama.

| Folder | Stack |
|---|---|
| `wordpress/` | WordPress dengan child theme Astra dan ACF Pro |
| `laravel/` | Laravel dengan Sunrice CMS dan Tailwind CSS |

| File | Isi |
|---|---|
| `AGENT.md` | Peran agent, sumber design, dan cara kerja |
| `RULES.md` | Aturan stack, konten, penulisan code, dan style |
| `PLAN.md` | Alur kerja dari Design sampai Deploy |

## Stack WordPress

1. Child theme Astra, semua code ditulis di sini.
2. Konten lewat ACF Pro, tidak ada yang hardcode.
3. Plugin utama: ACF Pro, Astra Pro, Perfmatters, Classic Editor, Disable Admin Notices, SeedProd, Joinchat, ShortPixel, The SEO Framework, User Role Editor, White Label CMS, WP Armour, dan WP Mail SMTP. Daftar lengkapnya di `wordpress/RULES.md`.
4. WordPress lokal dengan LocalWP dan WP-CLI.

## Stack Laravel

1. Laravel 13 dan PHP 8.4, semua code ditulis di dalam project.
2. Konten lewat Sunrice CMS, tidak ada yang hardcode.
3. Style dengan Tailwind CSS v4 lewat Vite.
4. Laravel lokal dengan Laravel Herd.

## Alur kerja

1. **Design**: siapkan akses, baca design, petakan halaman dan konten.
2. **Development**: setup, global style, field konten, komponen, lalu build per halaman.
3. **Pengecekan**: cek bug, optimasi gambar, dan SEO.
4. **Testing**: keamanan form dan Content Security Policy.
5. **Deploy**: siapkan file database dan file project untuk di-upload ke server.

## Cara pakai

1. Siapkan project lokal: site baru di LocalWP untuk WordPress, atau project Laravel di Herd.
2. Salin folder `wordpress/` atau `laravel/` ke root project, yaitu folder yang berisi `wp-config.php` atau file `artisan`.
3. Jalankan agent dari root project, lalu minta agent membaca `AGENT.md` di folder yang disalin.
4. Berikan link Figma atau lokasi file HTML saat agent memintanya.

Agent bekerja per tahap dan menunggu persetujuan sebelum lanjut. Progress tiap project dicatat di `docs/project.md`.
