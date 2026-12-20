// GitHub Pages serves index.html for "/" and 404.html for unknown paths, so the SPA shell is both.
import { copyFileSync, writeFileSync } from "node:fs";
const out = "dist/client";
copyFileSync(`${out}/_shell.html`, `${out}/index.html`);
copyFileSync(`${out}/_shell.html`, `${out}/404.html`);
writeFileSync(`${out}/.nojekyll`, "");
