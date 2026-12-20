import {
  castVote as castVoteFn,
  getIdea,
  listBoard,
  submitIdea as submitIdeaFn,
  type IdeaRow,
} from "@/lib/board.functions";
import type { FeatureRequest, FeatureStatus } from "@/lib/feature-requests";

export type BoardIdea = FeatureRequest & { slug: string; createdAt: string };

const VOTER_KEY_STORAGE = "myfamily.board.voter";

/** Stable anonymous key for this browser — no personal data. */
export function getVoterKey(): string {
  if (typeof window === "undefined") return "";
  let key = window.localStorage.getItem(VOTER_KEY_STORAGE);
  if (!key || key.length < 8) {
    key = `v_${crypto.randomUUID().replace(/-/g, "")}`.slice(0, 40);
    window.localStorage.setItem(VOTER_KEY_STORAGE, key);
  }
  return key;
}

function ago(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const day = 86_400_000;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.round(diff / 60_000)} min ago`;
  if (diff < day) return `${Math.round(diff / 3_600_000)} hours ago`;
  const days = Math.round(diff / day);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  if (days < 30) return `${Math.round(days / 7)} week${days < 14 ? "" : "s"} ago`;
  return `${Math.round(days / 30)} month${days < 60 ? "" : "s"} ago`;
}

function toIdea(row: IdeaRow): BoardIdea {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    detail: row.detail,
    category: row.category as FeatureRequest["category"],
    status: row.status as FeatureStatus,
    votes: row.votes,
    author: row.author,
    ago: ago(row.created_at),
    createdAt: row.created_at,
  };
}

export async function fetchBoard(): Promise<{ ideas: BoardIdea[]; votedIds: string[] }> {
  const voterKey = getVoterKey();
  const { ideas, votedIds } = await listBoard({
    data: voterKey ? { voterKey } : {},
  });
  return { ideas: ideas.map(toIdea), votedIds };
}

/** Records one vote for this browser. Returns false if already voted. */
export async function castVote(ideaId: string): Promise<boolean> {
  const { added } = await castVoteFn({ data: { ideaId, voterKey: getVoterKey() } });
  return added;
}

export async function submitIdea(input: {
  title: string;
  detail: string;
  category: FeatureRequest["category"];
  author: string;
}): Promise<BoardIdea> {
  const idea = await submitIdeaFn({
    data: {
      title: input.title,
      detail: input.detail.trim() || "No extra detail added.",
      category: input.category,
      author: input.author,
    },
  });
  return toIdea(idea);
}

/** Live votes + whether this browser already voted, for a single idea slug. */
export async function fetchIdeaBySlug(
  slug: string,
): Promise<{ id: string; votes: number; voted: boolean } | null> {
  const voterKey = getVoterKey();
  return getIdea({ data: voterKey ? { slug, voterKey } : { slug } }).catch(() => null);
}
