import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, SkipForward, SkipBack, Volume2, VolumeX, Home, Search, X } from "lucide-react";
import { MTVAI_CATALOG } from "@/data/mtvaiCatalog";
import { freshMtvaiOrder } from "@/data/mtvaiMusicOrder";
import mtvAiWebToolsLogo from "@/assets/mtv-aiwebtools-logo.png";
import GlobalSearchBar from "@/components/LazyGlobalSearchBar";
import DownloadLibraryButton from "@/components/DownloadLibraryButton";
import MtvaiBrand from "@/components/MtvaiBrand";
import MtvaiYouTubeLink from "@/components/MtvaiYouTubeLink";
import MtvaiAudiobooksButton from "@/components/MtvaiAudiobooksButton";
import { Button } from "@/components/ui/button";
import { youtubePlaybackUrl, VIDEO_QUALITY } from "@/utils/videoPlayback";

// Persist a per-visit shuffle seed token so the queue genuinely changes order
// every time the user enters the MTVai theater (not just first mount).
const newSessionShuffleToken = (): number => {
  try {
    const t = Date.now() ^ Math.floor(Math.random() * 0xffffffff);
    sessionStorage.setItem('mtvaiShuffleToken', String(t));
    return t;
  } catch {
    return Date.now() ^ Math.floor(Math.random() * 0xffffffff);
  }
};

const MusicStream = () => {
  const navigate = useNavigate();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [showIntro, setShowIntro] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [audiobooksOpen, setAudiobooksOpen] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [frameFailed, setFrameFailed] = useState(false);
  const [frameAttempt, setFrameAttempt] = useState(0);
  const [soundBlocked, setSoundBlocked] = useState(false);
  useEffect(() => {
    setSoundBlocked(false);
    const receive = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow || event.origin !== "https://www.youtube.com") return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onAutoplayBlocked") setSoundBlocked(true);
        if (data?.event === "onStateChange" && data.info === 1) setSoundBlocked(false);
      } catch { /* Ignore other player messages. */ }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [frameAttempt]);
  const [trackQuery, setTrackQuery] = useState("");

  // Truly random playback order every time the user enters the theater.
  // The session token guarantees a fresh shuffle per visit (not just first mount),
  // and the shuffled queue starts at position 0 so any video can open the session.
  const [playlist, setPlaylist] = useState(() => {
    void newSessionShuffleToken();
    return freshMtvaiOrder(MTVAI_CATALOG, "theater");
  });
  const visibleTracks = useMemo(() => playlist.map((track, index) => ({ ...track, index })).filter(track => track.title.toLowerCase().includes(trackQuery.toLowerCase())), [playlist, trackQuery]);

  // The queue itself is freshly randomized; begin at its first item so the
  // two-long / one-short cadence is preserved from the moment the theater opens.
  const [idx, setIdx] = useState(0);
  const current = playlist[idx % playlist.length];

  // Guards so YouTube can't double-fire "ended" / fire it during a buffer
  // hiccup — that was causing tracks to occasionally skip or replay before
  // the round was finished.
  const videoStartRef = useRef<number>(Date.now());
  const advancedForRef = useRef<string | null>(null);
  const detectedDurationRef = useRef<number | null>(null);

  useEffect(() => {
    setFrameReady(false);
    setFrameFailed(false);
    const timeout = window.setTimeout(() => setFrameFailed(true), 12000);
    videoStartRef.current = Date.now();
    advancedForRef.current = null;
    detectedDurationRef.current = null;
    return () => window.clearTimeout(timeout);
  }, [current.id, frameAttempt]);

  // Persist a "came from music stream" flag so the global back-to-music
  // pill can render on any tool/category page the user navigates to.
  useEffect(() => {
    try { sessionStorage.setItem("cameFromMusicStream", "1"); } catch { /* noop */ }
  }, []);

  // 3D MTV pop-out intro
  useEffect(() => {
    const t = window.setTimeout(() => setShowIntro(false), 1900);
    return () => window.clearTimeout(t);
  }, []);

  // Play the MTVai welcome voice ONCE per browser session
  useEffect(() => {
    try {
      if (sessionStorage.getItem("mtvaiWelcomePlayed") === "1") return;
      const a = new Audio("/sounds/mtvai-welcome.mp3");
      a.volume = 0.9;
      // Best-effort autoplay; if blocked, we silently skip (user gesture already happened to enter)
      a.play().then(() => {
        sessionStorage.setItem("mtvaiWelcomePlayed", "1");
      }).catch(() => {
        // Try once more on first pointer interaction
        const unlock = () => {
          a.play().catch(() => {});
          sessionStorage.setItem("mtvaiWelcomePlayed", "1");
          window.removeEventListener("pointerdown", unlock);
        };
        window.addEventListener("pointerdown", unlock, { once: true });
      });
    } catch { /* noop */ }
  }, []);

  const send = useCallback((func: string, args: unknown[] = []) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "*"
      );
    } catch {}
  }, []);

  // Listen for end-of-video to auto-advance
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        // Only react to messages from OUR theater iframe — other YouTube
        // embeds on the page (pinned player, etc.) also post state changes
        // and were able to trigger spurious advances.
        if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) return;
        if (data?.event === "onReady" || data?.info?.playerState === 1 || data?.info?.playerState === 5 || (data?.event === "onStateChange" && data?.info === 1)) setFrameReady(true);

        // Capture duration so we can require ~90% playback before honoring "ended".
        if (data?.info?.duration && data.info.duration > 0 && !detectedDurationRef.current) {
          detectedDurationRef.current = data.info.duration;
        }

        const ended =
          (data?.event === "onStateChange" && data?.info === 0) ||
          data?.info?.playerState === 0;
        if (!ended) return;

        // De-dupe: never advance twice for the same video id.
        if (advancedForRef.current === current.id) return;

        // Real active-frame ended events must not be rejected by elapsed-time guesses.
        advancedForRef.current = current.id;
        if (idx === playlist.length - 1) {
          setPlaylist(freshMtvaiOrder(MTVAI_CATALOG, "theater", current.id));
          setIdx(0);
        } else setIdx(i => i + 1);
      } catch {}
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [playlist.length, current.id, idx]);

  // Subscribe to YouTube iframe events so onStateChange messages actually fire.
  // Without this `{event:"listening"}` handshake, end-of-video (info === 0)
  // is never received and the theater never advances.
  const handleIframeLoad = useCallback(() => {
    // A loaded embed must expose its native Play control even if YouTube's
    // postMessage readiness handshake is delayed or unavailable.
    setFrameReady(true);
    setFrameFailed(false);
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "listening", id: current.id, channel: "widget" }),
        "*"
      );
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "addEventListener", args: ["onStateChange"] }),
        "*"
      );
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "addEventListener", args: ["onAutoplayBlocked"] }),
        "https://www.youtube.com"
      );
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "setPlaybackQuality", args: [VIDEO_QUALITY] }),
        "https://www.youtube.com"
      );
      // Theater-loud: crank to 100 and unmute on every load
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "unMute", args: [] }),
        "*"
      );
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "setVolume", args: [volume] }),
        "*"
      );
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func: "playVideo", args: [] }),
        "*"
      );
    } catch { /* noop */ }
  }, [current.id, volume]);

  // IMPORTANT: keep mute OUT of the iframe src so toggling mute does NOT
  // reload the iframe (which previously felt like the track was being skipped).
  // We start muted=0 always at load and control mute purely via postMessage.
  const src = youtubePlaybackUrl(`https://www.youtube.com/embed/${current.id}?controls=1&rel=0&modestbranding=1`);

  const toggleMute = useCallback(() => {
    setMuted(prev => {
      const next = !prev;
      send(next ? "mute" : "unMute");
      return next;
    });
  }, [send]);

  const onVolumeChange = useCallback((v: number) => {
    setVolume(v);
    send("setVolume", [v]);
    if (v > 0 && muted) {
      setMuted(false);
      send("unMute");
    }
  }, [send, muted]);

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden">
      <Helmet>
        <title>MTVAI.live — Presented by aiwebtools.app</title>
        <meta name="description" content="Watch original AI music videos on MTVAI.live, presented by aiwebtools.app. Explore the latest AIWebTools music productions and Shorts." />
        <meta property="og:title" content="MTVAI.live — Presented by aiwebtools.app" />
        <meta property="og:description" content="Original AIWebTools music videos and Shorts on MTVAI.live." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" type="image/png" href="/mtvai-favicon.png" />
      </Helmet>

      {/* 3D MTV pop-out intro */}
      {showIntro && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black pointer-events-none">
          <style>{`
            @keyframes mtvPopOut {
              0%   { transform: perspective(900px) translateZ(-800px) rotateY(180deg) scale(0.1); opacity: 0; filter: blur(20px); }
              40%  { transform: perspective(900px) translateZ(0)      rotateY(0deg)   scale(1.4); opacity: 1; filter: blur(0); }
              70%  { transform: perspective(900px) translateZ(0)      rotateY(0deg)   scale(1.1); opacity: 1; }
              100% { transform: perspective(900px) translateZ(0)      rotateY(0deg)   scale(0.2); opacity: 0; }
            }
            @keyframes codeBurst {
              0% { opacity: 0; transform: scale(0.5); }
              30% { opacity: 1; }
              100% { opacity: 0; transform: scale(2.5); }
            }
          `}</style>
          <div
            aria-hidden
            className="absolute inset-0 font-mono text-[10px] leading-[12px] text-[#00ff41] whitespace-pre overflow-hidden"
            style={{ animation: "codeBurst 1.9s ease-out forwards", textShadow: "0 0 6px #00ff41" }}
          >
            {Array.from({ length: 60 }).map(() => "01001010 11001101 10101110 11110000 00111100 11000011\n").join("")}
          </div>
          <img
            src={mtvAiWebToolsLogo}
            alt="MTV AiWebTools"
            className="w-[60vmin] h-[60vmin] object-contain drop-shadow-[0_0_60px_rgba(168,85,247,0.9)]"
            style={{ animation: "mtvPopOut 1.9s cubic-bezier(.2,.7,.2,1) forwards" }}
            draggable={false}
          />
        </div>
      )}

      {/* Header / back nav */}
      <div className="fixed top-0 inset-x-0 z-40 flex items-center justify-between gap-2 px-2 sm:px-3 py-2 bg-gradient-to-b from-black/90 to-transparent">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 px-2 py-1.5 rounded bg-black/70 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/15 text-[11px] font-mono uppercase tracking-wider"
            title="Back"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Back</span>
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 px-2 py-1.5 rounded bg-black/70 border border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/15 text-[11px] font-mono uppercase tracking-wider"
            title="Home"
          >
            <Home className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Home</span>
          </button>
          <button
            onClick={() => setSearchOpen(s => !s)}
            className="flex items-center gap-1 px-2 py-1.5 rounded bg-black/70 border border-fuchsia-500/40 text-fuchsia-200 hover:bg-fuchsia-500/15 text-[11px] font-mono uppercase tracking-wider"
            title="Search AI Tools"
          >
            {searchOpen ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">Tools</span>
          </button>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <MtvaiBrand compact />
          <MtvaiYouTubeLink compact />
        </div>
        <button
          onClick={toggleMute}
          className="flex items-center gap-1 px-2 py-1.5 rounded bg-black/70 border border-fuchsia-500/40 text-fuchsia-200 hover:bg-fuchsia-500/15 text-[11px]"
          title={muted ? "Unmute" : "Mute"}
          aria-label={muted ? "Unmute" : "Mute"}
        >
          {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Theater volume slider — bottom-right floating control */}
      <div className="fixed bottom-16 right-3 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-black/80 border border-fuchsia-500/40 backdrop-blur shadow-[0_0_20px_rgba(168,85,247,0.35)]">
        <button
          onClick={toggleMute}
          className="text-fuchsia-200 hover:text-white"
          aria-label={muted ? "Unmute" : "Mute"}
          title={muted ? "Unmute" : "Mute"}
        >
          {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={muted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="MTVai theater volume"
          className="w-28 sm:w-36 accent-fuchsia-500 cursor-pointer"
        />
        <span className="font-mono text-[10px] uppercase tracking-widest text-fuchsia-300 w-7 text-right">
          {muted ? 0 : volume}
        </span>
      </div>

      {/* AI Tools slide-out search panel */}
      <div
        className={`fixed top-12 inset-x-0 z-[45] mx-auto max-w-2xl px-3 transition-all duration-300 ease-out ${
          searchOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="rounded-xl border border-fuchsia-500/40 bg-black/90 backdrop-blur p-3 shadow-[0_0_40px_rgba(168,85,247,0.35)]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-fuchsia-300">
              🔎 AI Tools Search · MTVai
            </span>
            <button
              onClick={() => setSearchOpen(false)}
              className="text-fuchsia-200/70 hover:text-white"
              aria-label="Close tools search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {searchOpen && <GlobalSearchBar />}
        </div>
      </div>

      {/* Theater player — giant 9:16 center stage */}
      <div className="absolute inset-x-0 top-12 bottom-[300px] md:inset-0 md:right-80 flex items-center justify-center">
        <div
          className="relative h-full max-w-full aspect-[9/16]"
        >
          {!frameReady && !audiobooksOpen && <img src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`} alt={current.title} className="absolute inset-0 w-full h-full object-contain pointer-events-none" />}
          {!frameReady && !audiobooksOpen && <div className="absolute inset-x-0 top-16 z-10 bg-background/90 p-4 text-center">
            <p role={frameFailed ? "alert" : "status"}>{frameFailed ? "This player could not load. Retry this track or choose another below." : "Loading player…"}</p>
            {frameFailed && <Button variant="outline" onClick={() => setFrameAttempt(value => value + 1)}>Retry player</Button>}
          </div>}
          {!audiobooksOpen && <iframe
            ref={iframeRef}
            key={`${current.id}-${frameAttempt}`}
            src={src}
            title={current.title}
            className="relative w-full h-full"
            onLoad={handleIframeLoad}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
          />}
          {soundBlocked && !audiobooksOpen && <Button className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 gap-2" onClick={() => { setSoundBlocked(false); setMuted(false); setVolume(100); send("unMute"); send("setVolume", [100]); send("playVideo"); }}><Volume2 className="h-4 w-4" />Play with sound</Button>}
          {/* MTV bug overlay (bottom-left) */}
          <img
            src={mtvAiWebToolsLogo}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none absolute bottom-4 left-4 w-16 h-16 md:w-20 md:h-20 opacity-70 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
          />
          {/* Title strap */}
          <div className="pointer-events-none absolute bottom-28 inset-x-0 p-4 bg-background/80">
            <p className="font-mono text-sm md:text-base font-bold text-primary line-clamp-3 break-words">
              ♪ {current.title}
            </p>
            <p className="font-mono text-[10px] text-muted-foreground uppercase mt-0.5">
              Track {idx + 1} / {playlist.length} · MTVAI.live
            </p>
          </div>
        </div>
      </div>

      <aside aria-label="Music track list" className="fixed inset-x-3 bottom-32 h-40 md:inset-x-auto md:right-3 md:top-16 md:bottom-32 md:h-auto md:w-72 z-30 flex flex-col border border-border rounded-md bg-background/95 text-foreground overflow-hidden">
        <div className="p-2 border-b border-border">
          <h2 className="font-mono text-sm text-primary">{playlist.length.toLocaleString("en-US")} tracks</h2>
          <input aria-label="Search music tracks" placeholder="Search tracks" value={trackQuery} onChange={event => setTrackQuery(event.target.value)} className="mt-1 w-full rounded border border-border bg-background px-2 py-1 text-sm" />
        </div>
        <ol className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1">
          {visibleTracks.map(track => <li key={track.id}><Button variant="ghost" aria-current={idx === track.index ? "true" : undefined} onClick={() => setIdx(track.index)} className="h-auto min-h-10 w-full justify-start text-left text-foreground hover:text-primary text-xs">
            <span className="shrink-0 text-primary">{track.index + 1}.</span><span>{track.title}</span>
          </Button></li>)}
        </ol>
      </aside>

      {/* Footer transport */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-center gap-1 sm:gap-2 p-3 pr-16 sm:pr-3 bg-gradient-to-t from-black/90 to-transparent">
        <MtvaiAudiobooksButton onOpenChange={setAudiobooksOpen} />
        <button
          onClick={() => setIdx(i => (i - 1 + playlist.length) % playlist.length)}
          className="h-9 w-12 flex items-center justify-center rounded bg-black/70 border border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/15"
          title="Previous"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIdx(i => (i + 1) % playlist.length)}
          className="h-9 w-12 flex items-center justify-center rounded bg-black/70 border border-fuchsia-500/40 text-fuchsia-200 hover:bg-fuchsia-500/15"
          title="Next"
        >
          <SkipForward className="w-4 h-4" />
        </button>
        <DownloadLibraryButton
          compact
          label="Free GPT Instructions"
          className="hidden sm:inline-flex w-auto max-w-[240px]"
        />
      </div>
    </div>
  );
};

export default MusicStream;