// @ts-ignore -- Bun runs project regression tests.
import { test, expect } from "bun:test";
import { DECEMBER_6_MTVAI_UPLOADS } from "./december6MtvaiUploads";
import { MTVAI_NON_MUSIC_IDS } from "./mtvaiNonMusicUploads";
import { MTVAI_CATALOG } from "./mtvaiCatalog";
import { MTVAI_AUDIOBOOKS } from "./mtvaiAudiobooks";
import legacy from "./mtvaiLegacyCatalog.json";
import { RECENT_MTVAI_UPLOADS } from "./recentMtvaiUploads";

test("eleven verified songs appear exactly once in music and not in audiobooks", () => {
  expect(DECEMBER_6_MTVAI_UPLOADS.map(v => v.id)).toEqual(["y3E7a2sxSLI", "paSjF96JCVo", "yqhMaIKXeRc", "WRlMiop_ilo", "XtLGBEzRClc", "dweunWCBbNA", "BPEB8wDLkqg", "kSK7r8pr9A8", "NGLtDOCDnaY", "94qn8zWMyOo", "mvwQkGmC9qM"]);
  for (const v of DECEMBER_6_MTVAI_UPLOADS) {
    expect(MTVAI_CATALOG.filter(t => t.id === v.id)).toHaveLength(1);
    expect(MTVAI_AUDIOBOOKS.some(t => t.id === v.id)).toBe(false);
  }
});
test("audited non-music recordings stay preserved but never enter music", () => {
  const source = new Set([...legacy, ...RECENT_MTVAI_UPLOADS].map(v => v.id));
  for (const id of MTVAI_NON_MUSIC_IDS) {
    expect(source.has(id)).toBe(true);
    expect(MTVAI_CATALOG.some(v => v.id === id)).toBe(false);
  }
});
test("confirmed removed song remains archived but not playable; unlisted working songs remain", () => {
  expect(legacy.some(v => v.id === "-D6DzxiBB7w") || RECENT_MTVAI_UPLOADS.some(v => v.id === "-D6DzxiBB7w")).toBe(true);
  expect(MTVAI_CATALOG.some(v => v.id === "-D6DzxiBB7w")).toBe(false);
  for (const id of ["jZ13Ncw6W0s", "OcgWzQEZO74", "QCJCKhbwxhA"]) expect(MTVAI_CATALOG.some(v => v.id === id)).toBe(true);
});