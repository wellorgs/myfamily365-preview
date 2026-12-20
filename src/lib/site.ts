/** Public origin used in canonical links, the sitemap and structured data. */
export const SITE_URL = "https://www.myfamily365.online";

/** True in the shared GitHub Pages preview: no backend, so forms and the board are switched off. */
export const PREVIEW = import.meta.env["VITE_PREVIEW"] === "1";

/** Prefix a /public path with the site's base path (the preview lives under /<repo>/). */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;
