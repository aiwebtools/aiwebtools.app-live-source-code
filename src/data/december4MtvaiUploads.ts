// Full public channel audit December 5, 2026: 661 Videos and 471 Shorts.
// Titles, durations and upload dates read from each video's own YouTube page; newest first.
const u = (id: string, title: string, publishedAt: string, durationSeconds: number, format: "landscape" | "shorts") =>
  ({ id, title, url: `https://www.youtube.com/watch?v=${id}`, publishedAt, durationSeconds, format, kind: "music" as const });

export const DECEMBER_4_MTVAI_UPLOADS = [
  u("JPeDsEds6r4", "Light on the Left , Fire on the Right - Half Angel of Fire - Half Angel of Light BY AWT PRODUCTIONS", "2026-12-04", 288, "landscape"),
  u("A1yfBlv-yo8", "Universum mihi attulisti - AWT Productions", "2026-12-03", 141, "shorts"),
  u("0xoedePut4U", "Ancient - The Liberal Lawn Chairs An AWT Team Production #AWT #aiwebtools #creativeart  #innerlight", "2026-12-03", 151, "shorts"),
  u("pAVgfQdyVfc", "Choas Order Spin _ AWT Productions", "2026-12-02", 369, "landscape"),
  u("Rpn8qt3QZlA", "SECRET — Luca Luck — Music Video — AWT Productions", "2026-12-02", 306, "landscape"),
  u("B-Yt4hzEFDY", "RUNNING WILD ROLL — CRASHD — Music Video — AWT Productions", "2026-12-02", 317, "landscape"),
  // Older music Shorts that became visible on the public channel listing in this audit.
  u("PktMrkD89fs", "Rearranging | Cosmic AI Music Short", "2026-07-27", 28, "shorts"),
  u("bfiAnkR6OC8", "Destiny Unraveling | AI Music Short", "2026-07-27", 180, "shorts"),
  u("Wd7mQHMU2yY", "Angel at the Piano | AI Music Short", "2026-07-17", 24, "shorts"),
];
