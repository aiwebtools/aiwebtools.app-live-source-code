// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { MTVAI_CATALOG } from "./mtvaiCatalog";
import { MTVAI_AUDIOBOOKS } from "./mtvaiAudiobooks";
import { DECEMBER_4_MTVAI_UPLOADS } from "./december4MtvaiUploads";

test("December 4 music additions reach the shared music catalog once and never the audiobooks", () => {
  expect(DECEMBER_4_MTVAI_UPLOADS).toHaveLength(9);
  for (const { id } of DECEMBER_4_MTVAI_UPLOADS) {
    expect(MTVAI_CATALOG.filter(video => video.id === id)).toHaveLength(1);
    expect(MTVAI_AUDIOBOOKS.some(video => video.id === id)).toBe(false);
  }
});
