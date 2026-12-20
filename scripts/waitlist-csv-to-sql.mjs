// Usage: node scripts/waitlist-csv-to-sql.mjs export.csv > import.sql
// Reads the CSV from /admin/export (Name, Email, Phone, Flagged, Joined at) and
// prints INSERT OR IGNORE statements for the D1 waitlist_signups table.
import { readFileSync } from "node:fs";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((v) => v !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const sql = (v) => (v === "" ? "NULL" : `'${v.replace(/'/g, "''")}'`);
// The export prefixes a quote to cells starting with = + - @ to stop spreadsheet formulas.
const unprefix = (v) => (/^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v);

const file = process.argv[2];
if (!file) { console.error("Usage: node scripts/waitlist-csv-to-sql.mjs export.csv"); process.exit(1); }

const [header, ...rows] = parseCsv(readFileSync(file, "utf8").replace(/^﻿/, ""));
const expected = ["Name", "Email", "Phone", "Flagged", "Joined at"];
if (!header || expected.some((h, i) => header[i] !== h)) {
  console.error(`Unexpected header: ${JSON.stringify(header)}`);
  process.exit(1);
}

for (const [name = "", email = "", phone = "", flagged = "", joined = ""] of rows) {
  const e = unprefix(email).trim().toLowerCase();
  if (!e) continue;
  const at = joined ? new Date(joined) : null;
  const created = at && !Number.isNaN(at.getTime()) ? `'${at.toISOString()}'` : "strftime('%Y-%m-%dT%H:%M:%fZ','now')";
  console.log(
    `INSERT OR IGNORE INTO waitlist_signups (email, name, phone, flagged, created_at) VALUES (${sql(e)}, ${sql(unprefix(name))}, ${sql(unprefix(phone))}, ${flagged === "yes" ? 1 : 0}, ${created});`,
  );
}
