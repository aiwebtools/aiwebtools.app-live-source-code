// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { normalizeTopUsed, pickTopUsed } from "./topUsedBots";

test("live rows are ordered by rank, de-duplicated and capped at ten", () => {
  const rows = [{ slug: "b", usage_rank: 2 }, { slug: "a", usage_rank: 1 }, { slug: "a", usage_rank: 3 }, { slug: "", usage_rank: 4 }, { nope: true }, ...Array.from({ length: 12 }, (_, i) => ({ slug: `x${i}`, usage_rank: 10 + i }))];
  const result = normalizeTopUsed(rows);
  expect(result.slice(0, 2)).toEqual(["a", "b"]);
  expect(result).toHaveLength(10);
  expect(normalizeTopUsed(null)).toEqual([]);
});

test("only bots that exist in the catalog are tagged, in rank order, one per name", () => {
  const bots = [{ slug: "one", display_name: "Talk to History" }, { slug: "two", display_name: "talk to history " }, { slug: "three", display_name: "Book Writer" }];
  expect(pickTopUsed(bots, ["missing", "two", "one", "three"]).map((bot) => bot.slug)).toEqual(["two", "three"]);
  expect(pickTopUsed(null, ["one"])).toEqual([]);
  const editions = [{ slug: "a", display_name: "Talk to History GPT - Great Final" }, { slug: "b", display_name: "Talk to History GPT (V5)" }, { slug: "c", display_name: "OS Book Writer" }];
  expect(pickTopUsed(editions, ["a", "b", "c"]).map((bot) => bot.slug)).toEqual(["a", "c"]);
  expect(pickTopUsed(editions, ["a", "c"], 1)).toHaveLength(1);
});
