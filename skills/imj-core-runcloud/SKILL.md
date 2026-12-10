---
name: imj-core-runcloud
description: Panduan RunCloud API v3 untuk menyiapkan web app, database, dan akses SSH sebelum deploy project WordPress atau Laravel. Pakai saat user memanggil /imj-core-runcloud, atau saat PLAN.md dari imj-core-wp atau imj-core-laravel sampai di tahap deploy dan servernya dikelola RunCloud.
---

# imj-core-runcloud

Panduan agent untuk mengelola server lewat RunCloud API v3. Dipakai saat server project dikelola RunCloud, misalnya untuk membuat web app, database, dan akses SSH sebelum deploy.

Dokumentasi resmi: https://runcloud.io/docs/api/v3/

## Membaca dokumentasi

1. Jangan menebak endpoint atau field. Cek dulu halaman dokumentasinya sebelum memanggil API.
2. Setiap endpoint punya halaman sendiri dengan format `https://runcloud.io/docs/api/v3/api-{id}`. Daftar id yang sering dipakai ada di tabel Endpoint di bawah.
3. Halaman dokumentasi bisa diambil sebagai markdown berisi spesifikasi OpenAPI lengkap (field, field wajib, dan contoh response):
   ```bash
   curl -s -H "Accept: text/markdown" https://runcloud.io/docs/api/v3/api-8617092
   ```
4. Kalau endpoint yang dibutuhkan tidak ada di tabel, cari di daftar menu halaman https://runcloud.io/docs/api/v3/.

## Akses API

| Hal | Isi |
|---|---|
| Base URL | `https://manage.runcloud.io/api/v3` |
| Autentikasi | Header `Authorization: Bearer {token}` |
| Header lain | `Content-Type: application/json` dan `Accept: application/json` |
| Tempat membuat token | Dashboard RunCloud, Workspace > Settings > API Management |
| Tes koneksi | `GET /ping`, hasilnya `{"message": "pong"}` |

1. Token API diberikan user. Agent membacanya dari environment variable `RUNCLOUD_API_TOKEN` di terminal, bukan dari file.
2. Token tidak boleh ditulis di repo, `docs/project.md`, file project, perintah yang disimpan, atau laporan. Kalau `RUNCLOUD_API_TOKEN` kosong, berhenti dan minta user mengaturnya.
3. Selalu tes `GET /ping` dulu sebelum memanggil endpoint lain.

Contoh pemanggilan:

```bash
curl -s https://manage.runcloud.io/api/v3/ping \
  -H "Authorization: Bearer $RUNCLOUD_API_TOKEN" \
  -H "Accept: application/json"
```

## Batas dan error

1. Batas request berbeda per endpoint. Sisa kuota terlihat di header `X-RateLimit-Limit` dan `X-RateLimit-Remaining`.
2. Kalau dapat `429 Too Many Requests`, tunggu sebentar lalu ulangi. Jangan mengirim request berulang tanpa jeda.
3. Endpoint yang mengembalikan daftar memakai pagination: query `perPage` (maksimal 40) dan `page`. Cek `meta.pagination.total_pages` agar tidak ada data yang terlewat.

| Kode | Arti | Yang dilakukan agent |
|---|---|---|
| 401 | Token salah atau tidak berlaku | Berhenti, minta user mengecek token |
| 403 | Token tidak punya akses | Berhenti, laporkan ke user |
| 404 | Server, web app, atau data tidak ditemukan | Cek ulang id dari endpoint daftar |
| 422 | Data yang dikirim kurang atau salah | Baca pesan error, perbaiki field, lalu laporkan kalau tetap gagal |
| 429 | Melewati batas request | Tunggu, lalu ulangi |
| 50x | Error di sisi RunCloud | Berhenti, laporkan ke user |

## Endpoint

Semua path di bawah diawali base URL. `{serverId}`, `{webappId}`, dan id lain diambil dari response endpoint daftar, bukan ditebak.

| Kebutuhan | Method dan path | Docs |
|---|---|---|
| Daftar server | `GET /servers` | `api-8617075` |
| Detail server | `GET /servers/{serverId}` | `api-8617076` |
| Versi PHP yang tersedia | `GET /servers/{serverId}/php/version` | `api-8617080` |
| Daftar system user | `GET /servers/{serverId}/users` | `api-8617144` |
| Buat system user | `POST /servers/{serverId}/users` | `api-8617143` |
| Daftar SSH key | `GET /servers/{serverId}/ssh/credentials` | `api-8617149` |
| Tambah SSH key | `POST /servers/{serverId}/ssh/credentials` | `api-8617151` |
| Daftar web app | `GET /servers/{serverId}/webapps` | `api-8617093` |
| Detail web app | `GET /servers/{serverId}/webapps/{webappId}` | `api-8617094` |
| Buat web app custom | `POST /servers/{serverId}/webapps/custom` | `api-8617092` |
| Buat web app WordPress baru | `POST /servers/{serverId}/webapps/wordpress` | `api-8617109` |
| Tambah domain | `POST /servers/{serverId}/webapps/{webappId}/domains` | `api-8617111` |
| Pasang SSL | `POST /servers/{serverId}/webapps/{webappId}/ssl` | `api-8813615` |
| Daftar database | `GET /servers/{serverId}/databases` | `api-8617136` |
| Buat database | `POST /servers/{serverId}/databases` | `api-8617132` |
| Buat user database | `POST /servers/{serverId}/databaseusers` | `api-8617133` |
| Hubungkan user ke database | `POST /servers/{serverId}/databases/{databaseId}/grant` | `api-8617140` |
| Hubungkan database ke web app | `PATCH /servers/{serverId}/webapps/{webappId}/settings/database` | `api-8617099` |
| Perbaiki kepemilikan file | `POST /servers/{serverId}/webapps/{webappId}/fixowner` | `api-8617105` |

## Alur untuk deploy

Urutan ini menyiapkan server sebelum file project di-upload. Setiap langkah yang membuat atau mengubah sesuatu di server butuh izin user, dan izin bisa diminta sekali untuk seluruh alur.

1. **Cari server.** Panggil `GET /servers`, lalu cocokkan `ipAddress` dengan IP server dari user. Pastikan `connected` dan `online` bernilai `true`. Kalau server tidak ditemukan atau offline, berhenti dan laporkan.
2. **Pilih system user.** Panggil `GET /servers/{serverId}/users`. Tanyakan ke user system user mana yang dipakai. Buat system user baru hanya kalau user memintanya.
3. **Cek web app.** Panggil `GET /servers/{serverId}/webapps` dan pastikan belum ada web app dengan nama atau domain yang sama. Kalau sudah ada, berhenti dan tanyakan ke user.
4. **Buat web app.** Untuk project yang dibuat di lokal, pakai web app custom (`POST .../webapps/custom`), bukan installer WordPress, karena file dan database dibawa dari lokal.
   - Field wajib: `name` dan `domainName`.
   - Isi juga `user` (id system user dari langkah 2) dan `phpVersion` (pilih dari `GET .../php/version`, format seperti `php83rc`). Pilih versi yang sesuai syarat stack, misalnya PHP 8.4 untuk Laravel.
   - Untuk Laravel, folder publik web app harus `public/`. Cek nama field-nya di docs `api-8617092` sebelum mengisi.
   - Simpan `id` dan `rootPath` dari response. Folder tujuan project otomatis dibuat RunCloud di `rootPath`, biasanya `/home/{system user}/webapps/{nama web app}`.
5. **Buat database.** Langkah ini hanya untuk project yang memakai MySQL, misalnya WordPress. Project Laravel dengan SQLite melewatinya. Nama database dan user database memakai format `nameProject` (camelCase diawali huruf kecil).
   1. Cek dulu di `GET .../databases` bahwa nama itu belum dipakai.
   2. `POST .../databases` dengan `name`. Simpan `id` dari response.
   3. `POST .../databaseusers` dengan `username` dan `password`. Simpan `id` dari response.
   4. `POST .../databases/{databaseId}/grant` dengan `id` user database.
   5. Password database tidak ditulis di file mana pun, termasuk `docs/project.md`.
6. **Siapkan akses SSH.** Kalau agent belum bisa SSH ke server, tambahkan public key user lewat `POST .../ssh/credentials` dengan `label`, `username` (system user dari langkah 2), dan `publicKey`. Pakai `temporary: true` agar akses terhapus otomatis setelah 7 jam, kecuali user meminta permanen. Jangan pernah mengirim atau meminta private key.
7. **Upload dan setup.** Lanjutkan upload file, import database, dan ganti URL lewat SSH sesuai `PLAN.md` Step 5 di skill stack yang dipakai (`imj-core-wp` atau `imj-core-laravel`). Folder tujuannya adalah `rootPath` dari langkah 4.
8. **Perbaiki kepemilikan file.** Setelah upload, panggil `POST .../webapps/{webappId}/fixowner` agar file dimiliki system user web app.
9. **Pasang SSL.** Pastikan dulu DNS domain sudah mengarah ke IP server. Lalu panggil `POST .../webapps/{webappId}/ssl` dengan `provider: "letsencrypt"`, `authorizationMethod: "http-01"`, `environment: "live"`, `enableHttp`, dan `enableHsts`. Cek arti `enableHttp` dan `enableHsts` di docs `api-8813615` sebelum mengisinya. Kalau SSL gagal karena DNS belum mengarah, laporkan ke user.
10. **Laporkan** ke user: nama web app, `rootPath`, domain, nama database, nama user database, dan status SSL. Jangan sertakan password atau token.

## Larangan

1. Jangan menghapus server, web app, database, user database, system user, atau SSH key tanpa izin eksplisit dari user. Endpoint `DELETE` selalu butuh izin per tindakan.
2. Jangan mengubah web app atau database yang bukan milik project ini.
3. Jangan mengganti versi PHP, setting server, atau firewall tanpa izin.
4. Jangan menampilkan token, password, atau private key di laporan maupun log.
