import { HttpError, ok, readJson } from "../lib/http.js";

// CONTOH pola handler: satu GET (parameter path) dan satu POST (validasi body).
// Ganti dengan fitur aplikasi, lalu daftarkan route-nya di src/index.js.

/** GET /api/hello/:name */
/** @type {import("../lib/router.js").Handler} */
export const hello = ({ params }) => ok({ message: `Halo, ${params.name}!` });

/** POST /api/echo  body: { "text": string } */
/** @type {import("../lib/router.js").Handler} */
export const echo = async ({ request }) => {
  const body = /** @type {{ text?: unknown }} */ (await readJson(request));
  if (typeof body?.text !== "string" || !body.text.trim()) {
    throw new HttpError(422, 'Field "text" wajib berupa string tidak kosong.');
  }
  return ok({ text: body.text.trim() }, 201);
};
