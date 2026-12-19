# Cloudflare Worker Starter

Template untuk website + API di [Cloudflare Workers](https://workers.cloudflare.com/). Tanpa framework dan tanpa dependency runtime. Aturan struktur dan gaya kode untuk AI ada di [`CLAUDE.md`](CLAUDE.md).

## Mulai

```bash
npm install
npm run dev        # http://localhost:8787
npm test
npm run deploy     # setelah `npx wrangler login`
```

Proyek baru: salin folder ini, ganti `name` di `package.json` dan `wrangler.toml`, lalu hapus `src/routes/example.js`.

## Struktur

```
src/index.js        entry + daftar route
src/routes/         handler per fitur
src/lib/            http.js (respons, error, CORS), router.js
src/env.d.ts        tipe env
public/             website statis
test/               tes (vitest)
wrangler.toml       konfigurasi Worker
CLAUDE.md, .claude/ aturan, memori, dan perintah untuk Claude Code
```

## Format API

```json
{ "success": true, "data": {}, "meta": { "timestamp": "..." } }
{ "success": false, "error": "pesan", "meta": { "timestamp": "..." } }
```

## Deploy otomatis

Tambahkan secret `CLOUDFLARE_API_TOKEN` (template _Edit Cloudflare Workers_) di GitHub. Push ke `main` menjalankan format check, typecheck, tes, lalu deploy.
