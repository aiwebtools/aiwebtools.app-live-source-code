// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { LIBRARY_OF_BASTIANS } from "./libraryOfBastians";

test("bookstore links preserve Master's exact destination and campaign parameter", () => {
  expect(LIBRARY_OF_BASTIANS.url).toBe("https://libraryofbastian.lovable.app/?utm_id=9775");
});