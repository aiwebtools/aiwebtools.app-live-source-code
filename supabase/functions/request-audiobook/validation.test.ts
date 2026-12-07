// @ts-ignore -- Bun runs focused validation tests.
import { expect, test } from "bun:test";
import { validateAudiobookRequest } from "./validation";
const request = { requestKey: "9991be43-81d3-4c0d-944d-4d5d1b5d1b50", name: "Test Reader", email: "reader@example.com", bookTitle: "Time Machine", details: "", consent: true };
test("a visitor can request an audiobook without an account or optional note", () => {
  expect(validateAudiobookRequest(request)?.bookTitle).toBe("Time Machine");
});
test("book requests require contact consent", () => {
  expect(validateAudiobookRequest({ ...request, consent: false })).toBeNull();
});
test("invalid emails and honeypot submissions are rejected", () => {
  expect(validateAudiobookRequest({ ...request, email: "bad-email" })).toBeNull();
  expect(validateAudiobookRequest({ ...request, website: "spam" })).toBeNull();
});