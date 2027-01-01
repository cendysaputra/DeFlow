# RULES.md

Aturan yang berlaku untuk semua pekerjaan di project ini.

## WordPress dan theme

1. Pakai child theme dari Astra (wordpress.org/themes/astra). Astra tetap terpasang sebagai theme induk.
2. Nama child theme selalu sama di semua project, tidak mengikuti nama project: Theme Name `Imajiner Core`, folder `wp-content/themes/imajiner-core`, dan Text Domain `imajiner-core`.
3. Selama development, semua code CSS, PHP, dan JS ditulis di dalam child theme ini. Tempat lain hanya opsional (lihat bagian Tempat code opsional).
4. Jangan ubah file core WordPress, file plugin, atau file theme Astra. Perubahan code lewat child theme, hook, dan filter. Customizer hanya untuk pengaturan Astra seperti warna, font, button, dan lebar container.
5. Function, hook, handle CSS/JS, dan variabel CSS pakai prefix project. Hindari prefix yang sudah dipakai pihak lain seperti `wp`, `ast`, `wc`, atau `acf`.

### Penulisan prefix

Prefix project cukup satu singkatan, misalnya `np` untuk "Nusa Prima". Tanda pemisahnya mengikuti tempat prefix itu ditulis:

| Dipakai di | Pemisah | Contoh |
|---|---|---|
| Function PHP, variabel PHP, nama hook, option key | `_` | `np_section_id()`, `$np_link`, `np_after_hero` |
| Class CSS, id, variabel CSS, handle CSS/JS, atribut `data-*`, event JS | `-` | `.np-header`, `--np-gutter`, `np-main`, `data-np-slider`, `np-menu-open` |

1. Tanda `-` tidak boleh dipakai di nama function dan variabel PHP, karena dibaca sebagai tanda kurang.
2. Nama field ACF tidak memakai prefix project, tetapi kode halaman (lihat Penamaan field).
3. Text Domain tidak memakai prefix project, tetapi tetap `imajiner-core`.
4. Contoh code di file ini memakai prefix `np`. Ganti dengan prefix project yang tercatat di `docs/project.md`.

Header `style.css` child theme:

```css
/*
Theme Name: Imajiner Core
Template: astra
Version: 1.0.0
Description: Child theme Astra untuk website {Nama Project}.
Text Domain: imajiner-core
Update URI: false
*/
```

`Update URI: false` mencegah WordPress menimpa child theme dengan theme lain yang slug-nya sama.

## Susunan file child theme


| File atau folder                           | Isi                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------- |
| `front-page.php`                           | Halaman depan                                                             |
| `page-{slug}.php`                          | Halaman statis, satu file per halaman                                     |
| `archive-{cpt}.php` dan `single-{cpt}.php` | Listing dan detail custom post                                            |
| `404.php` | Halaman tidak ditemukan |
| `search.php` dan `searchform.php` | Halaman hasil pencarian dan form search |
| `home.php` dan `single.php` | Listing dan detail berita atau artikel (Posts bawaan WordPress), kalau ada |
| `woocommerce/` | Override template WooCommerce, misalnya `archive-product.php` dan `single-product.php` |
| `template-parts/global/`                   | Header, footer, call to action, dan informasi tambahan                    |
| `template-parts/components/`               | Komponen kecil seperti button dan card                                    |
| `template-parts/{halaman}/`                | Section per halaman, satu file per section                                |
| `inc/`                                     | Code PHP: enqueue, helper, ACF, layout, keamanan                          |
| `assets/css/` dan `assets/js/`             | Style dan script                                                          |
| `assets/img/`                              | Ikon antarmuka dan gambar yang posisinya dihitung script                  |
| `acf-json/`                                | Field group ACF                                                           |


1. File halaman hanya memanggil section dengan `get_template_part()`. Isi section ada di `template-parts/{halaman}/`.
2. `functions.php` hanya memuat file dari `inc/`.
3. Gambar konten disimpan di Media Library dan dipilih lewat field ACF. Gambar hiasan yang mungkin diganti user (latar, garis, ornamen) juga dibuat jadi field. Yang tetap di `assets/img/` hanya ikon antarmuka dan gambar yang posisinya dihitung script.

Daftar file lengkapnya ada di `PLAN.md` tahap 2.1.

## Pengaturan WordPress

1. Halaman depan memakai halaman statis (Settings, Reading).
2. Permalink memakai `/%postname%/`.
3. Hapus konten bawaan yang tidak dipakai: post "Hello world!" dan "Sample Page" (izin dulu). Theme bawaan WordPress (Twenty Twenty-Five dan lainnya) juga dihapus setelah child theme `Imajiner Core` aktif (izin dulu). Astra dan `Imajiner Core` tidak ikut dihapus.
4. Zona waktu `Asia/Jakarta` dan bahasa situs Bahasa Indonesia (`id_ID`).
5. Pendaftaran user baru dimatikan.
6. Kalau memakai WooCommerce, mata uang Rupiah (`IDR`) dan negara toko Indonesia.

## Plugin

Plugin utama, dipasang di setiap project:


| Plugin                                                       | Slug                         | Download                                                                                             | Fungsi                                                                  |
| ------------------------------------------------------------ | ---------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Advanced Custom Fields Pro                                   | `advanced-custom-fields-pro` | Dari user                                                                                            | Field konten, custom post, Repeater, dan Options Page                   |
| Astra Pro                                                    | `astra-addon`                | Dari user                                                                                            | Fitur tambahan Astra, termasuk Custom Layout                            |
| Perfmatters                                                  | `perfmatters`                | Dari user                                                                                            | Optimasi performa: matikan script yang tidak dipakai, lazyload, preload |
| Classic Editor                                               | `classic-editor`             | [Download](https://downloads.wordpress.org/plugin/classic-editor.latest-stable.zip)                  | Editor halaman yang ringkas karena konten diisi lewat ACF               |
| Disable Admin Notices Individually                           | `disable-admin-notices`      | [Download](https://downloads.wordpress.org/plugin/disable-admin-notices.latest-stable.zip)           | Menyembunyikan notifikasi plugin di dashboard                           |
| SeedProd (Coming Soon Page, Maintenance Mode, Landing Pages) | `coming-soon`                | [Download](https://downloads.wordpress.org/plugin/coming-soon.latest-stable.zip)                     | Halaman coming soon atau maintenance                                    |
| Joinchat                                                     | `creame-whatsapp-me`         | [Download](https://downloads.wordpress.org/plugin/creame-whatsapp-me.latest-stable.zip)              | Tombol WhatsApp                                                         |
| ShortPixel Image Optimizer                                   | `shortpixel-image-optimiser` | [Download](https://downloads.wordpress.org/plugin/shortpixel-image-optimiser.latest-stable.zip)      | Compress gambar di Media Library                                        |
| The SEO Framework                                            | `autodescription`            | [Download](https://downloads.wordpress.org/plugin/autodescription.latest-stable.zip)                 | SEO                                                                     |
| User Role Editor                                             | `user-role-editor`           | [Download](https://downloads.wordpress.org/plugin/user-role-editor.latest-stable.zip)                | Atur hak akses role user                                                |
| White Label CMS                                              | `white-label-cms`            | [Download](https://downloads.wordpress.org/plugin/white-label-cms.latest-stable.zip)                 | Branding halaman login dan dashboard admin                              |
| Fluent Forms | `fluentform` | [Download](https://downloads.wordpress.org/plugin/fluentform.latest-stable.zip) | Semua form di website. Submission tersimpan di admin dan dikirim ke email |
| WP Armour - Honeypot Anti Spam                               | `honeypot`                   | [Download](https://downloads.wordpress.org/plugin/honeypot.latest-stable.zip)                        | Anti spam di form                                                       |
| WP Mail SMTP                                                 | `wp-mail-smtp`               | [Download](https://downloads.wordpress.org/plugin/wp-mail-smtp.latest-stable.zip)                    | Pengiriman email lewat SMTP                                             |


Plugin opsional, dipasang sesuai kebutuhan project:


| Plugin          | Slug                         | Download                                                                                        | Fungsi                                                                    |
| --------------- | ---------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| WooCommerce     | `woocommerce`                | [Download](https://downloads.wordpress.org/plugin/woocommerce.latest-stable.zip)                | Produk, hanya kalau ada di design                                         |
| WPCode          | `insert-headers-and-footers` | [Download](https://downloads.wordpress.org/plugin/insert-headers-and-footers.latest-stable.zip) | Tempat code opsional untuk fitur baru (lihat bagian Tempat code opsional) |
| LiteSpeed Cache | `litespeed-cache`            | [Download](https://downloads.wordpress.org/plugin/litespeed-cache.latest-stable.zip)            | Cache, dipasang di server yang mendukung                                  |


1. Semua plugin di-install oleh agent. Plugin utama gratis dari WordPress.org (link resmi di tabel) langsung di-install tanpa izin user. Plugin berbayar tetap minta izin dulu.
2. Plugin gratis diambil dari WordPress.org. Link download di tabel adalah versi stabil terbaru, dan WP-CLI mengunduh dari sumber yang sama:
   ```bash
    wp plugin install classic-editor disable-admin-notices coming-soon creame-whatsapp-me shortpixel-image-optimiser autodescription user-role-editor white-label-cms fluentform honeypot wp-mail-smtp --activate
   ```
3. File plugin berbayar (ACF Pro, Astra Pro, Perfmatters) diberikan user, lihat bagian Plugin berbayar.
4. Plugin opsional dan plugin di luar daftar ini harus izin dulu sebelum di-install.
5. Cek keamanan setiap plugin sebelum install (lihat bagian Cek keamanan sebelum install), termasuk plugin yang di-install tanpa izin. Kalau ada indikasi kerentanan, plugin itu jangan di-install dan laporkan ke user.
6. Maintenance mode dan coming soon memakai SeedProd (lihat bagian Maintenance mode). Mode-nya tidak diaktifkan tanpa izin user.
7. ShortPixel Image Optimizer dipasang versi gratis dari WordPress.org, hanya dari link di tabel (slug `shortpixel-image-optimiser`, ejaan "optimiser" dengan huruf s). Jangan pakai versi lain. API key atau lisensinya diinput sendiri oleh user di Settings, ShortPixel.
8. Setting plugin yang butuh data dari user (license key plugin berbayar, akun SMTP, API key ShortPixel, nomor WhatsApp, logo White Label) ditanyakan ke user, jangan dikarang.

### Plugin berbayar

1. Tanyakan ke user: **"File plugin pro (ACF Pro, Astra Pro, Perfmatters) diambil dari mana?"** User menjawab sendiri, misalnya:
   1. **Link Google Drive.** User membagikan link folder atau file-nya. Agent mengambil file lewat connector Google Drive. Kalau connector belum terhubung, berhenti dan minta user menghubungkannya dulu, lalu lanjut setelah terhubung.
   2. **File zip di komputer.** User memberi lokasi file-nya.
   3. **Di-install sendiri oleh user.** Agent menunggu, lalu cek dengan `wp plugin is-active`.
2. Jangan mencari file plugin dari sumber lain selain yang diberikan user, dan jangan menyimpan link Drive di file yang masuk Git.
3. Pilih file zip sesuai nama plugin, misalnya `advanced-custom-fields-pro-*.zip`, `astra-addon-plugin-*.zip`, dan `perfmatters*.zip`. Kalau ada beberapa versi, ambil versi terbaru.
4. File yang diunduh dari Drive disimpan di folder sementara di luar project, bukan di `wp-content` atau root WordPress.
5. Install dari file zip, lalu hapus zip yang diunduh dari Drive:
   ```bash
    wp plugin install {lokasi}/advanced-custom-fields-pro-*.zip {lokasi}/astra-addon-plugin-*.zip {lokasi}/perfmatters*.zip --activate
   ```
6. Cek versi yang terpasang (`wp plugin list`). Versi file dari user bisa tertinggal dari versi resmi. Kalau ada versi lebih baru atau ada catatan kerentanan, laporkan ke user.
7. License key tiap plugin berbayar ditanyakan ke user dan dimasukkan oleh user di admin.

## Tempat code opsional

Development dikerjakan seluruhnya di child theme. Tiga tempat di bawah hanya opsional, dipakai untuk fitur baru atau tambahan kecil setelah development selesai.


| Tempat                       | Dipakai untuk                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| WPCode                       | Snippet PHP atau script tambahan, misalnya Google Analytics, pixel, dan kode verifikasi |
| Additional CSS di Customizer | Tambahan atau perbaikan CSS yang kecil                                                  |
| Astra Custom Layout          | Tambahan HTML atau script lewat hook Astra, misalnya di `wp_footer`                     |


1. Jangan pakai tiga tempat ini untuk code utama seperti template, section, komponen, dan style global.
2. Tanyakan dulu ke user sebelum menaruh code di sana.
3. Setiap code yang ditaruh di sana dicatat di `docs/project.md`: tempatnya, nama snippet, dan fungsinya.
4. Code di tiga tempat ini tersimpan di database, bukan di file. Aturan penulisan code tetap berlaku.
5. Kalau tambahannya sudah banyak atau saling berkaitan, pindahkan ke child theme.

## Konten dan ACF

1. Tidak ada konten yang di-hardcode. Ini berlaku untuk background image, background video, judul, deskripsi, gambar, video, label button, link, dan lainnya.
2. Semua konten dibuat jadi field ACF, kecuali menu navigasi yang memakai menu bawaan WordPress. Field dibuat sesuai isi masing-masing halaman.
3. Pakai ACF Pro. File plugin diberikan user (lihat bagian Plugin berbayar).
4. Custom post type dan taxonomy dibuat lewat ACF, bukan lewat code `register_post_type()`.
5. Field group disimpan sebagai JSON di folder `acf-json/` dalam child theme.
6. Setiap section dan setiap field mengikuti aturan tampil dan sembunyi di bawah.
7. Semua output di-escape pakai `esc_html()`, `esc_attr()`, `esc_url()`, atau `wp_kses_post()`.
8. Halaman 404, halaman search, dan konten global juga punya field sendiri. Ketiganya bukan post, jadi field-nya disimpan di Options Page dan dibaca dengan parameter `'option'`, misalnya `get_field( 'nf_judul', 'option' )`, `np_show( 'nf_tampil_pesan', 'option' )`, dan `np_section_id( 'nf_id_pesan', 'pesan', 'option' )`.
9. Field gambar memakai return format ID. Field tombol dan link memakai tipe Link.
10. Video tidak diupload ke Media Library. Video diupload dulu ke platform video (YouTube, Vimeo, atau lainnya) oleh user, lalu di website hanya ditampilkan lewat embed. Field video memakai tipe oEmbed atau URL.
11. Teks sama persis dengan design, termasuk tanda baca dan huruf besar. Jangan merapikan atau meringkas kalimat.
12. Data yang belum ada dari klien ditandai jelas, misalnya `[Nama]`, dan dicatat di `docs/project.md`.
13. Sebelum mengubah struktur yang sudah berisi data (mengganti nama, tipe, atau posisi field, menghapus field, mengubah key custom post), simpan cadangan di luar folder WordPress: `wp db export {folder di luar project}/backup.sql`. Nilai lama ACF tidak ikut pindah saat nama field diganti, jadi cek dulu apakah fieldnya sudah berisi.

### Tampil dan sembunyi

Berlaku di semua halaman, custom post, dan konten global.

**Toggle per section**

1. Setiap section punya satu field toggle bertipe True / False, dengan default aktif.
2. Toggle aktif berarti section tampil. Toggle nonaktif berarti section tidak dirender sama sekali di frontend, termasuk pembungkusnya.
3. Nama field toggle memakai pola `{kode halaman}_tampil_{section}`, misalnya `hm_tampil_komunitas`.
4. Toggle ditaruh di bawah semua field isi section itu, dengan label "Show". Jangan ditaruh di atas field. Urutan grup field section: field isi, toggle "Show", lalu "Section ID".
5. Halaman yang belum pernah disimpan dianggap aktif. Section hanya disembunyikan kalau toggle memang dimatikan.
6. Pengecekannya dibuat sekali di `inc/helpers.php` sebagai `np_show()`, lalu dipakai di semua section.

**ID section**

1. Setiap section punya satu field ID bertipe Text, dengan default kosong.
2. Field ID ditaruh paling bawah di grup field section itu, setelah toggle "Show", dengan label "Section ID" dan instruksi "Contoh: section-name".
3. Nama field ID memakai pola `{kode halaman}_id_{section}`, misalnya `hm_id_komunitas`.
4. Agent menentukan ID bawaan (fallback) untuk setiap section di template, dalam format kebab-case sesuai nama section, misalnya `komunitas`.
5. Kalau field kosong, `id` section memakai ID bawaan. Kalau field diisi user, `id` langsung diganti dengan isi field itu.
6. Isi field dibersihkan dengan `sanitize_title()`, jadi spasi dan huruf besar otomatis berubah ke format kebab-case. Kalau hasilnya kosong, pakai ID bawaan.
7. ID section dipakai untuk link anchor, misalnya `#komunitas` di menu. ID dalam satu halaman tidak boleh kembar.
8. Fungsinya dibuat sekali di `inc/helpers.php` sebagai `np_section_id()`, lalu dipakai di semua section. Untuk konten global dari Options Page, isi parameter ketiga dengan `'option'`.

**Informasi tambahan**

Setiap halaman di Pages punya Repeater "Informasi tambahan", supaya user bisa menambah section sendiri tanpa mengubah template.

1. Dibuat sebagai satu field group sendiri dengan location Post Type sama dengan Page dan Order No. paling besar, jadi otomatis ada di semua halaman dan tampil paling bawah. Default kosong.
2. Nama fieldnya `informasi_tambahan`, tanpa kode halaman.
3. Setiap baris berisi judul (Text), deskripsi (WYSIWYG), gambar, dan layout (Select): gambar kanan, kiri, atas, atau bawah. Jumlah barisnya bebas.
4. Tampilannya satu file, `template-parts/global/info.php`, dipanggil dengan `get_template_part()` sebagai baris terakhir di dalam `<main>` pada `front-page.php` dan semua `page-{slug}.php`.
5. Satu baris tampil sebagai satu section dengan `.inner` dan jarak yang sama seperti section lain. Baris tanpa gambar tampil sebagai teks saja. Baris kosong tidak dirender.
6. Di tablet dan mobile, gambar kiri dan kanan jadi satu kolom.
7. Judul memakai `<h2>`. Heading di dalam deskripsi mulai dari `<h3>`, tidak boleh `<h1>`. Deskripsi dicetak dengan `wp_kses_post()`.

**Field kosong**

1. Kalau field kosong, elemennya tidak dirender di frontend, termasuk pembungkus, label, dan ikon pendampingnya. Pengecualian: gambar card (lihat bagian Card dan daftar).
2. Kalau semua field dalam satu blok kosong, blok itu juga tidak dirender.
3. Repeater tanpa isi tidak merender list atau slider kosong.
4. Layout tetap rapi saat ada elemen yang hilang.

**Tanpa error di console**

1. Section atau elemen yang disembunyikan tidak boleh menimbulkan error di console browser atau error PHP.
2. JavaScript mengecek dulu apakah elemennya ada sebelum dijalankan.
3. CSS dan JS milik section yang disembunyikan tidak boleh merusak section lain.

Contoh:

```php
<?php if ( np_show( 'hm_tampil_hero' ) ) : ?>
	<section id="<?php echo esc_attr( np_section_id( 'hm_id_hero', 'hero' ) ); ?>" class="hero">

		<?php if ( $title ) : ?>
			<h1 class="hero-title"><?php echo esc_html( $title ); ?></h1>
		<?php endif; ?>

	</section>
<?php endif; ?>
```

```php
// Toggle section
function np_show( $field, $post_id = false ) {
	$value = get_field( $field, $post_id );

	return null === $value || (bool) $value;
}

// ID section
function np_section_id( $field, $fallback, $post_id = false ) {
	$id = sanitize_title( (string) get_field( $field, $post_id ) );

	return $id ? $id : $fallback;
}
```

```js
// Slider testimoni
const slider = document.querySelector('[data-testimoni-slider]');

if (slider) {
  new Swiper(slider);
}
```

### Penamaan field

Nama field pakai snake_case dengan susunan `{kode halaman}_{section}_{isi}`.


| Bagian                         | Contoh                                                  |
| ------------------------------ | ------------------------------------------------------- |
| Kode halaman, 1 sampai 2 huruf | `hm` untuk beranda, `kt` untuk kontak, `g` untuk global |
| Field biasa                    | `hm_hero_judul`, `kt_bantuan_tombol`, `g_logo`          |
| Toggle section                 | `hm_tampil_komunitas`                                   |
| ID section                     | `hm_id_komunitas`                                       |
| Isi berulang                   | `hm_faq` dengan sub field `pertanyaan` dan `jawaban`    |
| Informasi tambahan halaman     | `informasi_tambahan`, sama di semua halaman             |
| Alt gambar khusus              | `hm_hero_visual_alt`                                    |


1. Daftar kode halaman dicatat di `docs/project.md` agar tidak ada yang kembar.
2. Isi berulang yang sedikit dan jarang berubah, seperti slide hero dan FAQ, pakai Repeater. Data yang rutin ditambah atau diganti user, seperti testimonial, manajemen, penghargaan, lowongan, laporan, dan dokumen, jadi custom post, dan kelompoknya memakai taxonomy (lihat bagian Konten yang berpotensi jadi custom post).
3. Konten global (logo, link toko, media sosial, footer, call to action) pakai Options Page.
4. Menu navigasi pakai menu bawaan WordPress (Appearance, Menus), bukan field ACF.

### Kerapian field ACF

Field dipakai user untuk mengubah konten sendiri, jadi harus mudah dicari dan diisi, bukan sekadar ada.

1. Satu field group untuk satu halaman atau satu custom post, dengan judul yang jelas, misalnya "Beranda" atau "Testimonial". Location rule hanya mengarah ke halaman atau post type itu. Pengecualian: field group "Informasi tambahan" berlaku untuk semua Pages.
2. Setiap section dipisah dengan field Tab (placement Top) berlabel nama section, misalnya "Hero" atau "Tentang Kami". Urutan tab sama dengan urutan section di frontend dari atas ke bawah.
3. Urutan field di dalam tab mengikuti urutan tampil di frontend, misalnya judul, deskripsi, gambar, lalu button. Toggle "Show" dan field "Section ID" selalu paling bawah.
4. Label memakai bahasa Indonesia yang singkat dan mudah dipahami user awam, misalnya "Judul" atau "Gambar latar". Label tidak memakai nama field (`hm_hero_judul`) dan tidak mengulang nama section, karena sudah terlihat dari tab.
5. Instructions (deskripsi di bawah label) diisi hanya kalau menambah informasi, misalnya "Maksimal 2 baris" atau "Ukuran 1920×800px". Panjangnya 2 sampai 3 kata, tidak pernah kalimat. Kalau label sudah jelas, kosongkan. Berlaku juga untuk sub field Repeater dan toggle "Show". Field "Section ID" selalu memakai "Contoh: section-name".
6. Field yang berpasangan disusun berdampingan lewat Wrapper Width, dan setiap baris terisi penuh, misalnya gambar desktop dan mobile 50% dan 50%, label 33% dan judul 67%, atau "Show" 33% dan "Section ID" 67%. Textarea, WYSIWYG, Repeater, dan Gallery tetap 100%.
7. Tipe field sesuai isinya: Image untuk gambar (return format Array agar alt ikut), Link untuk button (bukan dua field teks terpisah), Text untuk judul satu baris, WYSIWYG untuk deskripsi, Textarea untuk teks pendek beberapa baris tanpa format, URL untuk link embed video, dan True / False dengan Stylized UI untuk toggle.
8. Repeater memakai layout Block atau Row, Collapsed diarahkan ke sub field yang paling mudah dikenali (judul atau nama), dan Button Label sesuai isinya, misalnya "Tambah slide". Isi Minimum dan Maximum Rows kalau design membatasi jumlahnya.
9. Placeholder diisi contoh isi kalau membantu user, misalnya contoh format nomor telepon.
10. Field yang hanya berlaku di kondisi tertentu memakai Conditional Logic, misalnya field URL video hanya muncul kalau jenis media "Video".
11. Field section tidak dibuat Required, karena field kosong memang menyembunyikan elemennya. Required hanya untuk isi wajib custom post, misalnya nama di testimonial.
12. Tidak ada field yang tidak dipakai di template, field kembar, atau field uji coba.
13. Settings Presentation field group dibiarkan default ACF: Style **Standard (WP metabox)** (`'style' => 'default'`), Position **Normal (after content)**, Label Placement **Top aligned**, dan Instruction Placement **Below labels**. Jangan memakai Style Seamless, karena kotak metabox hilang dan tampilan admin jadi berbeda dari biasanya.
14. Setelah field group selesai, buka halamannya di admin dan cek: field tampil di dalam kotak metabox, tab urut, lebar field rapi, serta label dan Instructions jelas.

## Pages dan custom post

Lihat nama canvas di Figma untuk menentukan jenis halamannya:


| Nama canvas        | Dibuat sebagai                                                                    |
| ------------------ | --------------------------------------------------------------------------------- |
| `archive - {nama}` | Halaman listing custom post (`archive-{cpt}.php`)                                 |
| `single - {nama}`  | Halaman detail custom post (`single-{cpt}.php`)                                   |
| Selain itu         | Halaman statis di Pages (`page-{slug}.php`, halaman depan pakai `front-page.php`) |


Kalau design berupa HTML, tanyakan ke user mana yang archive dan mana yang single atau agent baca dan putuskan sendiri, lalu konfirmasikan pada user. Slug mengikuti nama file HTML, misalnya `tentang-kami.html` jadi `/tentang-kami`. Bahasa kedua memakai slug bahasa itu.

Pengecualian: canvas archive dan single untuk berita, artikel, atau blog memakai Posts bawaan WordPress (`home.php` dan `single.php`), dan untuk produk memakai WooCommerce (folder `woocommerce/`). Keduanya bukan custom post.

### Konten yang berpotensi jadi custom post

Tabel ini gambaran awal saat memetakan konten di tahap 1.4. Keputusan akhirnya tetap ikuti design dan dikonfirmasi ke user.

| Konten | Biasanya dibuat sebagai | Halaman archive dan single | Catatan |
| --- | --- | --- | --- |
| Testimonial | Custom post `testimonial` | Biasanya tidak ada | Isi: nama, jabatan atau asal, foto, teks. Ditampilkan di section lewat query |
| Berita, Artikel, Blog | Posts bawaan WordPress, bukan custom post | Ada (`home.php` atau halaman Posts, dan `single.php`) | Pakai kategori dan tag bawaan WordPress |
| Product | WooCommerce. Custom post `produk` hanya kalau ada permintaan khusus dari user | Ada (`woocommerce/archive-product.php` dan `woocommerce/single-product.php`) | Kalau memakai custom post, jangan pakai key `product` karena dipakai WooCommerce |
| Projects | Custom post `project` | Ada | Bisa punya taxonomy kategori atau status |
| Portfolio | Custom post `portfolio` | Ada | Dipisah dari Projects kalau isinya berbeda |
| Gallery archive | Custom post `gallery` | Ada archive dan single. Item di archive diarahkan ke halaman single | Isi: field Gallery ACF. Album pakai taxonomy. Popup (lightbox) hanya kalau design atau user memintanya |
| Management | Custom post `management` | Biasanya tidak ada | Isi: nama, jabatan, foto, urutan |
| Penghargaan, Lowongan, Laporan, Dokumen | Custom post masing-masing, misalnya `penghargaan` | Biasanya tidak ada, kecuali lowongan | Kelompok seperti tahun atau jenis memakai taxonomy |
| Type | Custom post `tipe` | Ada | Tipe rumah atau unit. Hubungan ke Cluster hanya kalau projectnya membutuhkan |
| Unit | Custom post `unit` | Ada | Hubungan ke Type hanya kalau projectnya membutuhkan |
| Cluster | Custom post `cluster` | Ada | Kalau tidak punya halaman detail, cukup jadi taxonomy |

1. Konten dijadikan custom post kalau isinya berulang dan akan ditambah atau diubah sendiri oleh user. Kalau isinya sedikit dan jarang berubah, cukup Repeater di halaman.
2. Custom post tanpa halaman archive dan single tetap dibuat, tapi diset tidak publik (`publicly_queryable` dan `has_archive` mati), dan hanya ditampilkan lewat query di section.
3. Key custom post dan taxonomy pakai huruf kecil, maksimal 20 karakter, dan tidak memakai nama yang dipakai WordPress seperti `type`, `post`, `page`, `category`, `tag`, `author`, `year`, atau `name`. Karena itu Type memakai key `tipe`.
4. Slug URL boleh berbeda dari key, misalnya key `project` dengan slug `projects`. Setelah membuat atau mengubah custom post, simpan ulang permalink (`wp rewrite flush`).
5. Cluster, Type, dan Unit belum tentu saling terhubung. Cek design dan konfirmasi ke user dulu. Kalau memang terhubung, pakai field Relationship atau Post Object ACF, bukan teks biasa.
6. Daftar custom post dan taxonomy yang dipakai dicatat di `docs/project.md`.

### Urutan daftar

1. Urutan bawaan semua custom post dan Posts adalah tanggal terbit, terbaru di atas.
2. Urutan manual hanya dipakai kalau urutannya punya arti, misalnya jabatan direksi, atau kalau user memintanya. Pakai kolom **Order** bawaan WordPress (`menu_order`): aktifkan dukungan Page Attributes di custom post itu, lalu query memakai `'orderby' => array( 'menu_order' => 'ASC', 'date' => 'DESC' )`.
3. Urutan tiap custom post ditentukan di satu function di `inc/helpers.php`, dipakai oleh archive (`pre_get_posts`) dan semua section. Template tidak mengurutkan sendiri.
4. Di mode manual, post baru punya Order 0, jadi tampil di paling atas sampai angkanya diisi. Beri tahu user.
5. Plugin untuk mengurutkan dengan geser (drag) hanya dipasang dengan izin user.
6. Catat urutan tiap custom post di `docs/project.md`.

### Halaman wajib di luar design

Selain halaman dari design, setiap project wajib punya tiga halaman ini, walaupun tidak ada di design:

| Halaman | Dibuat dengan | Isi |
|---|---|---|
| 404 | `404.php` di child theme | Judul, deskripsi, dan button kembali ke beranda dari field ACF |
| Maintenance | SeedProd | Lihat bagian Maintenance mode di bawah |
| Search | `search.php` dan `searchform.php` di child theme | Form search, jumlah hasil, daftar hasil, pagination, dan pesan kalau hasil kosong |

1. Kalau design punya tampilan untuk halaman ini, ikuti design. Kalau tidak ada, pakai style global dan komponen yang sudah ada (header, footer, card, button), lalu laporkan ke user bahwa tampilannya dibuat tanpa design.
2. Teks seperti judul, deskripsi, label button, placeholder form search, dan pesan hasil kosong berasal dari field ACF di Options Page, tidak di-hardcode. Kalau tidak ada di design, tanyakan ke user.
3. Halaman search:
   1. Kata kunci dicetak dengan `esc_html( get_search_query() )`.
   2. Hasil memakai card yang sama dengan listing, dan dibatasi dengan pagination.
   3. Custom post yang tidak perlu muncul di hasil search diatur di ACF (opsi "Exclude From Search").
   4. Form search di header atau tempat lain memakai `get_search_form()`, supaya semuanya memakai `searchform.php` yang sama.
4. Halaman 404 dan search tetap memakai header dan footer website.

### Maintenance mode

Halaman maintenance memakai SeedProd, bukan dibuat di child theme.

1. Halaman maintenance dibuat di SeedProd (menu SeedProd, Maintenance Mode). Agent hanya mengatur tampilannya agar sesuai design: logo, warna, font, judul, dan deskripsi.
2. Teks judul dan deskripsi ditanyakan ke user kalau tidak ada di design. Jangan mengarang.
3. Menyalakan dan mematikan maintenance dilakukan lewat toggle di SeedProd. Default mati, dan agent tidak menyalakannya tanpa izin user.
4. Kalau perlu jadwal selesai otomatis, pakai pengaturan jadwal di SeedProd kalau tersedia di versi yang terpasang. Kalau tidak tersedia, laporkan ke user.
5. Halaman maintenance tetap mengikuti hierarki heading: satu `<h1>` untuk judulnya.
6. Tidak ada file maintenance di child theme.

## Komponen

Website dibangun dari komponen. Markup yang sama tidak boleh ditulis ulang di beberapa tempat, dan komponen tidak boleh berisi konten hardcode.

1. Elemen yang muncul dua kali atau lebih wajib dibuat satu komponen, lalu dipanggil di mana pun dibutuhkan. Contohnya header, footer, call to action, card, button, judul section, dan item slider.
2. Komponen hanya berisi markup dan class. Semua isinya (teks, link, gambar, ikon) dikirim dari luar lewat `$args`, dan nilainya berasal dari field ACF. Komponen tidak memanggil field halaman tertentu.
3. Perbedaan tampilan dibuat sebagai varian lewat parameter, misalnya `'variant' => 'outline'`, bukan file komponen baru yang isinya hampir sama.
4. Konten global seperti header, footer, dan call to action disimpan di satu tempat, jadi cukup diubah sekali.
5. Sebelum membuat komponen baru, cek dulu apakah sudah ada yang bisa dipakai. Daftar komponen dicatat di `docs/project.md`.
6. Header, footer, dan call to action disimpan di `template-parts/global/`. Komponen kecil di `template-parts/components/`.
7. Kalau komponen dipanggil tanpa isi wajibnya (misalnya button tanpa link), komponen tidak menampilkan apa pun.

Contoh memanggil komponen button:

```php
<?php
get_template_part( 'template-parts/components/button', null, array(
	'link'    => get_field( 'hm_btn_hero' ),
	'variant' => 'primary',
) );
?>
```

Isi `template-parts/components/button.php`:

```php
<?php
$np_link = $args['link'] ?? null;
if ( empty( $np_link['url'] ) ) {
	return;
}
$np_variant = $args['variant'] ?? 'primary';
?>
<a class="ast-button btn-<?php echo esc_attr( $np_variant ); ?>"
	href="<?php echo esc_url( $np_link['url'] ); ?>"
	<?php echo ! empty( $np_link['target'] ) ? 'target="_blank" rel="noopener"' : ''; ?>>
	<?php echo esc_html( $np_link['title'] ); ?>
</a>
```

### Card dan daftar

1. Gambar card yang kosong diganti logo situs di latar `#F5F5F5` (variabel `--{prefix}-placeholder` di `variables.css`). Dibuat satu komponen dan dipakai di semua card. Tidak dipakai untuk logo perusahaan dan foto di belakang teks.
2. Judul card dan judul sorotan ikut menjadi link, bukan hanya gambarnya.
3. Ikon panah di akhir link menempel di kata terakhir (bungkus keduanya dengan `white-space: nowrap`), supaya tidak turun sendiri ke baris baru di layar kecil.
4. Deret yang isinya bisa bertambah disiapkan jadi slider Swiper.js. Panah hanya muncul kalau isinya tidak muat.
5. Pagination lebih dari 5 halaman dipersingkat, misalnya `1 2 3 … 10`, dan tetap satu baris di layar 320px.
6. Semua link dan button memakai `cursor: pointer`.

## HTML5 semantik

Pakai tag sesuai fungsinya agar struktur halaman jelas.


| Tag           | Dipakai untuk                                              |
| ------------- | ---------------------------------------------------------- |
| `<header>`    | Kepala situs, section, atau article                        |
| `<nav>`       | Menu navigasi. Beri `aria-label` kalau ada lebih dari satu |
| `<main>`      | Isi utama halaman, cukup satu per halaman                  |
| `<section>`   | Blok konten yang punya judul                               |
| `<article>`   | Item mandiri seperti card, post, produk, atau testimoni    |
| `<aside>`     | Konten pendukung seperti sidebar                           |
| `<footer>`    | Kaki situs, section, atau article                          |
| `<figure>`    | Gambar yang punya keterangan (`<figcaption>`)              |
| `<ul>` `<ol>` | List dan grid item                                         |
| `<div>`       | Pembungkus layout yang tidak punya makna                   |


1. Heading mengikuti hierarki `<h1>`, `<h2>`, `<h3>`, dan seterusnya (lihat bagian Hierarki heading).
2. `<button>` untuk aksi, `<a>` untuk pindah halaman.
3. Semua gambar punya alt yang diisi di Media Library. Kalau kosong, pakai judul item. `alt=""` hanya untuk gambar hiasan. Semua input form punya `<label>`. Form dibuat dengan Fluent Forms (lihat bagian Form).
4. `<header>` dan `<footer>` situs hanya boleh ada satu. Bawaan Astra diganti dengan `template-parts/global/header.php` dan `footer.php` lewat `inc/layout.php`, jadi tidak dobel.
5. `<main>` ditulis di file halaman, misalnya `front-page.php` dan `page-{slug}.php`.

### Hierarki heading

Heading selalu mengikuti hierarki `<h1>`, `<h2>`, `<h3>`, `<h4>`, dan seterusnya, di setiap halaman termasuk archive, single, 404, search, dan maintenance.

| Level | Dipakai untuk |
| --- | --- |
| `<h1>` | Judul utama halaman, satu kali per halaman. Biasanya judul hero atau judul post |
| `<h2>` | Judul tiap section |
| `<h3>` | Judul di dalam section, misalnya judul card, item FAQ, atau sub bagian |
| `<h4>` sampai `<h6>` | Sub bagian di bawahnya, kalau memang ada |

1. Urutan heading tidak boleh loncat, misalnya dari `<h2>` langsung ke `<h4>`.
2. Level heading ditentukan oleh struktur konten, bukan ukuran visual di design. Kalau ukurannya berbeda dari level heading, levelnya tetap dan ukurannya diubah lewat class ukuran (lihat bagian Sistem variabel nomor 6).
3. Teks kecil di atas judul (eyebrow, label, kategori) bukan heading. Pakai `<p>` atau `<span>`.
4. Komponen yang punya judul (card, accordion) menerima parameter level heading, agar levelnya sesuai tempat komponen itu dipakai.
5. Header, footer, dan menu tidak memakai heading, kecuali memang judul.

## Penulisan code

1. Pakai clean code. Nama jelas, tidak ada code dobel, tidak ada code yang tidak terpakai. Code yang tidak terpakai dicari dengan skill `imj-core-unused` (lihat bagian Scan code tidak terpakai).
2. Komentar di dalam code hanya 2 sampai 3 kata sebagai penanda bagian, pakai bahasa Indonesia, misalnya `// Slider testimoni`. Aturan lengkapnya ada di bagian Komentar di code.
3. Kalau perlu penjelasan lebih, taruh di paling bawah file dengan kalimat pendek.
4. Code ditulis rapi dan tidak bertumpuk. Beri satu baris kosong antar blok agar mudah dibaca.
5. Class dan id pakai format kebab-case (lihat bagian Penamaan class).
6. JavaScript pakai vanilla JS, kecuali memang butuh library.

### Komentar di code

Komentar hanya penanda bagian, 2 sampai 3 kata. Jangan menulis komentar bergaya AI (AI slop).

| Jangan | Contoh yang dilarang |
|---|---|
| Menjelaskan ulang apa yang sudah jelas dari code | `// Loop setiap item lalu tampilkan` |
| Kalimat panjang atau lebih dari satu baris | `// Fungsi ini bertanggung jawab untuk mengambil data dan ...` |
| Menceritakan proses atau perubahan | `// Diperbaiki sesuai permintaan`, `// Sekarang pakai flex`, `// Ditambahkan untuk fix bug` |
| Catatan untuk user atau untuk diri sendiri | `// Catatan: pastikan field sudah diisi`, `// TODO: rapikan nanti` |
| Hiasan | Emoji, garis pemisah `=====` atau `-----`, huruf kapital semua, banner ASCII |
| Docblock otomatis di setiap function | `@param` dan `@return` yang hanya mengulang nama variabel |
| Komentar penutup tag | `<!-- end hero -->`, `// end if` |

1. Satu komentar untuk satu blok. Jangan beri komentar di setiap baris.
2. Kalau nama function, variabel, atau class sudah menjelaskan isinya, tidak perlu komentar sama sekali.
3. Pengecualian: header file yang diwajibkan sistem, misalnya header `style.css` theme dan `Template Name`, serta alasan pengecualian aturan yang memang diminta ditulis di komentar.
4. Komentar bawaan dari code Figma MCP, file HTML sumber, atau boilerplate dihapus, tidak disalin.

Contoh:

```css
/* Hero */
.hero {
  padding: var(--np-section) 0;
}

.hero-title {
  color: var(--ast-global-color-5);
}

/*
Catatan:
Background hero diambil dari field hm_hero_video.
Kalau video kosong, pakai hm_hero_gambar.
*/
```

## Scan code tidak terpakai

CSS, JS, PHP, HTML, gambar dekorasi, dan variabel yang tidak dipakai lagi tidak boleh tertinggal di child theme. Pencariannya memakai skill `imj-core-unused`.

1. Scan dijalankan setiap satu halaman selesai (`PLAN.md` tahap 2.7) dan sekali lagi untuk seluruh theme di tahap Pengecekan (`PLAN.md` tahap 3.1).
2. Hasil scan dilaporkan dulu ke user dalam bentuk tabel. Yang dihapus hanya item yang disetujui.
3. Yang masih ragu (class dari JS, function di hook, class bawaan Astra atau plugin) diberi status "perlu dicek" dan tidak dihapus.
4. Setelah dihapus, cek ulang halaman yang terdampak. Tampilan tidak boleh berubah dan tidak boleh ada error PHP atau console.

## Penamaan class

Class dan id ditulis dengan format kebab-case, yaitu huruf kecil semua dan antar kata dipisah satu tanda hubung.


| Benar          | Salah           |
| -------------- | --------------- |
| `.hero-title`  | `.hero__title`  |
| `.btn-primary` | `.btn--primary` |
| `.card-large`  | `.card_large`   |
| `#main-menu`   | `#mainMenu`     |


1. Variasi komponen pakai class tambahan, misalnya `.btn` dengan `.btn-outline`.
2. Kondisi elemen pakai awalan `is`, misalnya `.is-open` dan `.is-active`.
3. Kalau nama class berisiko sama dengan class Astra atau plugin, tambahkan prefix project, misalnya `.np-header`.
4. Elemen yang dipakai JavaScript ditandai dengan atribut `data-*`, bukan dengan class.
5. Class bawaan WordPress, Astra, dan plugin dibiarkan apa adanya.

## Sistem variabel

Style global (warna, font, ukuran font, dan button) diatur di Customizer Astra, bukan ditulis di file. CSS child theme mengambil nilainya dari variabel dan style bawaan Astra.


| Style                | Diatur di                                                                       | Dipakai di CSS                                                                                           |
| -------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Warna                | Customizer, Global, Colors (Global Palette)                                     | `var(--ast-global-color-0)` sampai `var(--ast-global-color-8)`                                           |
| Font dan ukuran font | Customizer, Global, Typography (body dan H1 sampai H6, desktop, tablet, mobile) | Tidak ditulis ulang. Elemen mewarisi font dari Astra, pakai tag heading yang sesuai atau `font: inherit` |
| Button | Customizer, Global, Buttons (warna, font, padding, radius, hover) | Komponen button memakai class button Astra (`ast-button`) agar style dari Customizer terbawa. `components.css` hanya berisi varian dan layout, warnanya tetap dari `var(--ast-global-color-*)` |
| Lebar container | Customizer, Global, Container, diisi 1440px | Lebar isi halaman tetap diatur class `.inner` (lihat bagian Layout) |


1. Jangan menulis kode warna, nama font, ukuran font heading dan body, atau style button di `variables.css` maupun file CSS lain. Semua diambil dari Customizer.
2. Warna dipakai langsung dengan `var(--ast-global-color-N)`. Jangan dibuat alias seperti `--np-primary`.
3. Pembagian warna di Global Palette mengikuti design, lalu dicatat di `docs/project.md`. Contoh: `0` brand, `1` brand kedua, `2` heading, `3` teks, `4` sampai `8` latar dan warna tambahan.
4. Global Palette Astra berisi 9 warna. Kalau design punya lebih dari 9 warna, tanyakan ke user warna mana yang digabung atau ditambahkan.
5. Ukuran font body dan H1 sampai H6 di tablet dan mobile diisi di Customizer per perangkat, mengikuti tabel di bagian Style CSS. Jangan ditulis lewat media query di CSS.
6. Pengecualian: teks yang ukurannya tidak ada di Typography Astra (misalnya label kecil atau angka besar), dan heading yang ukurannya berbeda dari levelnya, boleh pakai variabel ukuran sendiri di `variables.css` lewat class ukuran, misalnya `.text-h3`. Hanya untuk kasus ini, ukuran tablet dan mobile ditulis di `variables.css` lewat media query.
7. `variables.css` hanya untuk nilai yang tidak ada di Customizer: latar pengganti gambar card, spacing, radius, shadow, lebar inner dan gutter, serta durasi dan easing animasi.
8. Kalau variabelnya sudah ada, jangan tulis nilainya langsung. Inline style juga tidak dipakai.
9. Setting Customizer tersimpan di database (option `astra-settings`), bukan di file.

## Ukuran

Bagian Ukuran, Layout, dan Style CSS berlaku untuk design yang belum disetujui klien. Kalau design sudah disetujui, angkanya mengikuti design (lihat `SKILL.md` bagian Design yang sudah disetujui klien).

1. Ukuran desktop mengikuti Figma atau HTML, kecuali yang diatur di bagian ini dan bagian Layout. Kalau design berbeda dari standar, pakai standar dan catat perbedaannya di laporan.
2. Padding, margin, gap, dan radius pakai kelipatan 8 di semua ukuran layar, misalnya 8, 16, 24, 32, 40, 48. Nilai design yang tidak pas dibulatkan ke kelipatan 8 terdekat.
3. Kelipatan 4 (4, 12, 20) hanya dipakai kalau kelipatan 8 tidak cocok, misalnya jarak icon dengan teks, isi badge, atau radius elemen kecil.
4. Di tablet dan mobile, lebar dan tinggi elemen juga pakai kelipatan 8.
5. Border jadi pengecualian, boleh 1px atau 2px.
6. Ukuran font heading (H1 sampai H6) selalu angka genap di semua ukuran layar. Angka ganjil atau desimal dari design dibulatkan ke angka genap terdekat, misalnya 45px jadi 46px. Tablet dan mobile mengikuti tabel di bagian Style CSS.

### Jarak section

| | Desktop, 922px ke atas | Tablet, 921px ke bawah | Mobile, 544px ke bawah |
|---|---|---|---|
| Padding atas dan bawah section | 120px atau 160px | 72px | 72px |

1. Di desktop, pilih 120px atau 160px yang paling dekat dengan design. Kalau design tidak jelas, pakai 120px.
2. Nilainya disimpan sebagai variabel di `variables.css` (`--{prefix}-section` 120px dan `--{prefix}-section-lg` 160px), lalu diubah jadi 72px lewat media query `max-width: 921px`. Jangan menulis angkanya langsung di section.
3. Header, hero, dan footer boleh mengikuti design, tetap kelipatan 8.

### Radius bertingkat

1. Radius elemen di dalam (inner) harus lebih kecil dari radius pembungkusnya (outer), misalnya gambar di dalam card.
2. Rumusnya: radius inner = radius outer dikurangi padding. Contoh: card radius 24px dengan padding 16px, jadi radius gambarnya 8px.
3. Kalau hasilnya 0 atau kurang, pakai 4px atau 8px, selama tetap lebih kecil dari outer.
4. Bentuk pill dan lingkaran (button pill, badge, avatar) jadi pengecualian.

## Layout

Ada dua lapis pembungkus:


| Lapis     | Contoh elemen                                                                                                                                                                                                                         | Lebar                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Container | `<main>`, `<section>`, header, footer, hero, CTA, dan elemen yang di design menyentuh tepi canvas | Selalu penuh selebar layar (full). Tidak pernah dibatasi 1440px                                     |
| Inner     | Class `.inner` di dalam setiap section                                                                                                                                                                                                | Selebar canvas (1440px), di tengah layar. Margin di dalam canvas jadi padding inner |



|                              | Desktop, 1200px ke atas                   | Di bawah 1200px     | Tablet, 921px ke bawah | Mobile, 544px ke bawah |
| ---------------------------- | ----------------------------------------- | ------------------- | ---------------------- | ---------------------- |
| Container                    | Penuh selebar layar                       | Penuh selebar layar | Penuh selebar layar    | Penuh selebar layar    |
| Inner                        | Maksimal 1440px, di tengah                | Mengikuti layar     | Mengikuti layar        | Mengikuti layar        |
| Padding kanan dan kiri inner | Margin dari design (misalnya 64px)        | 24px                | 24px                   | 16px                   |


1. Container (latar section: warna, gradient, foto, hero, footer) selalu penuh selebar layar. Jangan beri `max-width` 1440px atau lebar frame design.
2. Ukuran canvas (1440px) hanya berlaku untuk inner. Isi section dibungkus `<div class="inner">`, posisinya di tengah layar.
3. Lebar inner = lebar canvas standar, 1440px. Margin konten di dalam canvas menjadi padding kanan dan kiri inner. Contoh: canvas 1440px dengan margin 64px, jadi inner 1440px dengan padding 64px, dan lebar isinya 1312px.
4. Di layar 1200px sampai 1439px, padding tetap dan lebar isi ikut menyempit, jadi section dibuat dengan lebar fleksibel. Di bawah 1200px, padding inner jadi 24px (16px di mobile) agar isi tidak menempel ke tepi layar.
5. Layar antara 922px dan 1199px, misalnya laptop kecil dan tablet landscape, tetap memakai ukuran font desktop. Yang berubah padding kanan kiri dan menu header, yang menjadi tombol toggle.
6. Lebar inner dan padding disimpan sebagai variabel CSS di `variables.css`, lalu dipakai lewat class `.inner`. Jangan menulis nilai lebar langsung di file halaman atau section.


| Variabel            | Isi                                                 | Contoh                                                       |
| ------------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| `--{prefix}-inner`  | Lebar inner, sama dengan lebar canvas standar       | 1440px                                                       |
| `--{prefix}-gutter` | Padding kanan dan kiri inner, dari margin di design | 64px di 1200px ke atas, 24px di bawah 1200px, 16px di mobile |


7. Canvas 1440px di design bukan batas lebar elemen. Cek posisi tiap elemen di design:


| Posisi di design                                         | Contoh                                                                                   | Di website                                        |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Di dalam margin canvas (misalnya x 64 sampai 1376)       | Teks, heading, card, tombol, form                                                        | Di dalam `.inner`                                 |
| Menyentuh kedua tepi canvas (x 0, lebar 1440 atau lebih) | Latar section, foto latar, peta, pola dekorasi, gambar ilustrasi lebar, gradient pemisah | Penuh selebar layar (`width: 100%`), bukan 1440px |
| Menyentuh satu tepi canvas                               | Slider yang terpotong di kanan                                                           | Melebar sampai tepi layar di sisi itu             |


8. Elemen penuh selebar layar menyesuaikan ukurannya dengan layar. Gambar memakai `width: 100%` dengan `object-fit: cover` dan titik fokus (`object-position`) sesuai design. Tinggi boleh ikut membesar mengikuti rasio design, dengan batas atas kalau hasilnya terlalu tinggi di layar lebar.
9. Elemen di dalam area penuh yang harus sejajar dengan konten (misalnya popup di atas peta) diposisikan sejajar `.inner`, bukan dari tepi layar.
10. Kalau canvas di design bukan 1440px dan design belum disetujui klien, tanyakan ke user sebelum lanjut. Kalau margin di design berbeda, cukup ubah variabelnya. Template tidak perlu diubah.
11. Pembungkus konten Astra (`.ast-container`) juga termasuk container, jadi tidak boleh membatasi halaman. Di `inc/layout.php`, layout konten Astra diset Full Width / Stretched lewat filter `astra_get_content_layout` (nilai `page-builder`) dan tanpa sidebar lewat `astra_page_layout` (nilai `no-sidebar`). `<main>` diberi lebar penuh (`width: 100%`), karena `.ast-container` di desktop memakai flex dan akan menyempitkan `<main>` seukuran isinya.

## Style CSS

1. Style global seperti warna, font, ukuran, dan button mengikuti Figma atau HTML, dan diatur di Customizer Astra (lihat bagian Sistem variabel).
2. Ukuran font desktop mengikuti design, dengan heading selalu angka genap. Tablet dan mobile pakai tabel di bawah, diisi di Customizer Typography per perangkat.
3. Breakpoint tablet `max-width: 921px` dan mobile `max-width: 544px`, sama seperti Astra. Tambahan `max-width: 1199px` dipakai untuk padding kanan kiri dan menu header (menu jadi tombol toggle). Kalau breakpoint design yang sudah disetujui berbeda, samakan Astra lewat filter `astra_tablet_breakpoint` dan `astra_mobile_breakpoint` di `inc/layout.php`, lalu pakai angka yang sama di media query child theme. Tanpa ini, ukuran font dari Customizer berganti di lebar yang berbeda dengan CSS child theme. Setelah diubah, cek hasilnya di browser.
4. Tidak boleh ada scroll horizontal di ukuran layar mana pun.
5. Selalu cek di monitor besar (1920 dan 2560) dan layar kecil (1366 ke bawah sampai 320) bahwa tidak ada gambar yang terpotong. Hindari tinggi tetap + `object-fit: cover` untuk gambar yang isinya penting (gedung, orang, peta). Pakai tinggi yang ikut rasio gambar. `cover` hanya untuk foto latar yang boleh terpotong di tepinya.
6. Elemen yang posisinya dalam persen terhadap gambar (titik peta, rute, hotspot) dibungkus satu kotak setinggi gambar itu saja. Elemen lain (popup, info) jangan ikut di dalam kotak tersebut, agar posisinya tidak bergeser saat layout berubah di tablet dan mobile.
7. Line height "Auto" di Figma diisi `normal` (di Customizer Typography atau di CSS), bukan angka seperti 1.2 atau 1.25. Nilai `normal` mengikuti metrik font, sama seperti Figma (Manrope sekitar 1.37, Poppins 1.5).
8. Hover dan animasi mengikuti state di Design System (misalnya Text link Default dan Active, Filter chip Default dan Selected). Kalau state hover tidak ada di design, pakai pola yang sama untuk komponen sejenis: warna berganti, panah bergeser, gambar sedikit membesar di dalam card. Durasi dan easing disimpan sebagai variabel.
9. Animasi muncul saat di-scroll (reveal) cukup halus: fade dan geser sedikit ke atas, sekali saja. Semua animasi dimatikan saat `prefers-reduced-motion: reduce`. Aturan lengkapnya di bagian Animasi.


| Elemen       | Tablet | Mobile |
| ------------ | ------ | ------ |
| H1           | 40px   | 32px   |
| H2           | 32px   | 24px   |
| H3           | 24px   | 20px   |
| H4           | 20px   | 18px   |
| H5           | 16px   | 16px   |
| H6           | 14px   | 14px   |
| Body         | 14px   | 14px   |
| Label button | 14px   | 14px   |


## Animasi

1. Elemen yang akan dianimasikan disembunyikan sebelum terlihat di layar, bukan saat animasinya mulai. Kalau tidak, section terlihat, hilang, lalu muncul lagi.
2. Penyembunyian hanya aktif kalau JavaScript jalan, misalnya lewat class di `<html>` yang dipasang script kecil di `<head>` (didaftarkan di CSP). Kalau script animasi gagal dimuat, isi tetap tampil setelah beberapa detik.
3. Perfmatters bisa menunda JavaScript. Cek animasi dan slider dengan fitur itu aktif, dan kecualikan script animasi kalau isi halaman terlambat muncul.
4. Elemen yang langsung terlihat saat halaman dibuka, terutama judul dan gambar hero, tidak menunggu lama untuk tampil.
5. Animasi tanpa henti dijeda saat di luar layar (`IntersectionObserver`).
6. Semua yang mengikuti scroll memakai satu listener bersama, bukan satu listener per elemen.
7. Slider menghitung ulang posisi hanya saat lebar layar berubah. Tinggi layar di mobile berubah terus saat address bar muncul dan hilang.

## Gambar dan video

1. Semua gambar pakai lazyload, kecuali gambar yang langsung terlihat saat halaman dibuka seperti hero.
2. Gambar dirender pakai `wp_get_attachment_image()` agar lazyload dan ukuran responsifnya otomatis.
3. Gambar di atas 200KB di-compress dengan lebar maksimal 1920px pakai ShortPixel Image Optimizer. ShortPixel baru bisa bekerja setelah user mengisi API key-nya. Formatnya bebas (JPG, PNG, WebP, atau SVG), tidak harus WebP.
4. Video tidak diupload ke Media Library. User mengupload video ke YouTube, Vimeo, atau platform lain, lalu agent hanya memasang link embed-nya dari field ACF.
5. Embed video (`<iframe>`) yang tidak langsung terlihat saat halaman dibuka pakai `loading="lazy"`. Video latar dari embed memakai parameter autoplay, mute, loop, dan tanpa kontrol sesuai platformnya.
6. Kalau link video belum ada, tanyakan ke user. Jangan memakai file video lokal sebagai pengganti.

## Form

Semua form memakai Fluent Forms (fluentforms.com), versi gratis dari WordPress.org. Contact Form 7 tidak dipakai lagi.

1. Jangan menulis form manual dengan HTML, dan jangan memakai plugin form lain tanpa izin user.
2. Form dibuat di menu Fluent Forms, lalu dipilih lewat field ACF Select berisi daftar form Fluent Forms (ID form sebagai value, judul form sebagai label, diisi lewat filter `acf/load_field`). Form dirender dengan `do_shortcode( '[fluentform id="{id}"]' )`. Shortcode tidak ditulis langsung di template.
3. Tampilan form disesuaikan dengan design lewat CSS di `components.css`, memakai class bawaan Fluent Forms (`.fluentform`, `.ff-el-group`, `.ff-el-form-control`, `.ff-btn-submit`, dan lainnya). Style bawaan Fluent Forms boleh dimatikan di Global Settings kalau bertabrakan dengan design.
4. Setiap input punya label. Pesan validasi dan pesan terkirim memakai Bahasa Indonesia.
5. Setiap submission tersimpan di Fluent Forms, Entries, dan dikirim ke email lewat Email Notifications. Pastikan penyimpanan entries tidak dimatikan di pengaturan form.
6. Penerima email, subjek, dan isi email diatur di Settings & Integrations, Email Notifications pada tiap form. Alamat penerima ditanyakan ke user. Email dikirim lewat WP Mail SMTP.
7. Anti spam memakai WP Armour (honeypot). Honeypot bawaan Fluent Forms tidak perlu diaktifkan bersamaan.
8. Data submission bisa di-export per form dari halaman Entries (CSV, Excel, ODS, atau JSON). File dari field upload tersimpan di `wp-content/uploads/fluentform/`.

## SEO dan robots.txt

1. SEO diatur lewat The SEO Framework.
2. `robots.txt` memakai versi virtual dari WordPress dan The SEO Framework. Jangan membuat file `robots.txt` fisik di root WordPress, karena file itu akan menimpa pengaturan plugin.
3. Selama development di lokal, aktifkan "Discourage search engines" (`wp option update blog_public 0`). Dalam kondisi ini `/robots.txt` memang memblokir seluruh website, jadi isinya baru dicek di server production.
4. Di server production, matikan lagi (`wp option update blog_public 1`, izin dulu), lalu cek `/robots.txt`:
   1. Tidak ada `Disallow: /` yang memblokir seluruh website.
   2. `/wp-admin/` diblokir, kecuali `/wp-admin/admin-ajax.php`.
   3. Ada baris `Sitemap:` yang mengarah ke sitemap The SEO Framework.
5. Halaman yang tidak perlu diindeks (misalnya halaman terima kasih form) diberi noindex lewat The SEO Framework, bukan lewat `robots.txt`.

## Fitur dan library

1. Semua slider pakai Swiper.js, termasuk yang sederhana. Jangan membuat slider sendiri.
2. Library lain boleh dipakai asal masih rutin di-update, aman, dan banyak penggunanya.
3. Minta izin dulu sebelum menambah library.
4. Library cukup dimuat di halaman yang membutuhkannya.

### Cek keamanan sebelum install

Berlaku untuk setiap library atau plugin baru, termasuk yang diminta langsung oleh user.

1. Sebelum install, cek dulu versi terbaru, tanggal update terakhir, dan catatan kerentanannya.
2. Sumber pengecekan: halaman resmi dan repository library itu, GitHub Security Advisories, `npm audit` untuk paket npm, dan WPScan atau Patchstack untuk plugin WordPress.
3. Kalau ada indikasi kerentanan, jangan langsung install. Beri tahu user dulu: apa kerentanannya, versi mana yang terdampak, dan apakah sudah ada perbaikannya.
4. Sertakan saran, misalnya pakai versi yang sudah diperbaiki atau pakai library lain yang setara.
5. Keputusan install tetap di user. Kalau user tetap ingin lanjut, catat di `docs/project.md`.
6. Kalau pengecekan tidak bisa dilakukan, misalnya tidak ada akses internet, sampaikan ke user bahwa library itu belum dicek.

## Keamanan

1. Form memakai Fluent Forms dan WP Armour. Kalau ada pemrosesan input custom (hook Fluent Forms, AJAX, atau REST), wajib pakai nonce dan semua input di-sanitize.
2. Query database custom wajib pakai `$wpdb->prepare()`.
3. Header Content Security Policy dipasang lewat child theme dan dites dulu dalam mode Report-Only.
4. CSP tidak boleh membuat fitur, admin, atau plugin berhenti jalan.