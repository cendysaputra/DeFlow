# DeFlow

Standar kerja untuk agent AI (Claude Code, Codex, Cursor, atau lainnya) yang membangun website dari design Figma atau HTML. Isinya aturan, alur kerja, dan skill yang dibaca agent, supaya hasil setiap project konsisten.

## Installation

Jalankan dari root project, yaitu folder yang berisi `wp-config.php` atau file `artisan`. Butuh Node.js 14 ke atas.

```bash
# WordPress
npx github:cendysaputra/deflow wp

# Laravel
npx github:cendysaputra/deflow laravel

# WordPress dan Laravel
npx github:cendysaputra/deflow

# Skill agent
npx github:cendysaputra/deflow skills
```

| Mode | Hasil di project |
|---|---|
| `wp` (alias `wordpress`) | File stack WordPress (`AGENT.md`, `RULES.md`, `PLAN.md`) dan `RUNCLOUD.md` langsung di root |
| `laravel` | File stack Laravel (`AGENT.md`, `RULES.md`, `PLAN.md`, `SUNRICE.md`) dan `RUNCLOUD.md` langsung di root |
| Tanpa mode | Folder `wordpress/` dan `laravel/`, `RUNCLOUD.md` langsung di root |
| `skills` | Folder `skills/` di root. Dipasang terpisah, misalnya untuk skill `scan-unused` di stack WordPress |

Perintah yang sama dipakai untuk memasang pertama kali maupun memperbarui. Kalau file DeFlow sudah ada di project, file itu diperbarui ke versi terbaru, bukan dibuat duplikatnya:

| Status | Arti |
|---|---|
| `baru` | File belum ada di project, lalu disalin |
| `update` | File sudah ada dan isinya berbeda, lalu ditimpa dengan versi terbaru |
| `sama` | File sudah ada dan isinya sama, tidak ditulis ulang |

Karena file yang berbeda ditimpa, catatan khusus project jangan ditulis di file DeFlow (`AGENT.md`, `RULES.md`, `PLAN.md`, `SUNRICE.md`, `RUNCLOUD.md`, `skills/`). Tulis di `docs/project.md`. Jalankan dengan `--dry-run` dulu untuk melihat file mana yang akan diperbarui.

| Flag | Fungsi |
|---|---|
| `--dry-run` | Tampilkan file yang akan dipasang atau diperbarui tanpa menulis apa pun |
| `--help`, `-h` | Tampilkan cara pakai |

## Isi repo

```
DeFlow/
├── AGENT.md              Titik awal agent: menentukan stack dan panduan yang dibaca
├── wordpress/            Panduan stack WordPress
│   ├── AGENT.md
│   ├── RULES.md
│   └── PLAN.md
├── laravel/              Panduan stack Laravel
│   ├── AGENT.md
│   ├── RULES.md
│   ├── PLAN.md
│   └── SUNRICE.md        Aturan tambahan kalau project memakai Sunrice CMS
├── runcloud/            Panduan RunCloud API v3, dibuka saat deploy ke server RunCloud
│   └── RUNCLOUD.md
└── skills/               Skill tambahan untuk agent
    └── scan-unused/
        └── SKILL.md
```

| File | Isi |
|---|---|
| `AGENT.md` | Peran agent, sumber design, cara kerja, dan hal yang wajib izin dulu |
| `RULES.md` | Aturan stack, konten, penulisan code, dan style |
| `PLAN.md` | Alur kerja per tahap dari Design sampai Deploy |

## Skill

| Skill | Stack | Fungsi |
|---|---|---|
| `skills/scan-unused/` | WordPress | Mencari CSS, JS, PHP, HTML, gambar, dan variabel yang tidak terpakai di child theme, melaporkannya, lalu menghapusnya setelah user setuju |

Skill dipanggil dari `PLAN.md` WordPress di tahap 2.7 (setiap halaman selesai) dan tahap 3.1 (seluruh theme).

## Stack WordPress

1. Child theme Astra bernama Imajiner Core (`wp-content/themes/imajiner-core`), sama di semua project. Semua code ditulis di sini.
2. Konten lewat ACF Pro, tidak ada yang hardcode. Setiap section punya toggle "Show" dan field "Section ID".
3. Warna, font, dan button diatur di Customizer Astra, lalu dipakai di CSS lewat `var(--ast-global-color-N)`.
4. Form memakai Contact Form 7. Video memakai embed dari YouTube atau platform lain. Maintenance mode memakai SeedProd.
5. Plugin utama: ACF Pro, Astra Pro, Perfmatters, Classic Editor, Disable Admin Notices, SeedProd, Joinchat, ShortPixel, The SEO Framework, User Role Editor, White Label CMS, WP Armour, Contact Form 7, dan WP Mail SMTP. Daftar lengkap dan link download ada di `wordpress/RULES.md`.
6. Plugin berbayar (ACF Pro, Astra Pro, Perfmatters) diunduh agent dari Google Drive, jadi agent harus terhubung ke connector Google Drive.
7. WordPress lokal dengan LocalWP dan WP-CLI. Deploy ke server lewat SSH.

## Stack Laravel

1. Laravel 13 dan PHP 8.4, semua code ditulis di dalam project.
2. Konten lewat CMS, tidak ada yang hardcode. Aturannya umum untuk CMS apa pun. Kalau memakai Sunrice CMS, cara teknisnya ada di `SUNRICE.md`.
3. Semua styling pakai Tailwind CSS v4 lewat Vite, di-install di awal project.
4. User admin dibuat manual oleh user dengan perintah resmi CMS.
5. Laravel lokal dengan Laravel Herd.

## Alur kerja

| Step | Yang dikerjakan |
|---|---|
| 1. Design | Siapkan akses, baca design, petakan halaman, konten, dan custom post |
| 2. Development | Setup theme dan plugin, global style, field konten, komponen, lalu build per halaman |
| 3. Pengecekan | Cek bug, scan code tidak terpakai, optimasi gambar, dan SEO |
| 4. Testing | Keamanan form dan Content Security Policy |
| 5. Deploy | Siapkan file database dan file project, lalu upload ke server. Di WordPress, upload dilakukan agent lewat SSH |

Agent bekerja per tahap dan menunggu persetujuan user sebelum lanjut. Progress tiap project dicatat di `docs/project.md` di dalam project.

## Cara pakai

1. Siapkan project lokal: site baru di LocalWP untuk WordPress, atau project Laravel di Herd.
2. Salin `AGENT.md` dan folder `wordpress/` atau `laravel/` ke root project, yaitu folder yang berisi `wp-config.php` atau file `artisan`.
3. Untuk WordPress, salin juga folder `skills/` ke root project. Di Claude Code, skill bisa dipasang ke `.claude/skills/scan-unused/` agar bisa dipanggil langsung.
4. Jalankan agent dari root project, lalu minta agent membaca `AGENT.md`. Agent akan menentukan stack dan membaca panduan yang sesuai.
5. Berikan link Figma atau lokasi file HTML saat agent memintanya.

## Yang perlu disiapkan user

| Kebutuhan | Dipakai untuk |
|---|---|
| Link Figma (dengan Figma MCP) atau file HTML | Sumber design |
| Connector Google Drive | Mengunduh plugin berbayar (WordPress) |
| License key plugin berbayar, API key ShortPixel, akun SMTP | Diinput sendiri oleh user |
| Link video di YouTube atau platform lain | Konten video |
| Akses SSH server | Deploy (WordPress) |
| User admin dan password-nya, dibuat dengan perintah artisan | Setup awal (Laravel) |

## Lisensi

MIT. Lihat `LICENSE`.
