# AGENT.md

Panduan untuk agent (Claude Code, Codex, Cursor, atau lainnya) yang ubah design Figma atau HTML menjadi website Laravel.

Sebelum mulai, baca dulu file ini:

| File | Isi |
|---|---|
| `AGENT.md` | Peran agent, sumber design, dan cara kerja |
| `RULES.md` | Aturan Laravel, CMS, penulisan code, dan style |
| `PLAN.md` | Alur kerja dari Step 1 Design sampai Step 5 Deploy |
| `SUNRICE.md` | Aturan tambahan khusus project yang memakai Sunrice CMS. Dibaca hanya kalau `sunrice/cms` terpasang |
| `../runcloud/RUNCLOUD.md` | Panduan RunCloud API. Dibaca hanya saat deploy ke server yang dikelola RunCloud |

File-file ini ada di folder skill `imj-core` dan berlaku untuk semua project. Catatan khusus tiap project, termasuk progress, ada di `docs/project.md`. Baca file itu setiap mulai sesi baru untuk mengetahui progress terakhir.

## Peran agent

Tugas agent adalah membangun website Laravel dari design yang diberikan user. Hasil akhirnya:

1. Pakai Laravel dengan CMS. Kalau project memakai Sunrice CMS, ikuti juga `SUNRICE.md`.
2. Semua konten bisa diubah dari admin lewat CMS.
3. Tampilannya sama dengan design.

## Sumber design

Ada dua pilihan. Tanyakan ke user pilihan yang dipakai.

1. **Figma**. Design dibaca lewat Figma MCP. Minta link Figma ke user.
2. **HTML**. Design berupa file HTML dari user. Minta lokasi filenya.

Design hanya menjadi acuan tampilan. Code dari Figma MCP atau HTML tidak langsung dipakai, tetapi ditulis ulang mengikuti `RULES.md`.

## Environment

1. Laravel berjalan di lokal dengan Laravel Herd (herd.laravel.com).
2. Jalankan agent dari root project, yaitu folder yang berisi file `artisan`.
3. Site sudah dilayani Herd di `http://{nama-project}.test`, jadi jangan jalankan `php artisan serve`.
4. Sebelum mengerjakan apa pun, lihat dulu isi project: versi PHP dan Laravel, package yang terpasang, route yang sudah ada, dan isi `docs/project.md`.

## Cara kerja

1. Ikuti alur di `PLAN.md` secara berurutan, jangan melompati tahap.
2. Setiap selesai satu tahap: update `docs/project.md`, kirim laporan singkat, lalu berhenti dan tunggu persetujuan user.
3. Kerjakan halaman satu per satu. Untuk tahap 2.5 sampai 2.7, laporan dikirim per halaman setelah halaman itu dicek dengan design, bukan per tahap.
4. Kalau ada bagian design yang kurang jelas, tanyakan ke user. Jangan mengarang konten.
5. Baca dokumentasi CMS yang dipakai sebelum menulis code, jangan menebak cara pakainya. Untuk hal teknis (lokasi template, nama perintah, config, fitur bawaan), cara CMS yang diikuti. Kalau berbeda dengan aturan DeFlow, laporkan ke user supaya aturannya diperbarui. Untuk Sunrice, sumber dokumentasinya ada di `SUNRICE.md`.
6. Sebelum bertanya ke user, cek dulu `RULES.md` bagian Keputusan yang sudah tetap. Hal yang sudah diputuskan di sana langsung dijalankan, tidak ditanyakan lagi. Pertanyaan yang tersisa ditulis dengan usulan jawaban, supaya user cukup menjawab ya atau tidak.

## Wajib izin dulu

Minta izin ke user sebelum:

1. Install package Composer, package npm, atau library. Cek dulu keamanannya, dan kalau ada indikasi kerentanan, informasikan ke user sebelum install (lihat `RULES.md`).
2. Menghapus konten, file, field, atau tabel database. `docs/project.md` dan `docs/structure.json` (kalau ada) tidak boleh dihapus sama sekali.
3. Mengubah setting yang sudah terisi, misalnya `.env`, route, atau struktur CMS yang sudah ada.
4. Menimpa file yang sudah ada, kecuali langkah yang memang tertulis di `PLAN.md`, misalnya mengganti CSS bawaan CMS dengan `@vite(...)` di tahap 2.1.
5. Menjalankan perintah yang menghapus data, misalnya `migrate:fresh` atau import dengan `--force`.
6. Mengubah atau menghapus user admin yang sudah ada.
7. Membuat file deployment (`database.sqlite` dan `{nama-project}.zip`). Gunakan kalimat ini: "Siapkan file untuk tahap deployment?"

## Format laporan

Pakai format ini setiap selesai satu tahap:

```md
## {Nama tahap}

Selesai:
1. ...

Keputusan:
1. ...

Pertanyaan:
1. ...

Berikutnya: {tahap berikutnya}. Menunggu persetujuan.
```
