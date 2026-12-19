// Tipe untuk `env`. Setiap [vars], secret, dan binding di wrangler.toml
// harus didaftarkan di sini.
interface Env {
  APP_NAME: string;
  ALLOWED_ORIGINS: string;
  ASSETS?: Fetcher;
}
