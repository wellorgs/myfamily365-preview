import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/** Escape a value for CSV (RFC 4180) and neutralise spreadsheet formula injection. */
function csvCell(value: string | null | undefined) {
  let v = value ?? "";
  if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`;
  return `"${v.replace(/"/g, '""')}"`;
}

export const exportWaitlistCsv = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z.object({ passcode: z.string().min(1).max(200) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { db, adminPasscode } = await import("./db.server");
    const { sha256 } = await import("./waitlist.server");
    const expected = adminPasscode();
    if (!expected) throw new Error("Export is not configured.");

    // Compare fixed-length digests, XOR-folded so the check does not exit early.
    const [a, b] = await Promise.all([sha256(data.passcode), sha256(expected)]);
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
    if (diff !== 0) {
      return { ok: false as const };
    }

    let rows: Array<{
      name: string | null;
      email: string;
      phone: string | null;
      flagged: number;
      created_at: string;
    }>;
    try {
      ({ results: rows } = await db()
        .prepare("SELECT name, email, phone, flagged, created_at FROM waitlist_signups ORDER BY created_at ASC")
        .all());
    } catch (error) {
      console.error("[waitlist] export failed", error);
      throw new Error("Could not read signups. Please try again.");
    }

    const header = ["Name", "Email", "Phone", "Flagged", "Joined at"];
    const lines = [header.map(csvCell).join(",")];
    for (const row of rows) {
      lines.push(
        [
          csvCell(row.name),
          csvCell(row.email),
          csvCell(row.phone),
          csvCell(row.flagged ? "yes" : ""),
          csvCell(row.created_at),
        ].join(","),
      );
    }

    return { ok: true as const, csv: lines.join("\r\n"), count: rows.length };
  });
