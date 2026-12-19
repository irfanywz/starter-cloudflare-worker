import { describe, expect, it } from "vitest";
import worker from "../src/index.js";

/** @type {any} */
const env = { APP_NAME: "test", ALLOWED_ORIGINS: "*" };
/** @type {any} */
const ctx = { waitUntil() {}, passThroughOnException() {} };

const call = (/** @type {string} */ path, /** @type {RequestInit} */ init = {}) =>
  worker.fetch(new Request(`http://localhost${path}`, init), env, ctx);

const post = (/** @type {string} */ path, /** @type {BodyInit} */ body) =>
  call(path, { method: "POST", body });

describe("API", () => {
  it("GET /api/health", async () => {
    const res = await call("/api/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ success: true, data: { app: "test" } });
  });

  it("GET dengan parameter path", async () => {
    const res = await call("/api/hello/Irfan");
    expect(await res.json()).toMatchObject({ data: { message: "Halo, Irfan!" } });
  });

  it("POST valid -> 201", async () => {
    const res = await post("/api/echo", JSON.stringify({ text: " hai " }));
    expect(res.status).toBe(201);
    expect(await res.json()).toMatchObject({ success: true, data: { text: "hai" } });
  });

  it("POST body bukan JSON -> 400", async () => {
    expect((await post("/api/echo", "bukan json")).status).toBe(400);
  });

  it("POST validasi gagal -> 422", async () => {
    const res = await post("/api/echo", JSON.stringify({ text: 1 }));
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({ success: false });
  });

  it("route /api tidak dikenal -> 404 JSON", async () => {
    const res = await call("/api/nope");
    expect(res.status).toBe(404);
    expect(await res.json()).toMatchObject({ success: false });
  });

  it("CORS: header + preflight", async () => {
    expect((await call("/api/health")).headers.get("Access-Control-Allow-Origin")).toBe(
      "*",
    );
    expect((await call("/api/echo", { method: "OPTIONS" })).status).toBe(204);
  });
});
