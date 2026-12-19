---
description: Tutup sesi — tulis titik lanjut, periksa rahasia, commit dengan satu konfirmasi
---

1. **Tulis titik lanjut.** Timpa `.claude/STATE.md` (maksimal 20 baris): tanggal, status, titik lanjut yang persis, berikutnya, terblokir, dan uji manual tertunda. Jangan menumpuk riwayat, itu tugas `git log`.
2. **Rapikan `NOTES.md`** hanya jika sesi ini menghasilkan keputusan atau pelajaran baru. Hapus entri yang sudah usang. Maksimal 3 baris per entri.
3. **Periksa rahasia.** Cari pola API key, token, password, atau secret di `STATE.md`, `NOTES.md`, dan perubahan git. Jika ada, hapus dari memori dan beri tahu user. Jangan pernah menampilkan nilainya.
4. **Commit** (jika repo git dan ada perubahan):
   - Jalankan `git status --short` dan `git diff --stat`.
   - Jangan sertakan `.env`, key, atau file yang tidak diniatkan. Beri tahu user jika ada.
   - Susun pesan: baris pertama `tipe: ringkasan` (feat, fix, docs, refactor, test, chore), lalu satu sampai tiga poin jika perlu.
   - Tampilkan daftar file dan pesan, lalu tanya: "Commit sekarang? (ya/tidak)". **Tunggu jawaban.**
   - Setelah ya: `git add` file yang dimaksud, lalu `git commit`. Tampilkan hash dan satu baris ringkasan.
   - Jangan push. Jika user ingin push, dia akan memintanya.
5. **Ringkasan akhir**: tiga sampai lima baris, berisi apa yang disimpan dan langkah berikutnya.

Catatan dari user (jika ada): $ARGUMENTS
