import { ok } from "../lib/http.js";

/** GET /api/health */
/** @type {import("../lib/router.js").Handler} */
export const health = ({ env }) => ok({ app: env.APP_NAME });
