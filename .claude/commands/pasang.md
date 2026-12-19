---
description: Sekali per proyek — kenali stack aplikasi dan isi semua penanda ISI dari kode
---

Jangan mengubah kode aplikasi. Jika tidak ada lagi penanda `<!-- ISI` di `CLAUDE.md`, `STATE.md`, dan `NOTES.md`, katakan proyek sudah terpasang dan berhenti, kecuali argumen berisi `ulang`. Jika `CLAUDE.md` sudah punya isi lain dari proyek (misalnya hasil gabungan), pertahankan.

## 1. Kenali proyek
Baca secara terarah: README, manifest, konfigurasi lint dan CI, `.env.example` (hanya nama variabel), folder migrasi, Dockerfile atau compose, dan struktur folder dua tingkat. Penanda stack: `package.json` (cek `workspaces`), `pnpm-workspace.yaml`, `pubspec.yaml`, `pyproject.toml`, `requirements.txt`, `go.mod`, `Cargo.toml`, `build.gradle`, `pom.xml`, `*.csproj`, `Gemfile`, `composer.json`, `Package.swift`, `Podfile`.
Tentukan: platform (web, mobile, backend, desktop, atau campuran), ada git atau tidak, dan apakah ada beberapa bagian dengan stack berbeda (monorepo).

## 2. Isi `CLAUDE.md`
- Nama, paragraf singkat, stack, dan bahasa UI (ambil dari teks UI yang ada).
- Perintah dev: hanya dari script yang benar-benar ada.
- Aturan kode: dari konfigurasi lint dan README. Tandai dugaan dengan `(belum diverifikasi)`.
- Peta: 5 sampai 10 baris "topik → path" untuk titik masuk, routing, auth, database, UI utama, dan semacamnya. Pastikan setiap path benar-benar ada.
- Hapus bagian "Pasang" di akhir file.

## 3. Isi memori
- `STATE.md`: status awal (tandai belum diverifikasi jika belum dijalankan), tanggal hari ini.
- `NOTES.md`: bagian "Integrasi dan env" dari `.env.example` dan konfigurasi (nama saja, tanpa nilai). Biarkan Keputusan dan Pelajaran kosong kecuali ada sumbernya di repo.

## 4. Monorepo atau multi-stack
Untuk tiap bagian dengan stack berbeda (misalnya `backend/`, `mobile/`), buat `CLAUDE.md` pendek di foldernya (maksimal 15 baris): perintah dan aturan khusus bagian itu. File itu dimuat hanya saat bekerja di folder tersebut, jadi aturan satu stack tidak mengganggu yang lain.

## 5. Izin
Tambahkan ke `.claude/settings.json` (gabungkan, jangan timpa isi yang ada): allow untuk perintah test, lint, typecheck, dan build yang terdeteksi, dalam bentuk spesifik seperti `Bash(npm test:*)`. Jangan pernah menambahkan allow untuk deploy, publish, push, migrasi, atau penghapusan data.

## 6. Tanya
Tanyakan maksimal tiga hal yang tidak bisa dipastikan dari kode (tujuan bisnis, aturan tak tertulis, bahasa UI). Tunggu jawaban sebelum mengisi bagian itu.

## 7. Laporan
Ringkas: stack dan platform yang terdeteksi, file yang diisi, yang ditandai belum diverifikasi, dan pertanyaan terbuka.

Catatan dari user (jika ada): $ARGUMENTS
