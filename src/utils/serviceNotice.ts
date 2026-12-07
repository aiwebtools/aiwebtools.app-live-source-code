// Our account service can be paused by its host; visitors must see a plain notice, never the host's raw billing text.
export const SERVICE_PAUSED_NOTICE = "This is temporarily unavailable while our account service is paused. Please try again later.";

export const SERVICE_UNREACHABLE_NOTICE = "We could not reach our service right now. Please try again shortly.";

export const isServicePausedMessage = (message: unknown): boolean =>
  typeof message === "string" && /restricted due to the following violations|exceed_\w+_quota|remove spend caps/i.test(message);

export const friendlyServiceError = (message: unknown, fallback: string): string => {
  if (isServicePausedMessage(message)) return SERVICE_PAUSED_NOTICE;
  // Browsers hide the reason for a blocked request, so say only what is known.
  if (typeof message === "string" && /^(typeerror: )?(failed to fetch|load failed|networkerror)/i.test(message.trim())) return SERVICE_UNREACHABLE_NOTICE;
  return typeof message === "string" && message.trim() ? message : fallback;
};
