import { useEffect, useMemo, useRef, useState } from "react";
import { BookPlus, Headphones, Pause, Play, Search, SkipBack, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { audiobookEdition, audiobookPart, findMtvaiAudiobooks, groupMtvaiAudiobooks, MTVAI_AUDIOBOOKS, nextMtvaiAudiobookPart } from "@/data/mtvaiAudiobooks";
import { startYouTubeWithSound, youtubePlaybackUrl } from "@/utils/videoPlayback";
import { createVideoCompletionGate } from "@/utils/mtvaiPlayback";
import AudiobookRequestForm from "./AudiobookRequestForm";

const editions = groupMtvaiAudiobooks(MTVAI_AUDIOBOOKS);
export default function MtvaiAudiobookCollection() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"library" | "request">("library");
  const [selected, setSelected] = useState<(typeof MTVAI_AUDIOBOOKS)[number] | null>(null);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [autoContinue, setAutoContinue] = useState(true);
  const autoRef = useRef(autoContinue);
  autoRef.current = autoContinue;
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const results = useMemo(() => {
    const matches = new Set(findMtvaiAudiobooks(query).map(book => book.id));
    return editions.filter(group => group.recordings.some(book => matches.has(book.id)));
  }, [query]);
  const edition = selected ? editions.find(group => group.recordings.some(book => book.id === selected.id)) : undefined;
  const index = edition?.recordings.findIndex(book => book.id === selected?.id) ?? -1;
  const previous = index > 0 ? edition?.recordings[index - 1] : undefined;
  const next = selected ? nextMtvaiAudiobookPart(selected.id) : null;
  const select = (book: (typeof MTVAI_AUDIOBOOKS)[number]) => { setSelected(book); setFinished(false); setPlaying(false); };
  const command = (func: string) => frameRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "https://www.youtube.com");
  useEffect(() => {
    if (!selected) return;
    const completion = createVideoCompletionGate();
    const receive = (event: MessageEvent) => {
      if (event.origin !== "https://www.youtube.com" || event.source !== frameRef.current?.contentWindow) return;
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        const state = data?.event === "onStateChange" ? data.info : data?.info?.playerState;
        if (typeof state !== "number") return;
        setPlaying(state === 1);
        if (!completion.observe(state)) return;
        const following = nextMtvaiAudiobookPart(selected.id);
        if (following && autoRef.current) select(following);
        else setFinished(true);
      } catch { /* Ignore unrelated/malformed player messages. */ }
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [selected]);
  const startBook = (frame: HTMLIFrameElement) => {
    frame.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: selected?.id, channel: "widget" }), "https://www.youtube.com");
    frame.contentWindow?.postMessage(JSON.stringify({ event: "command", func: "addEventListener", args: ["onStateChange"] }), "https://www.youtube.com");
    startYouTubeWithSound(frame);
  };
  return <div className="flex min-h-0 flex-1 flex-col gap-3">
    <div className="grid shrink-0 grid-cols-2 gap-2 border-b border-border pb-3" role="tablist" aria-label="Audiobooks">
      <Button role="tab" aria-selected={view === "library"} variant={view === "library" ? "default" : "outline"} className="min-h-11" onClick={() => setView("library")}><Headphones />Listen</Button>
      <Button role="tab" aria-selected={view === "request"} variant={view === "request" ? "default" : "outline"} className="min-h-11" onClick={() => { command("pauseVideo"); setView("request"); }}><BookPlus />Request a book</Button>
    </div>
    {selected && <div className={view === "library" ? "shrink-0 space-y-2 border-b border-border pb-3" : "hidden"} data-audiobook-player>
      <div className="mx-auto aspect-video w-full max-w-lg overflow-hidden rounded-md bg-muted">
        <iframe ref={frameRef} key={selected.id} src={youtubePlaybackUrl(`https://www.youtube.com/embed/${selected.id}?controls=1&rel=0&loop=0`)} onLoad={event => startBook(event.currentTarget)} title={selected.title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>
      <p className="break-words text-sm font-semibold leading-snug text-foreground">{edition?.title.split("|")[0].trim()}</p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-primary" aria-live="polite">{edition && edition.recordings.length > 1 ? `Part ${audiobookPart(selected.title)?.number} of ${edition.recordings.length}` : audiobookEdition(selected.title)}{finished ? " · Complete" : playing ? " · Playing" : ""}</span>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="h-11 w-11" disabled={!previous} aria-label="Previous part" title="Previous part" onClick={() => { if (previous) select(previous); }}><SkipBack /></Button>
          <Button variant="outline" size="icon" className="h-11 w-11" aria-label={playing ? "Pause audiobook" : "Play audiobook"} title={playing ? "Pause" : "Play"} onClick={() => { if (playing) command("pauseVideo"); else { setFinished(false); startYouTubeWithSound(frameRef.current, false); } }}><span>{playing ? <Pause /> : <Play />}</span></Button>
          <Button variant="outline" size="icon" className="h-11 w-11" disabled={!next} aria-label="Next part" title="Next part" onClick={() => { if (next) select(next); }}><SkipForward /></Button>
        </div>
      </div>
      {edition && edition.recordings.length > 1 && <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2"><Checkbox id="auto-book-parts" checked={autoContinue} onCheckedChange={checked => setAutoContinue(checked === true)} /><Label htmlFor="auto-book-parts" className="text-xs font-normal">Auto-play next part</Label></div>
        <span className="text-xs text-muted-foreground">{next ? `Up next: Part ${audiobookPart(next.title)?.number}` : "Final part"}</span>
      </div>}
    </div>}
    <div className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain pr-1" data-audiobook-list>
      <div className={view === "request" ? "block" : "hidden"}><AudiobookRequestForm /></div>
      {view === "library" && <>
        <div className="relative mb-3"><Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label="Search audiobooks" placeholder="Search audiobooks…" value={query} onChange={e => setQuery(e.target.value)} className="min-h-11 pl-9" /></div>
        <p className="mb-3 text-xs text-muted-foreground">{results.length} editions · {results.reduce((count, group) => count + group.recordings.length, 0)} recordings</p>
        <div className="space-y-3">
          {results.map(group => <article key={group.id} className={`rounded-md border p-3 ${edition?.id === group.id ? "border-primary/70 bg-primary/5" : "border-border bg-background"}`}>
            <div className="flex items-start gap-3"><Headphones className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><div className="min-w-0"><h3 className="break-words text-sm font-semibold leading-relaxed text-foreground">{group.title.split("|")[0].trim()}</h3><p className="mt-1 text-xs text-muted-foreground">{group.recordings.length > 1 ? `${group.recordings.length} parts · Full audiobook` : audiobookEdition(group.recordings[0].title)}</p></div></div>
            <div className="mt-3 flex flex-wrap gap-2">{group.recordings.map(book => <Button key={book.id} variant={selected?.id === book.id ? "default" : "outline"} aria-label={`Play ${book.title}`} aria-pressed={selected?.id === book.id} onClick={() => { if (selected?.id === book.id) { startYouTubeWithSound(frameRef.current, false); } else select(book); }} className="min-h-11 flex-1"><Play className="h-4 w-4" />{group.recordings.length > 1 ? `Part ${audiobookPart(book.title)?.number}` : "Listen"}</Button>)}</div>
          </article>)}
        </div>
        {results.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">No audiobooks found.</p>}
      </>}
    </div>
  </div>;
}