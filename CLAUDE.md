# Cloudflare Worker Starter

Template dasar untuk aplikasi web dan/atau API yang di-host di Cloudflare Workers. Dipakai sebagai acuan struktur folder dan gaya kode supaya semua proyek seragam. Platform: Cloudflare Workers (satu Worker melayani API dan website statis).

Stack: JavaScript ESM (tipe lewat JSDoc), Cloudflare Workers + static assets, wrangler 4, vitest, prettier. Tanpa framework dan tanpa dependency runtime.
Bahasa UI dan dokumen: Indonesia (komentar kode, pesan error, README).

@.claude/STATE.md

## Perintah dev

```bash
npm install
npm run dev            # http://localhost:8787
npm test               # vitest
npm run typecheck      # tsc via jsconfig.json (JSDoc, strict)
npm run format:check   # prettier (npm run format untuk merapikan)
npm run types          # generate tipe env dari wrangler.toml
npm run deploy         # JANGAN dijalankan tanpa izin
```

## Aturan kode

- JavaScript ESM dengan JSDoc untuk tipe. Jangan buat file `.ts`. Typecheck harus bersih.
- Tanpa dependency runtime baru kecuali diminta. Semua yang ada sekarang adalah `devDependencies`.
- Route hanya didaftarkan di `src/index.js`. Handler ditulis di `src/routes/<fitur>.js` sebagai `export const nama = async ({ request, env, ctx, params, url }) => ok(...)`, bertipe `import("../lib/router.js").Handler`.
- Respons API selalu lewat `ok(data, status?)` dan `error(pesan, status)` dari `src/lib/http.js`. Format: `{ success, data | error, meta }`. Jangan membuat `new Response(JSON...)` manual.
- Error terkontrol: `throw new HttpError(status, pesan)` (400 body rusak, 404 tidak ada, 422 validasi). Error lain otomatis jadi 500. Jangan mengembalikan stack trace atau isi `env` ke klien.
- Body JSON dibaca dengan `readJson()`, divalidasi manual di handler.
- Semua path API di bawah `/api/`. Website murni statis di `public/` (HTML/CSS/JS), jangan merender HTML dari Worker.
- Variabel dan binding baru: tambah di `wrangler.toml` dan daftarkan tipenya di `src/env.d.ts`. Rahasia lewat `.dev.vars` (lokal) dan `wrangler secret put` (produksi), tidak pernah di `[vars]`.
- Setiap endpoint baru wajib punya tes di `test/` yang memanggil `worker.fetch()` langsung.
- Format Prettier (lebar 88, tanda kutip ganda, titik koma). Komentar dan pesan error berbahasa Indonesia.

## Peta (cari X di mana)

- Entry point dan daftar route → `src/index.js`
- Handler per fitur (contoh pola) → `src/routes/`
- Helper respons, error, CORS → `src/lib/http.js`
- Router (`/item/:id`) → `src/lib/router.js`
- Tipe `env` (vars, secret, binding) → `src/env.d.ts`
- Konfigurasi Worker, assets, vars → `wrangler.toml`
- Website statis → `public/` (`index.html`, `app.js`, `style.css`)
- Tes → `test/index.test.js`
- CI (format, typecheck, tes, deploy) → `.github/workflows/deploy.yml`

## Cara kerja

- Percayai Peta di atas. Jangan scan struktur folder dari awal. Pakai Grep jika Peta tidak cukup, lalu buka hanya file yang relevan.
- Jika ringkasan git tidak muncul di awal sesi, jalankan sendiri `git status -sb` dan `git log --oneline -5`.
- Sebelum mengubah file, buka dan cocokkan dengan source terbaru. Jika Peta salah, perbaiki barisnya.
- Bug: cari penyebab dan buktinya dulu. Jangan ubah kode sebelum disetujui.
- Setelah tiap tahap, jalankan pemeriksaan (typecheck, lint, test, build yang ada). Lanjut hanya jika lulus.
- Jangan pernah menjalankan deploy, migrasi ke data nyata, penghapusan data, atau push tanpa izin eksplisit.

## Wajib rencana tertulis dan persetujuan

Fitur besar, dan tugas apa pun yang menyentuh: skema database atau migrasi, auth dan izin, pembayaran, kontrak API publik, upgrade dependency besar, atau konfigurasi deploy.

## Memori

| File | Isi |
|---|---|
| `.claude/STATE.md` | Titik lanjut kerja. Dimuat otomatis. Ditimpa, bukan ditumpuk. Maksimal 20 baris. |
| `.claude/NOTES.md` | Integrasi, keputusan, pelajaran. Dibaca `/kerjakan`, tidak dimuat otomatis. |

1. Tulis hanya yang tidak bisa diturunkan dari kode atau git. Riwayat ada di `git log`.
2. Tulis hanya yang terverifikasi. Jika belum, tandai `(belum diverifikasi)`. Jangan mengarang.
3. Jangan pernah menulis secret, key, token, password, atau nilai env. Nama variabel saja.

## Perintah

| Perintah | Fungsi |
|---|---|
| `/pasang` | Sekali per proyek: mengenali stack dan mengisi semua penanda ISI. |
| `/kerjakan <tugas>` | Bug, fitur, refactor, atau pertanyaan: rencana, implementasi, verifikasi, simpan. |
| `/selesai` | Tulis titik lanjut, periksa rahasia, commit dengan satu konfirmasi. Tidak push. |

## Menambah binding (hanya jika dibutuhkan)

Tambahkan blok di `wrangler.toml`, lalu tipenya di `src/env.d.ts` (mis. `DB: D1Database;`), lalu pakai lewat `env.NAMA` di handler. Buat resource-nya dengan wrangler dan isi id dari outputnya.

```toml
[[d1_databases]]            # npx wrangler d1 create NAMA  (skema di folder migrations/)
binding = "DB"
database_name = "NAMA"
database_id = "ID"
migrations_dir = "migrations"

[[kv_namespaces]]           # npx wrangler kv namespace create NAMA
binding = "KV"
id = "ID"

[[r2_buckets]]              # npx wrangler r2 bucket create NAMA
binding = "BUCKET"
bucket_name = "NAMA"

[triggers]                  # lalu tambahkan handler scheduled() di src/index.js
crons = ["0 * * * *"]
```

Kode akses data (mis. query D1) ditaruh di `src/lib/`, bukan di dalam handler. Untuk website dengan framework (Vite), build ke `dist/` lalu ubah `directory` di `[assets]`.
