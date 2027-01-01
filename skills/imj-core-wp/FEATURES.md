# FEATURES.md

Fitur opsional untuk project WordPress. Buka hanya bagian fitur yang dipilih user di tahap 1.4. Kalau tidak ada fitur yang dipilih, file ini tidak perlu dibaca.

1. `RULES.md` tetap berlaku: semua isi dari ACF, code di child theme, dan plugin atau library baru harus izin dulu.
2. Kalau plugin utama sudah menyediakan fiturnya, pakai itu. Jangan dibuat ulang.
3. Script dimuat lewat `inc/enqueue.php`, hanya di halaman yang membutuhkannya.
4. Key `localStorage` dan `sessionStorage` memakai prefix project, misalnya `np-popup-{id}`.

## Daftar fitur

Tanyakan semuanya dalam satu pesan di tahap 1.4, sertakan usulan jawaban dari design. Hasilnya dicatat di `docs/project.md`.

| Fitur | Yang ditanyakan |
|---|---|
| Popup | Gambar atau teks, durasi, dan lokasi halaman |
| Bahasa kedua | Bahasa apa, siapa yang menerjemahkan, dan plugin yang dipakai |
| Submenu header | Dipakai sekarang atau disiapkan saja, sampai berapa tingkat |
| Header sticky | Ya atau tidak |
| Preloader | Di halaman mana |
| Peta | Nama lokasi atau alamat |
| Filter daftar | Daftar mana, dan kategori apa saja |
| Urutan manual | Daftar mana yang urutannya punya arti, misalnya jabatan direksi |
| Email form | Alamat sementara selama development dan alamat akhir |

Maintenance tidak perlu ditanyakan, karena selalu memakai SeedProd (`RULES.md` bagian Maintenance mode).

## Popup

1. Dibuat sebagai custom post `popup` lewat ACF, tidak publik. Satu post untuk satu popup, supaya tiap halaman bisa punya popup berbeda.
2. Jenis: gambar dengan link, atau judul, deskripsi, dan button. Field yang tampil mengikuti jenisnya lewat Conditional Logic.
3. Durasi: setiap buka halaman, setiap masuk website, 1, 3, 7, atau 30 hari sekali, dan sekali saja.
4. Lokasi: semua halaman, atau halaman yang dipilih (field Relationship).
5. Maksimal satu popup setiap halaman dibuka. Popup khusus halaman didahulukan dari popup semua halaman.
6. Kalau isinya diganti, popup tampil lagi walaupun durasinya belum habis. Simpan waktu ubah post bersama waktu tampil terakhir.
7. Durasi dicek di browser dengan JavaScript, bukan di PHP, supaya tetap benar saat plugin cache aktif.
8. Gambar baru diunduh kalau popup memang akan tampil.
9. Padding 32px di desktop dan 24px di mobile.
10. Bisa ditutup dengan tombol, klik di luar popup, dan tombol Esc.

## Bahasa kedua

WordPress butuh plugin untuk ini. Usulkan plugin ke user di tahap 1.4 dan pasang sejak tahap 2.1 (izin dulu), supaya URL dan field siap dari awal.

1. Cek dulu dukungan plugin untuk field ACF, Repeater, dan **Options Page**, karena header, footer, 404, dan search menyimpan isinya di Options Page. Contohnya Polylang: dukungan ACF Pro ada di versi Pro, dan Options Page butuh plugin tambahan (ACF Options for Polylang).
2. Sampaikan biaya dan plugin tambahannya ke user sebelum memutuskan.
3. Slug memakai bahasa itu, misalnya `/tentang-kami` dan `/en/about-us`.
4. Tombol ganti bahasa membuka halaman yang sama di bahasa lain, bukan kembali ke beranda.
5. Teks antarmuka di template (misalnya label pagination) memakai `__()` dengan Text Domain `imajiner-core`.
6. Isinya dikerjakan di tahap 2.8, setelah konten bahasa utama selesai.

## Header

1. **Submenu** diambil dari menu WordPress. Kalau baru disiapkan, template tetap mendukung tingkatnya dan dites dengan isi sementara, lalu isi itu dihapus.
2. Submenu bisa dibuka dengan keyboard dan di layar sentuh, bukan hanya hover.
3. **Sticky** diatur dengan toggle di Options Page. Link anchor tidak boleh tertutup header, jadi atur `scroll-margin-top` di section. Saat user login, perhitungkan juga tinggi admin bar.

## Preloader

1. Tampil hanya di halaman yang dipilih user, sekali per sesi (`sessionStorage`).
2. Punya batas waktu. Kalau ada file yang lambat atau script gagal, preloader tetap hilang setelah beberapa detik.
3. Tidak tampil kalau pengunjung memilih kurangi animasi.

## Peta

1. Pakai embed Google Maps, bukan gambar. Nama lokasi atau alamat diisi di field ACF. Pengecualian: peta ilustrasi dari design, misalnya peta lokasi proyek dengan titik sendiri.
2. `<iframe>` memakai `loading="lazy"` dan `title`.
3. Sumbernya didaftarkan di CSP (`frame-src`).

## Filter daftar

1. Tiap filter punya URL sendiri lewat parameter, dan daftar tetap jalan tanpa JavaScript. Query dibaca di `pre_get_posts` atau `WP_Query`. Hanya nilai yang dikenal yang diterima.
2. Jangan memakai nama parameter yang dipakai WordPress, misalnya `category_name`, `tag`, atau `year`. Pakai prefix project.
3. AJAX ditambahkan di atasnya: script mengambil URL filter yang sama, lalu mengganti isi daftar, filter aktif, dan pagination. Tidak perlu endpoint `admin-ajax.php` sendiri.
4. URL di browser ikut berubah (`history.pushState`), dan tombol kembali tetap jalan (`popstate`).
5. Hasil yang sudah dibuka disimpan di browser selama 5 menit, supaya tidak diminta ulang.
6. Kalau permintaan gagal, buka URL filter itu seperti link biasa.
7. Kalau filter diklik cepat berganti-ganti, yang tampil harus hasil klik terakhir.

## Email form

1. Selama development pakai alamat sementara dari user di Email Notifications Fluent Forms.
2. Alamat akhir dicatat sebagai tugas sebelum live di `docs/project.md`, lalu diganti dan dites di tahap 5.3.
