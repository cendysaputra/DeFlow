# LARAVEL.md

Scan code tidak terpakai di project Laravel. Aturan di skill `imj-core-laravel` tetap berlaku.

## Batas

1. Yang di-scan hanya code milik project: `app/`, `resources/`, `routes/`, `config/`, dan `public/img/`.
2. Jangan menyentuh `vendor/`, `public/vendor/`, `public/build/`, `node_modules/`, `database/`, dan isi database.
3. Struktur dan konten CMS (field, collection, global) hanya dicocokkan dengan template dan `docs/structure.json`. Selisihnya dilaporkan, tidak dihapus dari CMS.

## Langkah

Jalankan dari root project (folder berisi `artisan`). Ganti `np` dengan prefix project dari `docs/project.md`.

### 1. File yang tidak dipakai

```bash
# View yang tidak dipanggil (@include, @extends, view(), atau Blade component)
for f in $(find resources/views -name '*.blade.php' -not -path '*/errors/*' -not -path '*/vendor/*' -not -path '*/cms/*'); do
  rel=${f#resources/views/}; rel=${rel%.blade.php}; dot=$(echo "$rel" | tr / .)
  case "$rel" in
    components/*) grep -rqE "<x-${dot#components.}([^a-z0-9.-]|$)" resources/views app || echo "$f" ;;
    *) grep -rqF "$dot" resources/views app routes || echo "$f" ;;
  esac
done

# Script per halaman yang tidak dimuat
for f in resources/js/*.js; do
  [ "$(basename "$f")" = app.js ] && continue
  grep -rq "$(basename "$f")" resources/views resources/js vite.config.js || echo "$f"
done

# Gambar dekorasi yang tidak dipakai
for f in $(find public/img -type f); do
  grep -rq "$(basename "$f")" resources app config || echo "$f"
done

# Controller yang tidak dipakai route
for f in $(find app/Http/Controllers -name '*.php' -not -name 'Controller.php'); do
  grep -rlw "$(basename "$f" .php)" routes app bootstrap | grep -qvx "$f" || echo "$f"
done
```

### 2. Code yang tidak dipanggil

```bash
# Helper PHP dengan prefix yang hanya muncul sekali (di definisinya)
for fn in $(grep -rohE 'function np_[a-z0-9_]+' app | cut -d' ' -f2 | sort -u); do
  [ "$(grep -row "$fn" app resources routes config | wc -l)" -le 1 ] && echo "$fn"
done

# Route bernama yang tidak dipanggil
for r in $(grep -ohE "name\('[^']+'\)" routes/*.php | cut -d"'" -f2 | sort -u); do
  grep -rqF "'$r'" resources app || echo "route $r"
done

# File CSS yang tidak di-import
for f in $(find resources/css -name '*.css' -not -name app.css); do
  grep -rqE "@import ['\"][^'\"]*${f#resources/css/}" resources/css || echo "$f"
done

# @utility yang tidak dipakai
for u in $(grep -rhoE '@utility [a-z0-9-]+' resources/css | cut -d' ' -f2 | sort -u); do
  grep -rqw -- "$u" resources/views resources/js || echo "@utility $u"
done

# Token @theme yang tidak dipakai sebagai class atau var()
for t in $(grep -rhoE -- '--(color|text|font|spacing|radius|shadow)-[a-z0-9-]+' resources/css | sort -u); do
  name=${t#--*-}
  grep -rqE -- "-$name([^a-z0-9-]|$)" resources/views resources/js || grep -rq -- "var($t" resources/css || echo "$t"
done

# Atribut data-* di JS yang tidak ada di template
for d in $(grep -ohE 'data-[a-z0-9-]+' resources/js/*.js | sort -u); do
  grep -rq -- "$d" resources/views || echo "$d"
done
```

Route tanpa nama tidak tertangkap perintah di atas. Cek manual dengan `php artisan route:list --except-vendor`: setiap route harus punya halaman, form, atau link yang memakainya.

### 3. Sisa di dalam file

Cari dan periksa satu per satu:

1. Blok code atau HTML yang dikomentari (`{{-- ... --}}`, `<!-- ... -->`, `/* ... */`, `//`) yang berisi code, bukan penanda 2 sampai 3 kata.
2. `dd(`, `dump(`, `ray(`, `var_dump`, `print_r`, `Log::debug`, `console.log`, dan `debugger` sisa debugging.
3. HTML pembungkus kosong yang tidak punya isi dan tidak dipakai layout.
4. Markup, class, atau teks dummy yang terbawa dari code Figma MCP atau file HTML.
5. Library (misalnya Swiper) yang di-import di script yang tidak dimuat halaman mana pun, dan package di `composer.json` atau `package.json` yang tidak dipakai. Package hanya dilaporkan, menghapusnya ikut aturan izin di `imj-core-laravel`.
6. Field di `docs/structure.json` yang tidak dipanggil di template, dan field yang dipanggil di template tapi tidak ada di struktur CMS. Ini hanya dilaporkan.
7. File sisa percobaan, misalnya `docs/contoh.json` hasil export.

```bash
grep -rnE 'dd\(|dump\(|ray\(|var_dump|print_r|Log::debug|console\.log|debugger' app resources routes config
grep -rnE '\{\{--|<!--' resources/views
```

## Jangan dianggap tidak terpakai

Hasil scan di atas hanya kandidat. Sebelum masuk laporan, cek lagi pengecualian ini:

1. View yang dicari otomatis oleh Laravel atau CMS: `errors/*`, `vendor/*` (override package), dan template CMS seperti `cms/layout.blade.php`, `cms/search.blade.php`, dan `cms/collections/**` di Sunrice.
2. View atau component yang namanya dirakit dari string, misalnya `@include("sections.$page.hero")` atau `<x-dynamic-component>`.
3. Class di `app/` yang dimuat otomatis atau didaftarkan di `bootstrap/app.php` dan `bootstrap/providers.php`: service provider, middleware, command, listener, policy, model, dan view composer. Override bug package (lihat `RULES.md` bagian Keputusan yang sudah tetap) juga termasuk.
4. Class yang ditambahkan lewat JS (`is-open`, `is-active`), varian Tailwind seperti `[&.is-open]:block`, atau class yang dirakit dari string, misalnya `'btn-' . $variant`.
5. Token `@theme` yang dipakai Tailwind lewat nama lain, misalnya `--font-body` yang dipakai sebagai font dasar, atau token yang dirujuk token lain.
6. Route yang dipanggil dari luar template, misalnya route form, webhook, atau route yang dipakai CMS.
7. Isi `config/` dan file `.env` yang dibaca package, walaupun key-nya tidak muncul di code project.

## Setelah disetujui

1. Hapus hanya item yang disetujui user.
2. Kalau satu file jadi kosong setelah dibersihkan, hapus filenya beserta `@include`, import, atau pendaftaran route-nya.
3. Cek sintaks PHP: `find app routes config -name '*.php' -exec php -l {} \;`.
4. Pastikan view masih bisa dikompilasi dan asset masih bisa di-build: `php artisan view:cache && php artisan view:clear`, lalu `npm run build`.
5. Buka halaman yang terdampak. Pastikan tampilan tidak berubah, console bersih, dan tidak ada error baru di `storage/logs/laravel.log`.
6. Jalankan scan sekali lagi untuk memastikan tidak ada sisa.
7. Catat ringkasan yang dihapus di `docs/project.md`.
