# DeFlow

Aturan, alur kerja, dan skill untuk agent AI (Claude Code, Codex, Cursor, atau lainnya) yang membangun website WordPress atau Laravel dari design Figma atau HTML, supaya hasil setiap project konsisten.

## Install

Syarat: Node.js 14 ke atas dan npx (ikut terpasang bersama Node.js). Cek dengan `node -v` dan `npx -v`.

```bash
npx github:cendysaputra/deflow
```

Skill dipasang sekali di device, ke `~/.claude/skills/`, bukan ke project. Perintah yang sama dipakai untuk memperbarui: file baru disalin, file yang berbeda ditimpa versi terbaru, file yang sama dilewati, dan file yang sudah dihapus dari DeFlow ikut dihapus. Pakai `--dir <path>` untuk folder skill lain, `--dry-run` untuk melihat perubahan tanpa menulis file, dan `--help` untuk cara pakai.

Di project hanya ada `docs/project.md`, berisi catatan dan progress project itu.

## Cara pakai

1. Siapkan project lokal: LocalWP untuk WordPress, Laravel Herd untuk Laravel.
2. Jalankan agent dari root project (folder berisi `wp-config.php` atau `artisan`).
3. Panggil `/imj-core`. Skill menentukan stack sendiri dan hanya membuka panduan stack itu.
4. Berikan link Figma atau lokasi file HTML saat diminta.

Agent bekerja per tahap dan menunggu persetujuan user sebelum lanjut. Progress dicatat di `docs/project.md`.

Project yang dulu memakai installer lama masih punya salinan `AGENT.md`, `RULES.md`, dan file panduan lain di root. Saat `/imj-core` dipanggil, agent menawarkan untuk menghapusnya.

## Isi repo

```
skills/imj-core/            Skill utama, dipanggil dengan /imj-core
  SKILL.md                  Titik awal: menentukan stack dan aturan umum
  wordpress/                AGENT.md, RULES.md, PLAN.md untuk stack WordPress
  laravel/                  Sama untuk Laravel, plus SUNRICE.md untuk Sunrice CMS
  runcloud/                 RUNCLOUD.md, panduan RunCloud API v3 saat deploy
skills/imj-scan-unused/     Skill WordPress untuk mencari dan menghapus code tidak terpakai
bin/deflow.js               Installer
```

Di setiap stack, `AGENT.md` berisi peran dan cara kerja agent, `RULES.md` aturan code dan konten, dan `PLAN.md` alur kerja per tahap.

## Stack

**WordPress:** child theme Astra Imajiner Core, konten lewat ACF Pro, style global dari Customizer Astra, form Contact Form 7. Plugin berbayar diunduh dari Google Drive. Daftar plugin lengkap ada di `skills/imj-core/wordpress/RULES.md`.

**Laravel:** Laravel 13, PHP 8.4, Tailwind CSS v4 lewat Vite, konten lewat CMS. Aturan khusus Sunrice CMS ada di `skills/imj-core/laravel/SUNRICE.md`.

Di kedua stack, tidak ada konten yang di-hardcode dan setiap section punya toggle "Show".

## Alur kerja

1. **Design:** baca design, petakan halaman dan konten.
2. **Development:** setup, global style, field konten, komponen, lalu build per halaman.
3. **Pengecekan:** bug, code tidak terpakai, gambar, dan SEO.
4. **Testing:** keamanan form dan Content Security Policy.
5. **Deploy:** siapkan database dan file, lalu upload ke server.

## Yang disiapkan user

- Link Figma (dengan Figma MCP) atau file HTML
- Connector Google Drive untuk plugin berbayar (WordPress)
- License key plugin berbayar, API key ShortPixel, dan akun SMTP
- Link video di YouTube atau platform lain
- Akses SSH server untuk deploy (WordPress)
- User admin CMS, dibuat dengan perintah artisan (Laravel)

## Lisensi

MIT. Lihat `LICENSE`.
