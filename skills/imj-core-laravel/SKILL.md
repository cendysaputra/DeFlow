---
name: imj-core-laravel
description: Workflow DeFlow untuk membangun website Laravel (Laravel 13, Tailwind CSS v4, konten lewat CMS seperti Sunrice) dari design Figma atau HTML, dari tahap Design sampai Deploy. Pakai saat user memanggil /imj-core-laravel, atau mulai dan melanjutkan project Laravel dengan DeFlow.
---

# imj-core-laravel

Panduan agent untuk ubah design Figma atau HTML menjadi website Laravel.

Jalankan dari root project, yaitu folder yang berisi file `artisan`. Kalau yang ada `wp-config.php`, project ini WordPress: berhenti dan minta user memanggil `/imj-core-wp`. Kalau tidak ada keduanya, tanyakan ke user lokasi project-nya.

| File atau skill | Isi |
|---|---|
| `SKILL.md` | Peran agent, sumber design, cara kerja, dan aturan umum |
| `RULES.md` | Aturan Laravel, CMS, penulisan code, dan style |
| `PLAN.md` | Alur kerja dari Step 1 Design sampai Step 5 Deploy |
| `SUNRICE.md` | Aturan tambahan khusus project yang memakai Sunrice CMS. Dibaca hanya kalau `sunrice/cms` terpasang |
| `FEATURES.md` | Fitur opsional: popup, bahasa kedua, submenu, maintenance dari CMS, preloader, peta, dan filter. Dibaca hanya kalau fiturnya dipilih user di tahap 1.4 |
| Skill `imj-core-unused` | Cari dan hapus code yang tidak terpakai. Dipanggil di tahap 2.7 dan 3.1 |
| Skill `imj-core-runcloud` | Panduan RunCloud API. Dipanggil hanya saat deploy ke server yang dikelola RunCloud |

Baca `SKILL.md` ini sampai habis. `RULES.md` dan `PLAN.md` tidak dibaca seluruhnya di awal: buka bagian `PLAN.md` untuk tahap yang sedang dikerjakan, lalu bagian `RULES.md` yang dirujuk di sana. Semua file panduan ada di folder skill ini (folder yang sama dengan `SKILL.md`), bukan di project. Jangan mencari `RULES.md` atau `PLAN.md` di root project. Kalau project punya file bernama sama, yang berlaku tetap file di folder skill ini. Catatan khusus tiap project, termasuk progress, ada di `docs/project.md` di dalam project.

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

### Design yang sudah disetujui klien

Tanyakan di tahap 1.2 apakah design sudah disetujui klien. Kalau ya:

1. Tampilan, teks, slug, breakpoint, ukuran font, dan jarak mengikuti design di semua ukuran layar. Angka di `RULES.md` bagian Ukuran, Layout, dan Style CSS tidak dipakai untuk mengubah design.
2. Kalau design belum punya versi tablet dan mobile, kedua ukuran itu tetap memakai standar di `RULES.md`.
3. Aturan teknis lain tetap berlaku, misalnya token, ukuran font dalam `rem`, komponen, dan HTML5 semantik.

Kalau belum disetujui, standar di `RULES.md` berlaku penuh.

## Environment

1. Laravel berjalan di lokal dengan Laravel Herd (herd.laravel.com).
2. Jalankan agent dari root project, yaitu folder yang berisi file `artisan`.
3. Site sudah dilayani Herd di `http://{nama-project}.test`, jadi jangan jalankan `php artisan serve`.
4. Sebelum mengerjakan apa pun, lihat dulu isi project: versi PHP dan Laravel, package yang terpasang, route yang sudah ada, dan isi `docs/project.md`.

## Cara kerja

1. Ikuti alur di `PLAN.md` secara berurutan, jangan melompati tahap.
2. Setiap selesai satu tahap: update `docs/project.md`, kirim laporan singkat, lalu berhenti dan tunggu persetujuan user.
3. Kerjakan halaman satu per satu. Untuk tahap 2.5 sampai 2.7, cara pengecekannya dipilih user di tahap 1.4 dan dicatat di `docs/project.md`:
   - **Per halaman** (bawaan): laporan dikirim setelah halaman itu dicek dengan design, lalu tunggu persetujuan.
   - **Semua halaman dulu**: agent tetap mengecek tiap halaman sendiri, langsung lanjut ke halaman berikutnya, lalu mengirim satu laporan setelah semuanya selesai.

   Hal di bagian Wajib izin dulu tetap ditanyakan di kedua cara.
4. Kalau ada bagian design yang kurang jelas, tanyakan ke user. Jangan mengarang konten.
5. Baca dokumentasi CMS yang dipakai sebelum menulis code, jangan menebak cara pakainya. Untuk hal teknis (lokasi template, nama perintah, config, fitur bawaan), cara CMS yang diikuti. Kalau berbeda dengan aturan DeFlow, laporkan ke user supaya aturannya diperbarui. Untuk Sunrice, sumber dokumentasinya ada di `SUNRICE.md`.
6. Sebelum bertanya ke user, cek dulu `RULES.md` bagian Keputusan yang sudah tetap. Hal yang sudah diputuskan di sana langsung dijalankan, tidak ditanyakan lagi. Pertanyaan yang tersisa ditulis dengan usulan jawaban, supaya user cukup menjawab ya atau tidak.
7. Baca `docs/project.md` setiap mulai sesi baru untuk mengetahui progress terakhir. Kalau belum ada, buat saat project dimulai. Jangan menelusuri seluruh isi project kalau tahapnya tidak membutuhkan.
8. Kalau permintaan datang dengan screenshot, pastikan dulu yang dimaksud admin CMS atau website. Kalau bisa berarti dua-duanya, tanyakan dalam satu kalimat sebelum mengerjakan.
9. Jangan membaca seluruh file panduan sekaligus. Saat mengerjakan satu tahap, buka bagian `PLAN.md` untuk tahap itu dan bagian `RULES.md` yang dirujuk di sana.

## Wajib izin dulu

Minta izin ke user sebelum:

1. Install package Composer, package npm, atau library. Cek dulu keamanannya, dan kalau ada indikasi kerentanan, informasikan ke user sebelum install (lihat `RULES.md`).
2. Menghapus konten, file, field, atau tabel database. `docs/project.md` dan `docs/structure.json` (kalau ada) tidak boleh dihapus sama sekali.
3. Mengubah setting yang sudah terisi, misalnya `.env`, route, atau struktur CMS yang sudah ada.
4. Menimpa file yang sudah ada, kecuali langkah yang memang tertulis di `PLAN.md`, misalnya mengganti CSS bawaan CMS dengan `@vite(...)` di tahap 2.1.
5. Menjalankan perintah yang menghapus data, misalnya `migrate:fresh` atau import dengan `--force`.
6. Mengubah atau menghapus user admin yang sudah ada.
7. Membuat file deployment (`database.sqlite` dan `{nama-project}.zip`). Gunakan kalimat ini: "Siapkan file untuk tahap deployment?"
8. Mengakses server lewat SSH, mengupload file, dan menjalankan perintah di server. Ini hanya dilakukan kalau user memberi akses SSH. Kalau SSH gagal, laporkan ke user, jangan mencoba cara lain.

## Aturan umum

Berlaku di semua tahap. Kalau `RULES.md` punya aturan yang lebih spesifik, ikuti `RULES.md`.

**Design dan konten**

1. Tidak ada konten yang di-hardcode. Semua konten bisa diubah dari admin.
2. Website dibangun dari komponen. Elemen yang muncul dua kali atau lebih dibuat satu komponen, isinya dikirim dari luar (field CMS), dan markup yang sama tidak ditulis ulang. Detailnya di bagian Komponen pada `RULES.md`.
3. Setiap section punya toggle "Show", dan field kosong tidak menampilkan elemennya.

**Code**

1. Clean code: nama jelas, tidak ada code dobel, tidak ada code yang tidak terpakai.
2. HTML5 semantik, satu `<h1>` per halaman, dan urutan heading tidak loncat.
3. Class dan id pakai format kebab-case.
4. Komentar di code hanya 2 sampai 3 kata sebagai penanda bagian. Jangan menulis komentar bergaya AI (AI slop): tidak menjelaskan ulang code, tidak menceritakan perubahan, tanpa emoji dan garis hiasan.
5. Nilai yang berulang (warna, ukuran, spacing) memakai variabel, bukan nilai langsung.
6. Tidak ada scroll horizontal di ukuran layar mana pun, dan tidak ada error di console.

**Keamanan**

1. Jangan menulis password, API key, atau data akses server di file yang masuk Git, termasuk `docs/project.md`.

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
