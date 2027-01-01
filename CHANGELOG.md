# Changelog

## 2.0.2 (belum dirilis)

Installer:

- File di folder skill yang bukan milik DeFlow tidak lagi dihapus saat update. Yang dihapus hanya file yang tercatat di `.deflow-manifest.json`.
- File DeFlow yang sudah diedit disalin ke `.deflow-backup/<waktu>/` sebelum ditimpa atau dihapus.
- Folder skill atau subfolder yang berupa symlink ditolak, supaya folder lain tidak ikut berubah.
- Folder di tempat file (atau sebaliknya) membatalkan install sebelum ada yang berubah, tanpa stack trace.
- Opsi tidak dikenal ditolak dengan exit code 2. `--dir=<path>` dan `--version` didukung.
- Error sistem file ditampilkan dalam satu baris dengan exit code 1.
- Skill `imj-core` lama dipindah ke backup, tidak dihapus begitu saja.

Skill:

- WordPress tahap 2.6: gambar diupload ke Media Library sebelum field diisi.
- WordPress dan Laravel: standar ukuran baru. Canvas 1440px, jarak section 120px atau 160px (72px di tablet dan mobile), padding, margin, gap, dan radius kelipatan 8 (4 kalau perlu), heading angka genap, dan radius inner lebih kecil dari outer.
- Laravel: `FEATURES.md` baru untuk fitur opsional (popup, bahasa kedua, maintenance dari CMS, preloader, peta, filter), ditanyakan sekaligus di tahap 1.4.
- Laravel: design yang sudah disetujui klien diikuti apa adanya, termasuk breakpoint dan ukuran font.
- Laravel: data yang rutin bertambah memakai collection, dan urutannya mengikuti pengaturan CMS.
- Laravel: "Teks tambahan" diganti "Informasi tambahan" (bisa lebih dari satu, dengan gambar dan layout).
- Laravel: `app.css` dipecah per fungsi, aturan animasi, card dan daftar, halaman 500, serta tahap 2.8 Terjemahan.
- Laravel: salinan database dibuat dengan `vacuum into`, karena `cp` bisa tidak lengkap saat SQLite memakai WAL.
- WordPress: bagian feedback Laravel yang cocok ikut diterapkan: `FEATURES.md`, design yang sudah disetujui klien, pilihan cara pengecekan, "Informasi tambahan", urutan daftar, card, animasi, cadangan sebelum mengubah struktur, dan tahap 2.8 Terjemahan.

Lainnya: tes installer (`npm test`), CI di Linux, Windows dan macOS, `.gitignore`, `SECURITY.md`.

## 2.0.1

- Installer tidak lagi mengikuti symlink file di folder skill terpasang.
- Pesan "mode lama" juga muncul untuk argumen pertama.

## 2.0.0

- Semua skill dipasang sekaligus ke `~/.claude/skills`; mode install dihapus.
