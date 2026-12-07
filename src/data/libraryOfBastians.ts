/** Master's online book collection, using the exact owner-supplied destination. */
export const LIBRARY_OF_BASTIANS = {
  label: "Library of Bastians",
  sponsor: "Sponsored by Book Writer GPT",
  url: "https://libraryofbastian.lovable.app/?utm_id=9775",
} as const;

export interface LibraryBook { title: string; subtitle: string; author: string; coverUrl?: string }

/** Every book on the bookstore's shelves (newest first), as listed there on 2026-12-07. */
export const LIBRARY_OF_BASTIANS_BOOKS: readonly LibraryBook[] = [
  { title: "Chasing the Return", subtitle: "The AI Resurrection Diary of Plotinus", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/81ux9N3ls8L._SL600_.jpg" },
  { title: "Chasing Candor", subtitle: "The AI Resurrection Diary of Benjamin Franklin", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/91H9rLN4vDL._SL600_.jpg" },
  { title: "Chasing Simplicity Coloring Book", subtitle: "The World of Steve Jobs", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/7188wmn-ZdL._SL600_.jpg" },
  { title: "Chasing Lightning", subtitle: "The Diary of Nikola Tesla", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/71BOk5XvltL._SL600_.jpg" },
  { title: "Mud and Iron", subtitle: "A Novel of the Ukraine Front", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/81hRLgDr7aL._SL600_.jpg" },
  { title: "Chasing the Railroad", subtitle: "The AI Resurrection Diary of Harriet Tubman · History Resurrected, Book 1", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/812TIh090vL._SL600_.jpg" },
  { title: "Chasing the Harmony", subtitle: "The AI Resurrection Diary of Johannes Kepler · History Resurrected, Book 2", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/819vcXPbshL._SL600_.jpg" },
  { title: "Chasing Souls", subtitle: "The Diary of William Shakespeare", author: "KG Bastian" },
  { title: "Galactic Gambit", subtitle: "The Bet of Ages", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/81c-NTd6HCL._SL600_.jpg" },
  { title: "Chasing the Mold", subtitle: "Issue #3 — The Better Servant", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/71H61rrH4TL._SL600_.jpg" },
  { title: "Pahana", subtitle: "The Lost Brother Returns", author: "KG Bastian", coverUrl: "https://m.media-amazon.com/images/I/619GoRINenL._SL600_.jpg" },
  { title: "The House at Blackwood Hollow", subtitle: "Book One of The Blackwood Chronicles", author: "VC Bastian", coverUrl: "https://m.media-amazon.com/images/I/91BvcE6J1eL._SL600_.jpg" },
  { title: "When Loved Ones Leave Little Clues", subtitle: "A Keepsake Book About Grief, Memory, and Love", author: "VC Bastian", coverUrl: "https://m.media-amazon.com/images/I/71kiSKe8VeL._SL600_.jpg" },
];
