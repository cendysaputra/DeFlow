# Keamanan

## Versi yang didukung

Hanya versi terbaru di branch `main`. `npx github:cendysaputra/deflow` selalu memasang versi itu.

## Melaporkan celah keamanan

Jangan buka issue publik untuk celah keamanan. Laporkan lewat tab **Security > Report a vulnerability** di repo ini. Kalau tombol itu tidak muncul, buka issue tanpa detail teknis dan minta kontak pribadi.

Sertakan:

- versi Node.js dan sistem operasi,
- perintah yang dijalankan,
- apa yang terjadi dan apa yang seharusnya terjadi.

## Yang termasuk

- Installer (`bin/deflow.js`) yang menulis, menimpa, atau menghapus file di luar folder skill yang dituju.
- Isi skill yang menyuruh agent melakukan hal berbahaya tanpa persetujuan pengguna, misalnya menyimpan secret di repo atau menghapus data di server.
