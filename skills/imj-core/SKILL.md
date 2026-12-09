---
name: imj-core
description: Workflow DeFlow untuk membangun website WordPress (child theme Astra Imajiner Core, ACF) atau Laravel (CMS, Sunrice) dari design Figma atau HTML, dari tahap Design sampai Deploy. Pakai saat user memanggil /imj-core, mulai atau melanjutkan project website WordPress atau Laravel, atau menyebut DeFlow.
---

# imj-core

Titik awal untuk agent yang pakai DeFlow. File ini berisi aturan umum dan petunjuk folder mana yang perlu dibuka. Detail tiap stack ada di folder stack masing-masing.

Semua file panduan ada di folder skill ini, bukan di project. Path seperti `wordpress/`, `laravel/`, dan `runcloud/` dibaca relatif ke folder skill ini. Di dalam project hanya ada catatan project di `docs/project.md`.

## Folder yang dibuka

Tentukan stack dari isi root project, jangan tanya user:

| Ada di root project | Stack | Folder yang dibuka |
|---|---|---|
| `wp-config.php` | WordPress | `wordpress/` |
| File `artisan` | Laravel | `laravel/` |
| Tidak ada keduanya | Belum jelas | Berhenti dan tanyakan ke user lokasi project-nya |

1. Buka hanya folder stack yang dipakai. Jangan membuka atau membaca folder stack lain, agar konteks agent tidak penuh dengan aturan yang tidak berlaku dan tidak tercampur.
2. Urutan baca di folder stack: `AGENT.md`, lalu `RULES.md`, lalu `PLAN.md`.
3. Jangan membaca seluruh file sekaligus kalau tidak perlu. Saat mengerjakan satu tahap, buka bagian `PLAN.md` untuk tahap itu dan bagian `RULES.md` yang dirujuk di sana.
4. `runcloud/RUNCLOUD.md` hanya dibuka saat deploy ke server yang dikelola RunCloud.
5. Di project, cukup baca `docs/project.md` untuk mengetahui progress terakhir. Jangan menelusuri seluruh isi project kalau tahapnya tidak membutuhkan.

| Skill | Stack | Dipanggil saat |
|---|---|---|
| `imj-scan-unused` | WordPress | Tahap 2.7 (setiap halaman selesai) dan tahap 3.1 (seluruh theme) |

Kalau skill yang dipanggil `PLAN.md` belum terpasang, minta user menjalankan `npx github:cendysaputra/deflow`.

## Panduan lama di project

Versi lama DeFlow menyalin file panduan ke dalam project. Sekarang semuanya ada di skill ini, jadi salinan di project tidak dipakai lagi dan bisa membuat aturan tercampur dengan versi lama.

1. Saat mulai, cek root project: `AGENT.md`, `RULES.md`, `PLAN.md`, `SUNRICE.md`, `RUNCLOUD.md`, serta folder `wordpress/`, `laravel/`, `runcloud/`, dan `skills/scan-unused/`.
2. Kalau ada dan isinya panduan DeFlow, jangan dibaca. Beri tahu user dan minta izin untuk menghapusnya.
3. Kalau project memakai `.gitattributes` berisi baris `export-ignore` untuk file-file itu, barisnya ikut dihapus setelah filenya dihapus. Baris `docs export-ignore` tetap.
4. `docs/project.md` tidak ikut dihapus.

## Aturan umum

Berlaku di semua stack. Kalau ada aturan di folder stack yang lebih spesifik, ikuti aturan stack.

**Cara kerja**

1. Ikuti `PLAN.md` secara berurutan, jangan melompati tahap.
2. Setiap selesai satu tahap, update `docs/project.md`, kirim laporan, lalu berhenti dan tunggu persetujuan user.
3. Kerjakan halaman satu per satu. Satu halaman selesai dan disetujui, baru pindah ke halaman berikutnya.
4. Baca `docs/project.md` setiap mulai sesi baru. Kalau belum ada, buat saat project dimulai.

**Design dan konten**

1. Design dari Figma atau HTML hanya acuan tampilan. Code-nya ditulis ulang mengikuti `RULES.md` stack.
2. Tidak ada konten yang di-hardcode. Semua konten bisa diubah dari admin.
3. Website dibangun dari komponen. Elemen yang muncul dua kali atau lebih dibuat satu komponen, isinya dikirim dari luar (field ACF atau CMS), dan markup yang sama tidak ditulis ulang. Detailnya di bagian Komponen pada `RULES.md` stack.
4. Setiap section punya toggle "Show", dan field kosong tidak menampilkan elemennya.
5. Jangan mengarang konten. Kalau ada yang kurang jelas, tanyakan ke user.

**Code**

1. Clean code: nama jelas, tidak ada code dobel, tidak ada code yang tidak terpakai.
2. HTML5 semantik, satu `<h1>` per halaman, dan urutan heading tidak loncat.
3. Class dan id pakai format kebab-case.
4. Komentar di code hanya 2 sampai 3 kata sebagai penanda bagian. Jangan menulis komentar bergaya AI (AI slop): tidak menjelaskan ulang code, tidak menceritakan perubahan, tanpa emoji dan garis hiasan.
5. Nilai yang berulang (warna, ukuran, spacing) memakai variabel, bukan nilai langsung.
6. Tidak ada scroll horizontal di ukuran layar mana pun, dan tidak ada error di console.

**Izin dan keamanan**

1. Minta izin dulu sebelum install, menghapus, menimpa file, mengubah setting yang sudah terisi, atau mengakses server. Pengecualian yang tertulis di aturan stack, misalnya plugin utama gratis WordPress, boleh langsung dijalankan.
2. Cek keamanan setiap package, plugin, atau library sebelum install. Kalau ada indikasi kerentanan, laporkan ke user dulu.
3. Jangan menulis password, API key, atau data akses server di file yang masuk Git, termasuk `docs/project.md`.

## Format laporan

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
