import { ArrowUpRight, LibraryBig } from "lucide-react";
import { LIBRARY_OF_BASTIANS, LIBRARY_OF_BASTIANS_BOOKS } from "@/data/libraryOfBastians";
import { createTimePortalEffect } from "@/utils/timeEffects";

/** Branded bookstore link shared by every menu and the footer so the destination cannot drift. */
export default function LibraryOfBastiansButton({ onNavigate, className = "" }: { onNavigate?: () => void; className?: string }) {
  const { url, label, sponsor } = LIBRARY_OF_BASTIANS;
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — ${sponsor} (opens in a new window)`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onNavigate?.(); createTimePortalEffect(url); }}
      className={`flex min-h-12 w-full items-center gap-3 rounded-lg border border-amber-400/60 bg-gradient-to-r from-amber-600/25 via-amber-500/10 to-emerald-500/20 px-3 py-2 text-left shadow-[0_0_14px_rgba(251,191,36,0.2)] transition-colors hover:from-amber-500/40 hover:to-emerald-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${className}`}
    >
      <LibraryBig className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block font-serif text-sm font-bold uppercase tracking-wide text-amber-100">{label}</span>
        <span className="block text-[11px] font-medium text-emerald-300">{LIBRARY_OF_BASTIANS_BOOKS.length} books · {sponsor}</span>
      </span>
      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-amber-200" aria-hidden="true" />
    </a>
  );
}
