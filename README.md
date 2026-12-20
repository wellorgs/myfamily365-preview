# myFamily365 website

The public site and waitlist for myFamily365: TanStack Start (React, TypeScript, Tailwind) running on
Cloudflare Workers, with a Cloudflare D1 database. No third-party hosting platform is required.

## What is where

| Path | What it does |
| --- | --- |
| `src/routes` | Pages: home, feature board, feature detail, waitlist CSV export (`/admin/export`), sitemap |
| `src/components/site` | The page sections (header, pricing, FAQ, waitlist form, and so on) |
| `src/lib/*.functions.ts` | Server functions the browser calls: waitlist signup, feature board, CSV export |
| `src/lib/db.server.ts` | The only place the D1 binding and the admin secret are read |
| `migrations` | D1 schema (`0001`) and the starting feature-board entries (`0002`) |
| `wrangler.jsonc` | Worker name, D1 binding |
| `scripts/waitlist-csv-to-sql.mjs` | Turns an old waitlist CSV export into SQL for D1 |

## Run it locally

```sh
npm install
npx wrangler d1 migrations apply myfamily-web --local
npm run dev
```

Local data lives in `.wrangler/` and is not committed. To try the CSV export locally, create `.dev.vars` with
`WAITLIST_ADMIN_PASSCODE=anything` (`.dev.vars` is git-ignored).

## Deploy to Cloudflare

1. `npx wrangler login`
2. `npx wrangler d1 create myfamily-web`, then paste the printed `database_id` into `wrangler.jsonc`.
3. `npx wrangler d1 migrations apply myfamily-web --remote`
4. `npx wrangler secret put WAITLIST_ADMIN_PASSCODE` (the passcode for `/admin/export`).
5. `npm run deploy`
6. In the Cloudflare dashboard, open the Worker, then Settings, then Domains and Routes, and add
   `www.myfamily365.online`. The domain must be on Cloudflare DNS.

## Moving the old waitlist over

1. On the old site, open `/admin/export` and download the CSV.
2. `node scripts/waitlist-csv-to-sql.mjs path/to/export.csv > import.sql`
3. `npx wrangler d1 execute myfamily-web --remote --file import.sql`

Run it before you switch the domain. Signups that arrive on the old site afterwards need a second export.

## Notes

- `SITE_URL` in `src/lib/site.ts` is used for canonical links, the sitemap and structured data.
- Votes on the feature board are the idea's starting votes plus one per stored vote, counted when the board loads.
- The board refreshes by polling every 8 seconds while the tab is visible.
