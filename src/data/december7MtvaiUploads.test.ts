// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { DECEMBER_7_MTVAI_UPLOADS } from "./december7MtvaiUploads";
import { MTVAI_CATALOG } from "./mtvaiCatalog";
import { MTVAI_AUDIOBOOKS } from "./mtvaiAudiobooks";

test("five December 7 songs appear exactly once in music and never in audiobooks", () => {
  expect(DECEMBER_7_MTVAI_UPLOADS).toHaveLength(5);
  for (const upload of DECEMBER_7_MTVAI_UPLOADS) {
    expect(MTVAI_CATALOG.filter(v => v.id === upload.id)).toHaveLength(1);
    expect(MTVAI_AUDIOBOOKS.some(v => v.id === upload.id)).toBe(false);
  }
});

test("podcast episodes stay out of the music lineup", () => {
  for (const id of ["n75wjcYTcJo", "kSHw45EXJ84"]) expect(MTVAI_CATALOG.some(v => v.id === id)).toBe(false);
  expect(MTVAI_CATALOG.some(v => /podcast/i.test(v.title))).toBe(false);
});
