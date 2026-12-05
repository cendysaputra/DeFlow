# DeFlow

Standar kerja untuk agent AI (Claude Code, Codex, Cursor, atau lainnya) yang build website dari design Figma atau HTML.

## Isi

| Folder | File | Isi |
|---|---|---|
| `wordpress/` | `AGENT.md` | Peran agent, sumber design, dan cara kerja |
| `wordpress/` | `RULES.md` | Aturan theme, plugin, ACF, penulisan code, dan style |
| `wordpress/` | `PLAN.md` | Alur kerja dari Design sampai Deploy |

## Stack WordPress

1. Child theme Astra, semua code ditulis di sini.
2. Konten lewat ACF Pro, tidak ada yang hardcode.
3. Plugin utama: ACF Pro, Astra Pro, The SEO Framework, Classic Editor, dan WPCode.
4. WordPress lokal dengan LocalWP dan WP-CLI.

## Alur kerja

1. **Design**: siapkan akses, baca design, petakan halaman dan konten.
2. **Development**: setup theme, global style, field ACF, komponen, lalu build per halaman.
3. **Pengecekan**: cek bug, optimasi gambar, dan SEO.
4. **Testing**: keamanan form dan Content Security Policy.
5. **Deploy**: siapkan `database.sql` dan `wp-content.zip`.

## Cara pakai

1. Buat site baru di LocalWP, lalu buka **Open site shell**.
2. Salin folder `wordpress/` ke root site, yaitu folder yang berisi `wp-config.php`.
3. Jalankan agent dari folder itu, lalu minta agent membaca `wordpress/AGENT.md`.
4. Berikan link Figma atau lokasi file HTML saat agent memintanya.

Agent bekerja per tahap dan menunggu persetujuan sebelum lanjut. Progress tiap project dicatat di `docs/project.md`.
