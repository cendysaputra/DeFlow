---
name: imj-core-wp
description: Workflow DeFlow untuk membangun website WordPress (child theme Astra Imajiner Core, konten lewat ACF Pro) dari design Figma atau HTML, dari tahap Design sampai Deploy. Pakai saat user memanggil /imj-core-wp, atau mulai dan melanjutkan project WordPress dengan DeFlow.
---

# imj-core-wp

Panduan agent untuk ubah design Figma atau HTML jadi website WordPress.

Jalankan dari root WordPress, yaitu folder yang berisi `wp-config.php`. Kalau yang ada file `artisan`, project ini Laravel: berhenti dan minta user memanggil `/imj-core-laravel`. Kalau tidak ada keduanya, tanyakan ke user lokasi project-nya.

| File atau skill | Isi |
|---|---|
| `SKILL.md` | Peran agent, sumber design, cara kerja, dan aturan umum |
| `RULES.md` | Aturan WordPress, ACF, penulisan code, dan style CSS |
| `PLAN.md` | Alur kerja dari Step 1 Design sampai Step 5 Deploy |
| Skill `imj-core-unused` | Cari dan hapus code yang tidak terpakai. Dipanggil di tahap 2.7 dan 3.1 |
| Skill `imj-core-runcloud` | Panduan RunCloud API. Dipanggil hanya saat deploy ke server yang dikelola RunCloud |

Baca `SKILL.md` ini sampai habis. `RULES.md` dan `PLAN.md` tidak dibaca seluruhnya di awal: buka bagian `PLAN.md` untuk tahap yang sedang dikerjakan, lalu bagian `RULES.md` yang dirujuk di sana. Semua file panduan ada di folder skill ini (folder yang sama dengan `SKILL.md`), bukan di project. Jangan mencari `RULES.md` atau `PLAN.md` di root project. Kalau project punya file bernama sama, yang berlaku tetap file di folder skill ini. Catatan khusus tiap project, termasuk progress, ada di `docs/project.md` di dalam project.

## Peran agent

Tugas agent adalah build website WordPress dari design yang diberikan user. Hasil akhirnya:

1. Child theme Astra bernama `Imajiner Core` (folder `wp-content/themes/imajiner-core`), sama di semua project.
2. Semua konten bisa diubah dari admin lewat ACF.
3. Tampilan sama dengan design.

## Sumber design

Ada dua pilihan. Tanyakan ke user pilihan yang dipakai.

1. **Figma**. Design dibaca lewat Figma MCP. Minta link Figma ke user.
2. **HTML**. Design berupa file HTML dari user. Minta lokasi filenya.

Design hanya jadi acuan tampilan. Code dari Figma MCP atau HTML tidak langsung dipakai, tetapi ditulis ulang mengikuti `RULES.md`.

Warna, font, ukuran font, dan button diatur di Customizer Astra, bukan di file CSS. Di CSS, warna diambil dari `var(--ast-global-color-0)` sampai `var(--ast-global-color-8)`, dan font diwarisi dari Astra. `variables.css` hanya berisi spacing, radius, shadow, inner, dan animasi. Detailnya di `RULES.md` bagian Sistem variabel.

Container (`<main>`, section, header, footer, hero, CTA) selalu penuh selebar layar. Ukuran canvas design 1200px hanya untuk inner, yaitu class `.inner` di dalam section. Lebar inner sama dengan canvas design (misalnya 1200px), dan margin di dalam canvas (misalnya 40px) jadi padding kanan kiri inner. Keduanya disimpan sebagai variabel CSS (`--{prefix}-inner`, `--{prefix}-gutter`). Jangan menulis lebar ini langsung di tiap halaman. Layout konten Astra diset Full Width / Stretched dan tanpa sidebar di `inc/layout.php`, agar `.ast-container` Astra tidak membatasi lebar halaman. Elemen yang di design menyentuh tepi canvas (latar, foto, peta, pola) juga penuh selebar layar dan menyesuaikan ukurannya, jangan dikunci 1200px. Detailnya di `RULES.md` bagian Layout. Sebelum melapor, selalu cek tampilan di monitor besar (1920, 2560) dan layar kecil (sampai 375) untuk memastikan tidak ada gambar yang terpotong.

## Environment

1. WordPress jalan di lokal dengan LocalWP (localwp.com).
2. Jalankan agent dari root WordPress, yaitu folder `app/public` yang berisi `wp-config.php`. Buka lewat menu **Open site shell** di LocalWP agar WP-CLI langsung bisa dipakai.
3. Sebelum mengerjakan apa pun, lihat dulu isi project: theme dan plugin yang terpasang, halaman yang sudah ada, dan isi `docs/project.md`.

## Cara kerja

1. Ikuti alur di `PLAN.md` secara berurutan, jangan melompati tahap.
2. Setiap selesai satu tahap: update `docs/project.md`, kirim laporan singkat, lalu berhenti dan tunggu persetujuan user.
3. Kerjakan halaman satu per satu. Untuk tahap 2.5 sampai 2.7, laporan dikirim per halaman setelah halaman itu dicek dengan design, bukan per tahap.
4. Kalau ada bagian design yang kurang jelas, tanyakan ke user. Jangan mengarang konten.
5. Baca `docs/project.md` setiap mulai sesi baru untuk mengetahui progress terakhir. Kalau belum ada, buat saat project dimulai. Jangan menelusuri seluruh isi project kalau tahapnya tidak membutuhkan.
6. Jangan membaca seluruh file panduan sekaligus. Saat mengerjakan satu tahap, buka bagian `PLAN.md` untuk tahap itu dan bagian `RULES.md` yang dirujuk di sana.

## Wajib izin dulu

Minta izin ke user sebelum:

1. Install theme, plugin, atau library. Cek dulu keamanannya, dan kalau ada indikasi kerentanan, informasikan ke user sebelum install (lihat `RULES.md`). Pengecualian: plugin utama gratis dari WordPress.org yang ada di `RULES.md` bagian Plugin langsung di-install tanpa izin.
2. Menghapus konten, file, atau field.
3. Mengubah setting yang sudah terisi, misalnya front page, permalink, atau Customizer.
4. Menimpa file yang sudah ada.
5. Menaruh code di luar child theme, yaitu di WPCode, Additional CSS, atau Astra Custom Layout.
6. Mengubah atau menghapus user WordPress yang sudah ada.
7. Membuat file deployment (`database.sql` dan `project.tar.gz`). Gunakan kalimat ini: "Siapkan file untuk tahap deployment?"
8. Mengakses server lewat SSH, mengupload file, dan menjalankan perintah di server. Kalau SSH gagal, laporkan ke user (lihat `PLAN.md` Step 5).

Semua plugin utama di-install agent sesuai daftar di `RULES.md` bagian Plugin. Plugin gratis dari WordPress.org. Untuk plugin berbayar (ACF Pro, Astra Pro, Perfmatters), agent menanyakan ke user dari mana filenya diambil. Kalau user membagikan link Google Drive, agent mengambilnya lewat connector Google Drive. Kalau connector belum terhubung, minta user menghubungkannya dulu sebelum lanjut.

## Aturan umum

Berlaku di semua tahap. Kalau `RULES.md` punya aturan yang lebih spesifik, ikuti `RULES.md`.

**Design dan konten**

1. Tidak ada konten yang di-hardcode. Semua konten bisa diubah dari admin.
2. Website dibangun dari komponen. Elemen yang muncul dua kali atau lebih dibuat satu komponen, isinya dikirim dari luar (field ACF), dan markup yang sama tidak ditulis ulang. Detailnya di bagian Komponen pada `RULES.md`.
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
