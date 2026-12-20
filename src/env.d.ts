// Secrets are set with `wrangler secret put`, so `wrangler types` cannot see them.
declare namespace Cloudflare {
  interface Env {
    WAITLIST_ADMIN_PASSCODE?: string;
  }
}
