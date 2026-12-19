/** Router mini: tanpa dependency, mendukung parameter seperti /items/:id */

/**
 * @typedef {{ request: Request, env: Env, ctx: ExecutionContext,
 *   params: Record<string, string>, url: URL }} Context
 * @typedef {(c: Context) => Response | Promise<Response>} Handler
 */

export class Router {
  /** @type {{ method: string, regex: RegExp, keys: string[], handler: Handler }[]} */
  #routes = [];

  /**
   * @param {string} method
   * @param {string} path
   * @param {Handler} handler
   */
  add(method, path, handler) {
    /** @type {string[]} */
    const keys = [];
    const source = path
      .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
      .replace(/:(\w+)/g, (_, k) => (keys.push(k), "([^/]+)"));
    this.#routes.push({
      method: method.toUpperCase(),
      regex: new RegExp(`^${source}/?$`),
      keys,
      handler,
    });
    return this;
  }

  /** @param {string} path @param {Handler} h */
  get(path, h) {
    return this.add("GET", path, h);
  }
  /** @param {string} path @param {Handler} h */
  post(path, h) {
    return this.add("POST", path, h);
  }
  /** @param {string} path @param {Handler} h */
  put(path, h) {
    return this.add("PUT", path, h);
  }
  /** @param {string} path @param {Handler} h */
  patch(path, h) {
    return this.add("PATCH", path, h);
  }
  /** @param {string} path @param {Handler} h */
  delete(path, h) {
    return this.add("DELETE", path, h);
  }

  /**
   * @param {Request} request
   * @param {Env} env
   * @param {ExecutionContext} ctx
   * @returns {Promise<Response | null>} null jika tidak ada route cocok
   */
  async handle(request, env, ctx) {
    const url = new URL(request.url);
    for (const r of this.#routes) {
      if (r.method !== request.method) continue;
      const match = r.regex.exec(url.pathname);
      if (!match) continue;
      /** @type {Record<string, string>} */
      const params = {};
      r.keys.forEach((k, i) => (params[k] = decodeURIComponent(match[i + 1])));
      return r.handler({ request, env, ctx, params, url });
    }
    return null;
  }
}
