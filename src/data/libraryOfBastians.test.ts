// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { LIBRARY_OF_BASTIANS, LIBRARY_OF_BASTIANS_BOOKS } from "./libraryOfBastians";

test("bookstore links preserve Master's exact destination and campaign parameter", () => {
  expect(LIBRARY_OF_BASTIANS.url).toBe("https://libraryofbastian.lovable.app/?utm_id=9775");
});

test("the footer shelf lists all 13 bookstore books once each", () => {
  expect(LIBRARY_OF_BASTIANS_BOOKS).toHaveLength(13);
  expect(new Set(LIBRARY_OF_BASTIANS_BOOKS.map((b) => b.title)).size).toBe(13);
});
