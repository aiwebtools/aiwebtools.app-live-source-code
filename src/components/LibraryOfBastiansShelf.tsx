import { LIBRARY_OF_BASTIANS, LIBRARY_OF_BASTIANS_BOOKS } from "@/data/libraryOfBastians";
import { createTimePortalEffect } from "@/utils/timeEffects";
import LibraryOfBastiansButton from "./LibraryOfBastiansButton";

/** Footer bookshelf: every Library of Bastians book cover, each opening the bookstore. */
export default function LibraryOfBastiansShelf() {
  const { url, label, sponsor } = LIBRARY_OF_BASTIANS;
  if (!url) return null;
  const open = (e: React.MouseEvent) => { e.preventDefault(); createTimePortalEffect(url); };
  return (
    <section aria-labelledby="library-shelf-heading" className="mx-auto mt-8 max-w-6xl rounded-xl border border-amber-400/40 bg-gradient-to-b from-amber-950/40 to-black/40 px-3 py-5 text-center sm:px-5">
      <h2 id="library-shelf-heading" className="font-serif text-xl font-bold uppercase tracking-wide text-amber-100 sm:text-2xl">📚 {label}</h2>
      <p className="mt-1 text-sm text-emerald-300">
        {LIBRARY_OF_BASTIANS_BOOKS.length} books by KG Bastian &amp; VC Bastian · {sponsor}
      </p>
      <ul className="mt-4 flex snap-x gap-3 overflow-x-auto pb-3 text-left [scrollbar-width:thin]" aria-label={`${label} books`}>
        {LIBRARY_OF_BASTIANS_BOOKS.map((book) => (
          <li key={book.title} className="w-28 shrink-0 snap-start sm:w-32">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={open}
              aria-label={`${book.title} by ${book.author} — view in the ${label} (opens in a new window)`}
              className="group block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              {book.coverUrl ? (
                <img
                  src={book.coverUrl}
                  alt={`${book.title}: ${book.subtitle} — book cover, ${book.author}`}
                  loading="lazy"
                  decoding="async"
                  width={128}
                  height={192}
                  className="aspect-[2/3] w-full rounded-md border border-amber-400/40 object-cover shadow-lg transition-transform group-hover:scale-[1.03]"
                />
              ) : (
                <span className="flex aspect-[2/3] w-full items-center justify-center rounded-md border border-amber-400/40 bg-gradient-to-b from-amber-900/70 to-emerald-950 p-2 text-center font-serif text-sm font-bold text-amber-100 shadow-lg">
                  ✦ {book.title} ✦
                </span>
              )}
              <span className="mt-2 block text-xs font-semibold leading-tight text-amber-100 line-clamp-2">{book.title}</span>
              <span className="block text-[11px] leading-tight text-muted-foreground line-clamp-2">{book.subtitle}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-3 max-w-sm"><LibraryOfBastiansButton /></div>
    </section>
  );
}
