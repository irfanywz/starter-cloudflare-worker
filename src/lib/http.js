/**
 * Helper respons & CORS.
 * Format API: { success: true, data, meta } atau { success: false, error, meta }.
 */

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

const meta = () => ({ timestamp: new Date().toISOString() });

/**
 * Respons sukses.
 * @param {unknown} data
 * @param {number} [status]
 */
export function ok(data, status = 200) {
  return new Response(JSON.stringify({ success: true, data, meta: meta() }), {
    status,
    headers: JSON_HEADERS,
  });
}

/**
 * Respons gagal.
 * @param {string} message
 * @param {number} [status]
 */
export function error(message, status = 400) {
  return new Response(
    JSON.stringify({ success: false, error: message, meta: meta() }),
    {
      status,
      headers: JSON_HEADERS,
    },
  );
}

/** Error terkontrol: dilempar dari handler, diubah jadi error() oleh index.js. */
export class HttpError extends Error {
  /**
   * @param {number} status
   * @param {string} message
   */
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/**
 * Baca body JSON; lempar HttpError 400 jika tidak valid.
 * @param {Request} request
 * @returns {Promise<unknown>}
 */
export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, "Body harus JSON yang valid.");
  }
}

/**
 * Nilai Access-Control-Allow-Origin dari env.ALLOWED_ORIGINS.
 * @param {Request} request
 * @param {Env} env
 * @returns {string | null} null = origin tidak diizinkan
 */
function resolveOrigin(request, env) {
  const allowed = (env.ALLOWED_ORIGINS || "*").split(",").map((s) => s.trim());
  if (allowed.includes("*")) return "*";
  const origin = request.headers.get("Origin");
  return origin && allowed.includes(origin) ? origin : null;
}

/**
 * Tambahkan header CORS ke respons.
 * @param {Request} request
 * @param {Env} env
 * @param {Response} response
 */
export function withCors(request, env, response) {
  const origin = resolveOrigin(request, env);
  if (!origin) return response;
  const res = new Response(response.body, response);
  res.headers.set("Access-Control-Allow-Origin", origin);
  if (origin !== "*") res.headers.append("Vary", "Origin");
  return res;
}

/**
 * Jawaban preflight OPTIONS.
 * @param {Request} request
 * @param {Env} env
 */
export function preflight(request, env) {
  const origin = resolveOrigin(request, env);
  if (!origin) return new Response(null, { status: 403 });
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers":
        request.headers.get("Access-Control-Request-Headers") ||
        "Content-Type, Authorization",
      "Access-Control-Max-Age": "86400",
      ...(origin !== "*" ? { Vary: "Origin" } : {}),
    },
  });
}
