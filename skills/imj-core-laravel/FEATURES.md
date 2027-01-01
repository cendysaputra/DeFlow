# FEATURES.md

Fitur opsional untuk project Laravel. Buka hanya bagian fitur yang dipilih user di tahap 1.4. Kalau tidak ada fitur yang dipilih, file ini tidak perlu dibaca.

1. `RULES.md` tetap berlaku: semua isi dari CMS, memakai token, dan library baru harus izin dulu.
2. Kalau CMS sudah menyediakan fiturnya, pakai itu dan tambahkan hanya bagian yang kurang.
3. Semua script dimuat hanya di halaman yang membutuhkannya. Script inline memakai nonce CSP.
4. Key `localStorage` dan `sessionStorage` memakai prefix project, misalnya `np-popup-{id}`.

## Daftar fitur

Tanyakan semuanya dalam satu pesan di tahap 1.4, sertakan usulan jawaban dari design. Hasilnya dicatat di `docs/project.md`.

| Fitur | Yang ditanyakan |
|---|---|
| Popup | Gambar atau teks, durasi, dan lokasi halaman |
| Bahasa kedua | Bahasa apa, dan siapa yang menerjemahkan |
| Submenu header | Dipakai sekarang atau disiapkan saja, sampai berapa tingkat |
| Header sticky | Ya atau tidak |
| Maintenance dari CMS | Cukup perintah server, atau toggle di CMS dengan countdown |
| Preloader | Di halaman mana |
| Peta | Nama lokasi atau alamat |
| Filter daftar | Daftar mana, dan kategori apa saja |
| Urutan manual | Daftar mana yang urutannya punya arti, misalnya jabatan direksi |
| Email form | Alamat sementara selama development dan alamat akhir |

## Popup

1. Dibuat sebagai collection. Satu entry untuk satu popup, supaya tiap halaman bisa punya popup berbeda.
2. Jenis: gambar dengan link, atau judul, deskripsi, dan button. Field yang tampil mengikuti jenisnya.
3. Durasi: setiap buka halaman, setiap masuk website, 1, 3, 7, atau 30 hari sekali, dan sekali saja.
4. Lokasi: semua halaman, atau halaman yang dipilih.
5. Maksimal satu popup setiap halaman dibuka. Popup khusus halaman didahulukan dari popup semua halaman.
6. Kalau isinya diganti, popup tampil lagi walaupun durasinya belum habis. Simpan penanda versi isi bersama waktu tampil terakhir.
7. Gambar baru diunduh kalau popup memang akan tampil.
8. Padding 32px di desktop dan 24px di mobile.
9. Bisa ditutup dengan tombol, klik di luar popup, dan tombol Esc.

## Bahasa kedua

1. Bahasa ditambahkan di CMS sejak tahap 2.1, supaya URL dan field siap dari awal. Isinya dikerjakan di tahap 2.8 setelah konten bahasa utama selesai.
2. Slug memakai bahasa itu, misalnya `/tentang-kami` dan `/en/about-us`.
3. Tombol ganti bahasa membuka halaman yang sama di bahasa lain, bukan kembali ke beranda.
4. Teks antarmuka di luar CMS (misalnya label pagination dan halaman 500) memakai file bahasa di `lang/`.

## Header

1. **Submenu** diambil dari menu CMS. Kalau baru disiapkan, template tetap mendukung tingkatnya dan dites dengan isi sementara, lalu isi itu dihapus.
2. Submenu bisa dibuka dengan keyboard dan di layar sentuh, bukan hanya hover.
3. **Sticky** diatur dengan toggle di global header. Link anchor tidak boleh tertutup header, jadi atur `scroll-margin-top` di section.

## Maintenance dari CMS

Melengkapi `php artisan down`, bukan menggantikannya. Perintah server tetap dipakai saat deploy atau saat database bermasalah.

1. Toggle, judul, deskripsi, dan waktu selesai ada di global `maintenance`.
2. Middleware membaca toggle itu dan menampilkan `errors/503.blade.php` dengan status 503 dan header `Retry-After`.
3. Halaman admin, login, dan user yang sedang login tetap bisa masuk.
4. Kalau waktu selesai sudah lewat, middleware menganggap maintenance mati, jadi website terbuka tanpa cron. Cron scheduler hanya perlu kalau toggle di CMS juga harus ikut berubah sendiri.
5. Countdown memakai zona waktu website. Kalau waktu selesai kosong, countdown tidak tampil.
6. Kalau CMS memakai cache halaman penuh, pastikan middleware ini jalan sebelum cache. Tes dengan halaman yang sudah pernah dibuka.

## Preloader

1. Tampil hanya di halaman yang dipilih user, sekali per sesi (`sessionStorage`).
2. Punya batas waktu. Kalau ada file yang lambat atau script gagal, preloader tetap hilang setelah beberapa detik.
3. Tidak tampil kalau pengunjung memilih kurangi animasi.

## Peta

1. Pakai embed Google Maps, bukan gambar. Nama lokasi atau alamat diisi di CMS.
2. `<iframe>` memakai `loading="lazy"` dan `title`.
3. Sumbernya didaftarkan di CSP (`frame-src`).

## Filter daftar

1. Pakai fitur filter CMS kalau ada (di Sunrice: `<x-sunrice-cms::entry-filter>`). Fitur itu sudah memberi tiap filter URL sendiri dan tetap jalan tanpa JavaScript.
2. AJAX ditambahkan di atasnya: script mengambil URL filter yang sama, lalu mengganti isi daftar, filter aktif, dan pagination.
3. URL di browser ikut berubah (`history.pushState`), dan tombol kembali tetap jalan (`popstate`).
4. Hasil yang sudah dibuka disimpan di browser selama 5 menit, supaya tidak diminta ulang.
5. Kalau permintaan gagal, buka URL filter itu seperti link biasa.
6. Kalau filter diklik cepat berganti-ganti, yang tampil harus hasil klik terakhir.

## Email form

1. Selama development pakai alamat sementara dari user.
2. Alamat akhir dicatat sebagai tugas sebelum live di `docs/project.md`, lalu diganti dan dites di tahap 4.1.
