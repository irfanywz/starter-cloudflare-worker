---
description: Kerjakan bug, fitur, refactor, atau pertanyaan — rencana, implementasi, verifikasi, simpan
---

Tugas: $ARGUMENTS

## 1. Klasifikasi
Tentukan: bug, fitur kecil, fitur besar atau berisiko, refactor, atau pertanyaan. Jika tidak jelas, tanyakan satu pertanyaan saja.

## 2. Konteks (seperlunya)
Baca bagian Keputusan dan Pelajaran di `.claude/NOTES.md` yang berkaitan. Cari file lewat Peta di `CLAUDE.md`, pakai Grep jika tidak cukup, lalu buka hanya yang relevan. Jangan scan struktur folder dari awal.

## 3. Rencana
- **Bug**: cari penyebab dan buktinya (file dan baris). Bedakan yang terbukti dari dugaan. Jangan ubah kode sebelum disetujui.
- **Fitur besar atau berisiko** (lihat "Wajib rencana tertulis" di `CLAUDE.md`): tulis rencana berisi tujuan, dampak, tahap yang masing-masing bisa diuji, verifikasi, dan risiko. Lalu **berhenti dan tunggu persetujuan**.
- **Fitur kecil atau refactor**: rencana tiga sampai lima baris, lalu kerjakan.
- **Pertanyaan**: jawab dari kode dan memori. Jangan ubah apa pun.

Jika pekerjaan lebih dari satu sesi, simpan tahapnya (maksimal 6, dengan `[ ]` dan `[x]`) di bagian "Titik lanjut" `STATE.md`.

## 4. Implementasi
- Kerjakan per tahap. Setelah tiap tahap, jalankan pemeriksaan yang ada (typecheck, lint, test, build). Lanjut hanya jika lulus. Jika ada yang gagal, perbaiki atau laporkan sebelum lanjut.
- Bug: tambahkan tes regresi yang gagal sebelum perbaikan dan lulus sesudahnya, jika proyek punya test runner.
- Ikuti "Aturan kode" di `CLAUDE.md`. Jangan menjalankan deploy, migrasi ke data nyata, atau penghapusan data.

## 5. Verifikasi
- Laporkan satu baris per pemeriksaan: LULUS, GAGAL, atau TIDAK ADA (script tidak ditemukan). Untuk kegagalan: file, baris pertama yang bermasalah, dan pesan error.
- Untuk UI dan perilaku di perangkat yang tidak bisa dijalankan Claude, tulis **checklist uji manual** dengan langkah konkret untuk user.

## 6. Simpan
- `STATE.md`: perbarui titik lanjut dan uji manual tertunda.
- `NOTES.md`: tambahkan hanya jika tidak bisa diturunkan dari kode atau git, misalnya keputusan dengan alasannya, atau kesalahan nyata yang layak dicegah. Jika bukan itu, jangan tulis.

## 7. Laporan
Beberapa baris: apa yang berubah, hasil verifikasi, uji manual tersisa, dan langkah berikutnya. Jangan commit di sini. Gunakan `/selesai`.
