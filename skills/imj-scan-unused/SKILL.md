---
name: imj-scan-unused
description: Scan child theme Astra (Imajiner Core) untuk mencari CSS, JS, PHP, HTML, gambar, dan variabel yang tidak terpakai, lalu menghapusnya setelah user setuju. Pakai saat satu halaman selesai dibuat (PLAN.md tahap 2.7), di tahap Pengecekan (PLAN.md tahap 3.1), atau saat user minta "scan code tidak terpakai", "bersihkan code", atau "imj-scan-unused".
---

# Scan code tidak terpakai

Mencari code dan file di child theme yang tidak dipakai lagi, melaporkannya ke user, lalu menghapusnya setelah disetujui. Skill ini untuk stack WordPress. Aturan `wordpress/AGENT.md` dan `wordpress/RULES.md` di skill `imj-core` tetap berlaku.

## Batas

1. Yang di-scan hanya folder child theme: `wp-content/themes/imajiner-core/`.
2. Jangan menyentuh core WordPress, plugin, theme Astra, dan isi database.
3. Code di WPCode, Additional CSS, dan Astra Custom Layout hanya dicocokkan dengan catatan di `docs/project.md`. Yang tidak tercatat dilaporkan, tidak dihapus.
4. Menghapus apa pun wajib izin user dulu (lihat `wordpress/AGENT.md` di skill `imj-core`, bagian Wajib izin dulu).

## Langkah

Jalankan dari folder child theme. Ganti `np` dengan prefix project dari `docs/project.md`.

```bash
cd wp-content/themes/imajiner-core
```

### 1. File yang tidak dimuat

```bash
# CSS dan JS yang tidak di-enqueue
for f in assets/css/*.css assets/js/*.js; do
  grep -rq "$(basename "$f")" inc/ || echo "$f"
done

# File inc yang tidak dimuat functions.php
for f in inc/*.php; do
  grep -q "$(basename "$f")" functions.php || echo "$f"
done

# Template part yang tidak dipanggil
for f in $(find template-parts -name '*.php'); do
  grep -rq "${f%.php}" --include=*.php . || echo "$f"
done

# Gambar dekorasi yang tidak dipakai
for f in $(find assets/img -type f); do
  grep -rq "$(basename "$f")" --include=*.php --include=*.css --include=*.js . || echo "$f"
done
```

### 2. Code yang tidak dipanggil

```bash
# Function PHP dengan prefix yang hanya muncul sekali (di definisinya)
for fn in $(grep -rohE 'function np_[a-z0-9_]+' --include=*.php . | cut -d' ' -f2 | sort -u); do
  [ "$(grep -row "$fn" --include=*.php . | wc -l)" -le 1 ] && echo "$fn"
done

# Class CSS yang tidak ada di PHP dan JS
for c in $(grep -ohE '\.[a-z][a-z0-9-]*' assets/css/*.css | tr -d . | sort -u); do
  grep -rqw --include=*.php --include=*.js -- "$c" . || echo ".$c"
done

# Variabel CSS yang tidak dipakai
for v in $(grep -ohE -- '--np-[a-z0-9-]+' assets/css/variables.css | sort -u); do
  grep -rq -- "var($v" assets/css/ || echo "$v"
done

# Selector data-* di JS yang tidak ada di template
for d in $(grep -ohE 'data-[a-z0-9-]+' assets/js/*.js | sort -u); do
  grep -rq --include=*.php -- "$d" . || echo "$d"
done
```

### 3. Sisa di dalam file

Cari dan periksa satu per satu:

1. Blok code atau HTML yang dikomentari (`<!-- ... -->`, `/* ... */`, `//`) yang berisi code, bukan penanda 2 sampai 3 kata.
2. `console.log`, `var_dump`, `print_r`, `error_log`, dan `debugger` sisa debugging.
3. HTML pembungkus kosong yang tidak punya isi dan tidak dipakai layout.
4. Markup, class, atau teks dummy yang terbawa dari code Figma MCP atau file HTML.
5. Library (misalnya Swiper) yang dimuat di halaman yang tidak memakainya.
6. Field di `acf-json/` yang tidak dipanggil di template, dan field yang dipanggil di template tapi tidak ada di `acf-json/`. Ini hanya dilaporkan.

```bash
grep -rnE 'console\.log|var_dump|print_r|error_log|debugger' --include=*.php --include=*.js .
grep -rn '<!--' --include=*.php .
```

## Jangan dianggap tidak terpakai

Hasil scan di atas hanya kandidat. Sebelum masuk laporan, cek lagi pengecualian ini:

1. File yang dipanggil otomatis oleh template hierarchy: `front-page.php`, `page-{slug}.php`, `archive-*.php`, `single-*.php`, `home.php`, `single.php`, `404.php`, `search.php`, `searchform.php`, `functions.php`, `style.css`, `screenshot.png`, dan isi `woocommerce/`.
2. Function yang dipasang ke hook atau filter (`add_action`, `add_filter`, `add_shortcode`), atau dipanggil dari ACF dan plugin.
3. Class yang ditambahkan lewat JS (`is-open`, `is-active`) atau dirakit dari string, misalnya `'btn-' . $variant`.
4. Class dari WordPress, Astra, dan plugin, misalnya `.current-menu-item`, `.sub-menu`, `.ast-*` (termasuk `ast-button`), `.swiper-*`, dan `.wpcf7-*` dari Contact Form 7.
5. Variabel di `variables.css` yang dipakai lewat `calc()` atau variabel lain.
6. `page-{slug}.php` yang slug halamannya ada di Pages, walaupun file itu tidak dipanggil code lain.

Kalau ragu, masukkan ke laporan dengan status "perlu dicek", jangan dihapus.

## Laporan

Kirim laporan ini ke user, lalu berhenti dan tunggu persetujuan:

```md
## Scan code tidak terpakai

| No | File | Yang tidak terpakai | Alasan | Status |
|---|---|---|---|---|
| 1 | assets/css/about.css | `.about-old-card` | Tidak ada di PHP dan JS | Aman dihapus |
| 2 | inc/helpers.php | `np_format_date()` | Tidak dipanggil di mana pun | Aman dihapus |
| 3 | assets/js/main.js | `data-tab` | Template tab belum dibuat | Perlu dicek |

Hapus yang berstatus "Aman dihapus"?
```

Kalau tidak ada yang ditemukan, laporkan "Tidak ada code tidak terpakai" dan lanjut ke tahap berikutnya.

## Setelah disetujui

1. Hapus hanya item yang disetujui user.
2. Kalau satu file jadi kosong setelah dibersihkan, hapus filenya dan baris enqueue atau `require`-nya.
3. Cek sintaks PHP: `find . -name '*.php' -exec php -l {} \;`.
4. Buka halaman yang terdampak. Pastikan tampilan tidak berubah dan console serta `wp-content/debug.log` bersih.
5. Jalankan scan sekali lagi untuk memastikan tidak ada sisa.
6. Catat ringkasan yang dihapus di `docs/project.md`.
