// @ts-ignore -- Bun executes regression tests.
import { expect, test } from "bun:test";
import { RECENT_MTVAI_UPLOADS } from "./recentMtvaiUploads";
import { buildMtvaiMusicOrder, shuffleMtvaiOrder, freshMtvaiOrder, leadWithUnseen } from "./mtvaiMusicOrder";

test("all players lead with current channel order even when their source gallery is reversed", () => {
  const gallery = [...RECENT_MTVAI_UPLOADS].reverse();
  expect(buildMtvaiMusicOrder(gallery).slice(0, 5).map(v => v.id)).toEqual(["XLPPI1Nmets", "8ixt7SPRg1g", "XG2DLSuVcYo", "T7jvOLEsjkc", "LUpcH1zAwZM"]);
});

test("ordering retains every legacy identity and preserves first-occurrence media metadata", () => {
  const first = { id: "legacy-one", title: "Legacy cinematic recording", gradient: "original" };
  const gallery = [first, { id: "legacy-short", title: "Legacy Short", gradient: "second" }, { ...first, gradient: "duplicate" }, ...RECENT_MTVAI_UPLOADS.map(v => ({ ...v, gradient: "channel" }))];
  const ordered = buildMtvaiMusicOrder(gallery);
  expect(ordered.length).toBe(858);
  expect(ordered.find(v => v.id === first.id)).toBe(first);
  expect(ordered.some(v => v.id === "legacy-short")).toBe(true);
});

test("shuffle keeps every track exactly once and varies the order between rounds", () => {
  const gallery = buildMtvaiMusicOrder([...RECENT_MTVAI_UPLOADS]);
  const shuffled = shuffleMtvaiOrder(gallery);
  expect(shuffled.length).toBe(gallery.length);
  expect(new Set(shuffled.map(v => v.id)).size).toBe(gallery.length);
  expect([...shuffled].map(v => v.id).sort()).toEqual([...gallery].map(v => v.id).sort());
  const orders = new Set(Array.from({ length: 8 }, () => shuffleMtvaiOrder(gallery).map(v => v.id).join(",")));
  expect(orders.size).toBeGreaterThan(1);
});

test("shuffle never opens a new round with the track that just finished", () => {
  const gallery = buildMtvaiMusicOrder([...RECENT_MTVAI_UPLOADS]);
  const lastId = gallery[gallery.length - 1].id;
  for (let n = 0; n < 20; n++) {
    expect(shuffleMtvaiOrder(gallery, lastId)[0].id).not.toBe(lastId);
  }
});

test("fresh music visits retain no queue and avoid the previous first track even with identical randomness", () => {
  const storage = new Map<string, string>();
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  const originalRandom = Math.random;
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: { getItem: (k: string) => storage.get(k) ?? null, setItem: (k: string, v: string) => storage.set(k, v) } });
  Math.random = () => 0.5;
  try {
    const tracks = [{ id: "a" }, { id: "b" }, { id: "c" }];
    for (const lane of ["pinned", "theater", "book-carousel"]) {
      const first = freshMtvaiOrder(tracks, lane);
      const second = freshMtvaiOrder(tracks, lane);
      expect(second[0].id).not.toBe(first[0].id);
      expect(new Set(second.map(v => v.id)).size).toBe(3);
    }
  } finally {
    Math.random = originalRandom;
    if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});

test("thirty verified missing recordings exist exactly once including older omitted music", () => {
  const ids = ["6Ks3GfR6jro", "uJA-wr1dqA4", "BBhxfWS2BQA", "XDS4qsb48h0", "kqMPocOgEZ8", "aPg82f-RCO8", "d3uaQz7oRAs", "tCnwnD_Rak0", "m2crGAhbs5g", "7qxEnBR2BwQ", "xoUdjZDgplw", "jVFTGCeuNSM", "3HCv5_QldrU", "rBQTUrvHcR8", "zdKfwsQwOLE", "NG7PbOalxUM", "HRGQu4C0nlw", "YylbTHRVx-o", "KhN8nZJHBUc", "hwr5ESYSCYg", "PWUOBfZfn3g", "vrNQq-7Ozmg", "vjNeVmMB3M4", "zQM0vDkuahY", "qXMkOyy0CZo", "zjQZLfNwMO0", "WEVmUrb5AFI", "Ns-Pd9wFCpo", "eD3MCwW_hLg", "DuyXt9mJ2uk"];
  for (const id of ids) expect(RECENT_MTVAI_UPLOADS.filter(v => v.id === id && v.kind === "music").length).toBe(1);
});
test("an opener this device saw recently never leads the next visit while others remain", () => {
  const items = ["a", "b", "c", "d"].map(id => ({ id }));
  for (let run = 0; run < 50; run++) expect(leadWithUnseen(shuffleMtvaiOrder(items), ["a", "b", "c"])[0].id).toBe("d");
  // Memory longer than the list still leaves the oldest opener playable.
  expect(leadWithUnseen(items, ["a", "b", "c", "d"])[0].id).toBe("d");
  expect(leadWithUnseen(items, [], "a")[0].id).toBe("b");
});
