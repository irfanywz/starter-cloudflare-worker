import { HttpError, error, preflight, withCors } from "./lib/http.js";
import { Router } from "./lib/router.js";
import { echo, hello } from "./routes/example.js";
import { health } from "./routes/health.js";

const router = new Router();

// ---- Daftarkan route di sini ----
router.get("/api/health", health);
router.get("/api/hello/:name", hello);
router.post("/api/echo", echo);
// ---------------------------------

export default {
  /** @param {Request} request @param {Env} env @param {ExecutionContext} ctx */
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") return preflight(request, env);

    let response;
    try {
      response = await router.handle(request, env, ctx);

      // Tidak ada route cocok: /api/* -> 404 JSON, selain itu file statis (public/)
      if (!response) {
        const isApi = new URL(request.url).pathname.startsWith("/api/");
        response =
          !isApi && env.ASSETS
            ? await env.ASSETS.fetch(request)
            : error("Rute tidak ditemukan.", 404);
      }
    } catch (e) {
      if (e instanceof HttpError) {
        response = error(e.message, e.status);
      } else {
        console.error(e);
        response = error("Terjadi kesalahan pada server.", 500);
      }
    }
    return withCors(request, env, response);
  },
};
