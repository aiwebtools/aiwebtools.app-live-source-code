export type GateClip = { id: string; title: string; kind?: string; format?: string; durationSeconds?: number | null };

/** Where the opening video's "view the full channel" button leads. */
export const MTV_CHANNEL_PATH = "/music-stream";

/** A verified active-frame ending closes even if YouTube's earlier playing notice was missed. */
export function gateOpeningEventAction(event: { state?: number; error?: number } | null): "play" | "finish" | null {
  if (!event) return null;
  if (event.error || event.state === 0) return "finish";
  if (event.state === 1) return "play";
  return null;
}

const MUSIC_SIGNAL = /\b(music video|song|choir|anthem|lyric|ballad|hymn|beats?|chant|aimusic|mtv ?ai|mtv)\b|official music|—|–/i;
const PROMO_SIGNAL = /\bgpts?\b|commerc?ial|free ai tools|web3|blockchain|minted|domain|clone this website|user interface|ai tool|suite|aitools\.studio|\bdecoder\b/i;

/** Opening clips must be real music videos, never tool promos or commercials. */
export function isGateMusicVideo(title: string): boolean {
  return MUSIC_SIGNAL.test(title) && !PROMO_SIGNAL.test(title);
}

/** The caller supplies the shared music-only catalog, never the audiobook collection. */
export function selectGateShort(videos: readonly GateClip[], random = Math.random, previousId?: string): GateClip | null {
  const shorts = videos.filter(video => (video.kind === "music" || /\bmusic video\b/i.test(video.title)) && isGateMusicVideo(video.title) && (video.format === "shorts" || (
    typeof video.durationSeconds === "number" && video.durationSeconds > 0 && video.durationSeconds <= 60
  )));
  if (!shorts.length) return null;
  const candidates = shorts.length > 1 ? shorts.filter(video => video.id !== previousId) : shorts;
  const index = Math.min(candidates.length - 1, Math.max(0, Math.floor(random() * candidates.length)));
  return candidates[index] ?? null;
}