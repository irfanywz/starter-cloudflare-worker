# NOTES

Hanya yang tidak bisa diturunkan dari kode atau git. Setiap entri maksimal 3 baris. Hapus yang sudah usang.

## Integrasi dan env
- Cloudflare Workers (deploy lewat `wrangler`). CI memakai secret GitHub `CLOUDFLARE_API_TOKEN`.
- Variabel: `APP_NAME`, `ALLOWED_ORIGINS` (di `wrangler.toml`). Secret lokal di `.dev.vars` (lihat `.dev.vars.example`).

## Keputusan
D-001 (2026-12-20) Format respons seragam — semua API memakai `{ success, data | error, meta }` lewat `ok()`/`error()`. Klien selalu tahu bentuk sukses dan gagal; jangan membuat format lain.
D-002 (2026-12-20) Website statis, API terpisah — `public/` dilayani langsung oleh assets dan Worker hanya jalan untuk `/api/*` (`run_worker_first`). Jangan render HTML dari Worker.
D-003 (2026-12-20) Tanpa framework dan dependency runtime — router mini sendiri di `src/lib/router.js`. Tambah dependency hanya atas permintaan.

## Pelajaran
L-001 `URLPattern` tidak tersedia di Node 22 — tes gagal saat router memakainya. Aturan: router memakai regex biasa, jangan pakai API yang hanya ada di runtime Workers jika tes jalan di Node.
