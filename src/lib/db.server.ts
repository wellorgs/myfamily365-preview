import { env } from "cloudflare:workers";

/** The D1 database bound as DB in wrangler.jsonc. Import only from server code. */
export const db = () => env.DB;
export const adminPasscode = () => env.WAITLIST_ADMIN_PASSCODE;
