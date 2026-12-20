import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type IdeaRow = {
  id: string;
  slug: string;
  title: string;
  detail: string;
  category: string;
  status: string;
  author: string;
  votes: number;
  created_at: string;
};

const voterKey = z.string().trim().min(8).max(64);

// Votes shown = the idea's starting votes plus one per recorded vote.
const IDEA_SELECT = `SELECT i.id, i.slug, i.title, i.detail, i.category, i.status, i.author, i.created_at,
  i.seed_votes + (SELECT count(*) FROM feature_votes v WHERE v.idea_id = i.id) AS votes
  FROM feature_ideas i`;

/** All ideas, most voted first, plus the idea ids this browser key has voted for. */
export const listBoard = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({ voterKey: voterKey.optional() }).parse(data))
  .handler(async ({ data }) => {
    const { db } = await import("./db.server");
    const [ideas, voted] = await Promise.all([
      db().prepare(`${IDEA_SELECT} ORDER BY votes DESC, i.created_at DESC`).all<IdeaRow>(),
      data.voterKey
        ? db()
            .prepare("SELECT idea_id FROM feature_votes WHERE voter_key = ?")
            .bind(data.voterKey)
            .all<{ idea_id: string }>()
        : Promise.resolve({ results: [] as Array<{ idea_id: string }> }),
    ]);
    return { ideas: ideas.results, votedIds: voted.results.map((r) => r.idea_id) };
  });

/** One idea's live votes and whether this browser key already voted for it. */
export const getIdea = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z.object({ slug: z.string().trim().min(1).max(120), voterKey: voterKey.optional() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { db } = await import("./db.server");
    const idea = await db()
      .prepare(`${IDEA_SELECT} WHERE i.slug = ?`)
      .bind(data.slug)
      .first<IdeaRow>();
    if (!idea) return null;
    const voted = data.voterKey
      ? await db()
          .prepare("SELECT 1 AS found FROM feature_votes WHERE idea_id = ? AND voter_key = ?")
          .bind(idea.id, data.voterKey)
          .first()
      : null;
    return { id: idea.id, votes: idea.votes, voted: Boolean(voted) };
  });

/** Records one vote per browser key and idea. Returns false if it was already counted. */
export const castVote = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z.object({ ideaId: z.string().trim().min(1).max(64), voterKey }).parse(data),
  )
  .handler(async ({ data }) => {
    const { db } = await import("./db.server");
    try {
      const result = await db()
        .prepare("INSERT OR IGNORE INTO feature_votes (idea_id, voter_key) VALUES (?, ?)")
        .bind(data.ideaId, data.voterKey)
        .run();
      return { added: result.meta.changes > 0 };
    } catch (error) {
      // A foreign-key failure means the idea id does not exist.
      console.error("[board] vote failed", error);
      throw new Error("Could not record your vote.");
    }
  });

/** Adds a visitor's idea to the board. */
export const submitIdea = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        title: z.string().trim().min(4).max(120),
        detail: z.string().trim().min(4).max(600),
        category: z.enum(["Care", "Health", "AI", "Family", "Safety"]),
        author: z.string().trim().max(60).default(""),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { db } = await import("./db.server");
    const slug = `${data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60)}-${Date.now().toString(36)}`;
    await db()
      .prepare(
        "INSERT INTO feature_ideas (slug, title, detail, category, author) VALUES (?, ?, ?, ?, ?)",
      )
      .bind(slug, data.title, data.detail, data.category, data.author || "Anonymous")
      .run();
    const idea = await db().prepare(`${IDEA_SELECT} WHERE i.slug = ?`).bind(slug).first<IdeaRow>();
    if (!idea) throw new Error("Could not save your idea.");
    return idea;
  });
