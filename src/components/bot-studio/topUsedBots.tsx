import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

// Most-used bots, ranked by successful replies over the last 30 days. The live list comes from the
// self-refreshing `top_used_bots` table; this snapshot (December 7, 2026) only covers a failed load.
export const TOP_USED_SNAPSHOT = [
  "community-talk-to-history-gpt-great-final", "talk-to-history-gpt", "community-bookwriter-gpt",
  "community-time-machine-gpt-final-amazing-perfect-9-14-2024-works-excel", "time-machine-gpt", "os-book-writer",
  "community-free-college-education", "movie-script-writer-gpt", "community-talk-to-history-gpt-v5",
  "community-time-machine-gpt-final-amazing-perfect-9-14-2024-works-exc-2",
];

const CACHE_KEY = "awt-top-used-bots";
const CACHE_MS = 12 * 60 * 60 * 1000;
let memory: string[] | null = null;
let pending: Promise<string[]> | null = null;

/** Keep ranked, non-empty, unique slugs only. */
export function normalizeTopUsed(rows: unknown): string[] {
  if (!Array.isArray(rows)) return [];
  const ranked = rows
    .filter((row): row is { slug: string; usage_rank: number } => Boolean(row) && typeof row.slug === "string" && row.slug.length > 0 && Number.isFinite(row.usage_rank))
    .sort((a, b) => a.usage_rank - b.usage_rank)
    .map((row) => row.slug);
  return [...new Set(ranked)].slice(0, 10);
}

export function loadTopUsedBots(): Promise<string[]> {
  if (memory) return Promise.resolve(memory);
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.at < CACHE_MS && Array.isArray(cached.slugs) && cached.slugs.length) { memory = cached.slugs; return Promise.resolve(cached.slugs); }
  } catch { /* fall through to a fresh read */ }
  pending ??= (async () => {
    try {
      const { data, error } = await (supabase as unknown as { from: (table: string) => { select: (columns: string) => Promise<{ data: unknown; error: unknown }> } }).from("top_used_bots").select("slug,usage_rank");
      const slugs = error ? [] : normalizeTopUsed(data);
      if (slugs.length) {
        memory = slugs;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), slugs })); } catch { /* private mode */ }
        return slugs;
      }
    } catch { /* snapshot below */ }
    pending = null;
    return TOP_USED_SNAPSHOT;
  })();
  return pending;
}

/** Ranked slugs of the most-used bots; starts from the snapshot so lists never jump empty. */
export function useTopUsedBots(): string[] {
  const [slugs, setSlugs] = useState<string[]>(memory || TOP_USED_SNAPSHOT);
  useEffect(() => { let alive = true; void loadTopUsedBots().then((next) => { if (alive) setSlugs(next); }); return () => { alive = false; }; }, []);
  return slugs;
}

// Editions of one bot share their opening words ("Talk to History GPT – …"), so the panel lists it once.
const nameRoot = (name: string) => (name.toLowerCase().match(/[a-z0-9]+/g) || []).slice(0, 3).join(" ");

/** Top-used bots present in this catalog, in rank order, one per bot name, for the "Most used" panel. */
export function pickTopUsed<T extends { slug: string; display_name: string }>(bots: readonly T[] | null | undefined, slugs: readonly string[], limit = 5): T[] {
  if (!bots) return [];
  const bySlug = new Map(bots.map((bot) => [bot.slug, bot]));
  const seen = new Set<string>();
  const picked: T[] = [];
  for (const slug of slugs) {
    if (picked.length >= limit) break;
    const bot = bySlug.get(slug);
    const root = bot ? nameRoot(bot.display_name) : "";
    if (!bot || !root || seen.has(root)) continue;
    seen.add(root); picked.push(bot);
  }
  return picked;
}

export const TopUsedBadge = ({ className = "" }: { className?: string }) => (
  <span className={`top-used-badge ${className}`}><Flame className="h-3 w-3" aria-hidden="true" />Top used</span>
);
