---
name: imj-core-unused
description: Scan project WordPress (child theme Imajiner Core) atau Laravel untuk mencari code, file, route, gambar, dan variabel yang tidak terpakai, lalu menghapusnya setelah user setuju. Pakai saat user memanggil /imj-core-unused, saat PLAN.md dari imj-core-wp atau imj-core-laravel sampai di tahap 2.7 (setiap halaman selesai) atau 3.1 (seluruh project), atau saat user minta "scan code tidak terpakai" atau "bersihkan code".
---

# imj-core-unused

Mencari code dan file yang tidak dipakai lagi, melaporkannya ke user, lalu menghapusnya setelah disetujui. Aturan di skill stack (`imj-core-wp` atau `imj-core-laravel`) tetap berlaku.

## Stack

Tentukan stack dari isi root project, lalu buka hanya file stack itu:

| Ada di root project | File yang dibuka |
|---|---|
| `wp-config.php` | `WORDPRESS.md` |
| File `artisan` | `LARAVEL.md` |
| Tidak ada keduanya | Berhenti dan tanyakan ke user lokasi project-nya |

Prefix project (misalnya `np`) diambil dari `docs/project.md`. Di tahap 2.7, scan cukup untuk file halaman yang baru selesai. Di tahap 3.1, scan seluruh project.

## Aturan scan

1. Hasil perintah scan hanya kandidat. Cek dulu setiap kandidat dengan daftar "Jangan dianggap tidak terpakai" di file stack sebelum masuk laporan.
2. Kalau ragu, masukkan ke laporan dengan status "Perlu dicek", jangan dihapus.
3. Menghapus apa pun wajib izin user dulu.
4. `docs/project.md` dan `docs/structure.json` tidak pernah dihapus.

## Laporan

Kirim laporan ini ke user, lalu berhenti dan tunggu persetujuan:

```md
## Scan code tidak terpakai

| No | File | Yang tidak terpakai | Alasan | Status |
|---|---|---|---|---|
| 1 | assets/css/about.css | `.about-old-card` | Tidak ada di PHP dan JS | Aman dihapus |
| 2 | app/helpers.php | `np_format_date()` | Tidak dipanggil di mana pun | Aman dihapus |
| 3 | resources/js/app.js | `data-tab` | Template tab belum dibuat | Perlu dicek |

Hapus yang berstatus "Aman dihapus"?
```

Kalau tidak ada yang ditemukan, laporkan "Tidak ada code tidak terpakai" dan lanjut ke tahap berikutnya.

Setelah user setuju, ikuti bagian "Setelah disetujui" di file stack.
