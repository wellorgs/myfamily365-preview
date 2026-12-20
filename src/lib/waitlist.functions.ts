import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email()
  .max(254)
  .regex(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i, "Invalid email address");

export const joinWaitlist = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        email: emailSchema,
        name: z.string().trim().min(1, "Name is required").max(80),
        phone: z.string().trim().max(30).optional().default(""),
        /** Optional: which pricing plan the visitor clicked before joining. */
        plan: z.string().trim().max(40).optional().default(""),
        /** Honeypot — must stay empty. */
        company: z.string().max(100).optional().default(""),
        /** Milliseconds between form render and submit. */
        elapsedMs: z.number().int().min(0).max(86_400_000).optional().default(0),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const {
      clientIpFrom,
      hashIp,
      isDisposableEmail,
      looksSuspicious,
      MIN_FILL_MS,
      RATE_LIMIT,
      RATE_WINDOW_MS,
    } = await import("./waitlist.server");
    const { db } = await import("./db.server");

    // 1. Honeypot + too-fast submission: pretend success, store nothing.
    if (data.company.trim() !== "" || data.elapsedMs < MIN_FILL_MS) {
      return { email: data.email, alreadyJoined: false };
    }

    // 2. Disposable-domain block.
    if (isDisposableEmail(data.email)) {
      throw new Error("Please use a permanent email address.");
    }

    // 2b. Only accept real, verified mailbox domains.
    const { checkEmailDomain } = await import("./email-domains");
    const domainCheck = checkEmailDomain(data.email);
    if (!domainCheck.ok) {
      throw new Error(domainCheck.message);
    }

    // 3. Per-IP rate limit.
    const headers = new Headers();
    for (const name of ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"] as const) {
      const value = getRequestHeader(name as never);
      if (value) headers.set(name, value);
    }
    const ipHash = await hashIp(clientIpFrom(headers));
    const since = new Date(Date.now() - RATE_WINDOW_MS).toISOString();

    const attempts = await db()
      .prepare("SELECT count(*) AS n FROM waitlist_attempts WHERE ip_hash = ? AND created_at >= ?")
      .bind(ipHash, since)
      .first<{ n: number }>();

    if ((attempts?.n ?? 0) >= RATE_LIMIT) {
      throw new Error("Too many attempts. Please try again in a few minutes.");
    }

    // Record this attempt and drop rows older than a day.
    await db().batch([
      db().prepare("INSERT INTO waitlist_attempts (ip_hash) VALUES (?)").bind(ipHash),
      db()
        .prepare("DELETE FROM waitlist_attempts WHERE created_at < ?")
        .bind(new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
    ]);

    // 4. Save. The unique email index makes a repeat signup change nothing.
    let changes: number;
    try {
      const result = await db()
        .prepare(
          "INSERT OR IGNORE INTO waitlist_signups (email, name, phone, plan, flagged) VALUES (?, ?, ?, ?, ?)",
        )
        .bind(
          data.email,
          data.name,
          data.phone || null,
          data.plan || null,
          looksSuspicious(data.email) ? 1 : 0,
        )
        .run();
      changes = result.meta.changes;
    } catch (error) {
      console.error("[waitlist] insert failed", error);
      throw new Error("Could not save your email. Please try again.");
    }

    return { email: data.email, alreadyJoined: changes === 0 };
  });

export const checkWaitlist = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({ email: emailSchema }).parse(data))
  .handler(async ({ data }) => {
    const { db } = await import("./db.server");
    try {
      const row = await db()
        .prepare("SELECT 1 AS found FROM waitlist_signups WHERE email = ?")
        .bind(data.email)
        .first();
      return { joined: Boolean(row) };
    } catch (error) {
      console.error("[waitlist] check failed", error);
      return { joined: false };
    }
  });
