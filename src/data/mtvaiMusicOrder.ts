import { RECENT_MTVAI_UPLOADS } from "./recentMtvaiUploads";

// Lead with the current shared channel additions, then retain the original
// cinematic two-long/one-short rotation for the remaining legacy gallery.
export function buildMtvaiMusicOrder<T extends { id: string; title: string }>(gallery: T[]): T[] {
  const byId = new Map<string, T>();
  for (const video of gallery) if (!byId.has(video.id)) byId.set(video.id, video);
  const lead: T[] = [];
  for (const upload of RECENT_MTVAI_UPLOADS) {
    const video = byId.get(upload.id);
    if (video) { lead.push(video); byId.delete(upload.id); }
  }
  const shorts: T[] = [];
  const longs: T[] = [];
  for (const video of byId.values()) {
    (/\b(short|interlude|commercial)\b/i.test(video.title) ? shorts : longs).push(video);
  }
  const legacy: T[] = [];
  for (let long = 0, short = 0; long < longs.length || short < shorts.length;) {
    for (let n = 0; n < 2 && long < longs.length; n++) legacy.push(longs[long++]);
    if (short < shorts.length) legacy.push(shorts[short++]);
  }
  return [...lead, ...legacy];
}

// Fisher-Yates shuffle so every MTVAI queue plays in a fresh random order
// each visit/round — never the same sequence twice in a row. When
// `avoidFirstId` is given (the track that just finished), the shuffled queue
// never opens with it, so back-to-back rounds cannot repeat the same video.
export function shuffleMtvaiOrder<T extends { id: string }>(items: T[], avoidFirstId?: string): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  if (avoidFirstId && shuffled.length > 1 && shuffled[0].id === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (shuffled.length - 1));
    [shuffled[0], shuffled[swap]] = [shuffled[swap], shuffled[0]];
  }
  return shuffled;
}

const RECENT_LIMIT = 40;

/** Opening IDs this device saw most recently in one lane, newest first. */
export function readRecentMtvaiOpeners(lane: string): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(`mtvai-recent-first:${lane}`) || "[]");
    if (Array.isArray(saved)) return saved.filter((id): id is string => typeof id === "string").slice(0, RECENT_LIMIT);
  } catch { /* private mode or damaged entry */ }
  try { const last = localStorage.getItem(`mtvai-last-first:${lane}`); return last ? [last] : []; } catch { return []; }
}

export function rememberMtvaiOpener(lane: string, id: string): void {
  try {
    const recent = [id, ...readRecentMtvaiOpeners(lane).filter((item) => item !== id)].slice(0, RECENT_LIMIT);
    localStorage.setItem(`mtvai-recent-first:${lane}`, JSON.stringify(recent));
    localStorage.setItem(`mtvai-last-first:${lane}`, id);
  } catch { /* in-memory shuffle remains */ }
}

/** Move a not-recently-opened track to the front; never the avoided one when another exists. */
export function leadWithUnseen<T extends { id: string }>(order: T[], recent: readonly string[], avoidFirstId?: string): T[] {
  if (order.length < 2) return order;
  // Never let the memory cover the whole list, or nothing would be eligible.
  const blocked = new Set(recent.slice(0, Math.min(recent.length, order.length - 1)));
  if (avoidFirstId) blocked.add(avoidFirstId);
  const index = order.findIndex((item) => !blocked.has(item.id));
  if (index <= 0) return order;
  const next = [...order];
  [next[0], next[index]] = [next[index], next[0]];
  return next;
}

/** Each visit is freshly shuffled and opens with a track this device has not opened recently. */
export function freshMtvaiOrder<T extends { id: string }>(items: T[], lane: string, avoidFirstId?: string): T[] {
  const order = leadWithUnseen(shuffleMtvaiOrder(items, avoidFirstId), readRecentMtvaiOpeners(lane), avoidFirstId);
  if (order[0]) rememberMtvaiOpener(lane, order[0].id);
  return order;
}
