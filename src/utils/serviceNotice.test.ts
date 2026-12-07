// @ts-ignore -- Bun executes project regressions.
import { expect, test } from "bun:test";
import { friendlyServiceError, SERVICE_PAUSED_NOTICE, SERVICE_UNREACHABLE_NOTICE } from "./serviceNotice";

test("the host's paused-service text is replaced with a plain visitor notice", () => {
  const raw = "Service for this project is restricted due to the following violations: exceed_egress_quota. The project owner must upgrade their plan or remove spend caps to restore service.";
  expect(friendlyServiceError(raw, "x")).toBe(SERVICE_PAUSED_NOTICE);
});

test("ordinary errors and empty messages keep their own wording", () => {
  expect(friendlyServiceError("Invalid login credentials", "x")).toBe("Invalid login credentials");
  expect(friendlyServiceError(undefined, "Try again.")).toBe("Try again.");
});

test("a blocked browser request reads as a plain could-not-reach notice", () => {
  expect(friendlyServiceError("Failed to fetch", "x")).toBe(SERVICE_UNREACHABLE_NOTICE);
  expect(friendlyServiceError("Load failed", "x")).toBe(SERVICE_UNREACHABLE_NOTICE);
});
