# DeFlow

Aturan, alur kerja, dan skill untuk agent AI (Claude Code, Codex, Cursor, atau lainnya) yang membangun website WordPress atau Laravel dari design Figma atau HTML, supaya hasil setiap project konsisten.

## Install

Syarat: Node.js 14 ke atas dan npx (ikut terpasang bersama Node.js). Cek dengan `node -v` dan `npx -v`.

```bash
npx github:cendysaputra/deflow
```

Skill dipasang sekali di device, ke `~/.claude/skills/`, bukan ke project. Perintah yang sama dipakai untuk memperbarui: file baru disalin, file yang berbeda ditimpa versi terbaru, dan file yang sama dilewati.

Supaya file milikmu aman:

- Daftar file yang dipasang DeFlow dicatat di `.deflow-manifest.json` di tiap folder skill. Yang dihapus saat update hanya file DeFlow yang sudah tidak ada di versi baru. File lain di folder skill, misalnya catatanmu sendiri, dibiarkan.
- File DeFlow yang sudah kamu edit disalin dulu ke `~/.claude/skills/.deflow-backup/<waktu>/` sebelum ditimpa atau dihapus.
- Kalau folder skill (atau subfoldernya) berupa symlink, atau ada folder di tempat yang seharusnya file, installer berhenti tanpa mengubah apa pun.

Opsi:

| Opsi | Fungsi |
|---|---|
| `--dir <path>` atau `--dir=<path>` | Pasang ke folder skill lain |
| `--dry-run` | Tampilkan perubahan tanpa menulis file |
| `-v`, `--version` | Tampilkan versi |
| `-h`, `--help` | Tampilkan cara pakai |

Opsi yang tidak dikenal (misalnya salah ketik `--dry-ru`) ditolak dengan exit code 2, jadi tidak ada install yang jalan tanpa sengaja.

Di project hanya ada `docs/project.md`, berisi catatan dan progress project itu.

## Cara pakai

1. Siapkan project lokal: LocalWP untuk WordPress, Laravel Herd untuk Laravel.
2. Jalankan agent dari root project (folder berisi `wp-config.php` atau `artisan`).
3. Panggil skill sesuai stack: `/imj-core-wp` untuk WordPress atau `/imj-core-laravel` untuk Laravel.
4. Berikan link Figma atau lokasi file HTML saat diminta.

Agent bekerja per tahap dan menunggu persetujuan user sebelum lanjut. Progress dicatat di `docs/project.md`.

## Isi repo

```
skills/
  imj-core-wp/         /imj-core-wp       SKILL.md, RULES.md, PLAN.md untuk WordPress, plus FEATURES.md untuk fitur opsional
  imj-core-laravel/    /imj-core-laravel  Sama untuk Laravel, plus SUNRICE.md untuk Sunrice CMS dan FEATURES.md untuk fitur opsional
  imj-core-runcloud/   /imj-core-runcloud Panduan RunCloud API v3 saat deploy
  imj-core-unused/     /imj-core-unused   Cari dan hapus code tidak terpakai (WordPress dan Laravel)
bin/deflow.js                             Installer
test/                                     Tes installer (npm test, Node.js 18+)
```

Di skill stack, `SKILL.md` berisi peran, cara kerja, dan aturan umum agent, `RULES.md` aturan code dan konten, dan `PLAN.md` alur kerja per tahap. RunCloud dan scan code tidak terpakai juga dipanggil otomatis dari `PLAN.md` di tahap yang membutuhkan.

## Stack

**WordPress:** child theme Astra Imajiner Core, konten lewat ACF Pro, style global dari Customizer Astra, form Fluent Forms. File plugin berbayar diberikan user, misalnya lewat link Google Drive. Daftar plugin lengkap ada di `skills/imj-core-wp/RULES.md`.

**Laravel:** Laravel 13, PHP 8.4, Tailwind CSS v4 lewat Vite, konten lewat CMS. Aturan khusus Sunrice CMS ada di `skills/imj-core-laravel/SUNRICE.md`.

Di kedua stack, tidak ada konten yang di-hardcode dan setiap section punya toggle "Show".

## Alur kerja

1. **Design:** baca design, petakan halaman dan konten.
2. **Development:** setup, global style, field konten, komponen, lalu build per halaman.
3. **Pengecekan:** bug, code tidak terpakai, gambar, dan SEO.
4. **Testing:** keamanan form dan Content Security Policy.
5. **Deploy:** siapkan database dan file, lalu upload ke server.

## Yang disiapkan user

- Link Figma (dengan Figma MCP) atau file HTML
- File plugin berbayar (WordPress), misalnya link Google Drive. Kalau lewat Drive, connector Google Drive harus terhubung
- License key plugin berbayar, API key ShortPixel, dan akun SMTP
- Link video di YouTube atau platform lain
- Akses SSH server untuk deploy (WordPress, dan Laravel kalau agent yang mengerjakan setup di server)
- User admin CMS, dibuat dengan perintah artisan (Laravel)

## Lisensi

MIT. Lihat `LICENSE`.
