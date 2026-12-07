export type AudiobookRequest = { requestKey: string; name: string; email: string; bookTitle: string; details: string; consent: true };
export function validateAudiobookRequest(value: unknown): AudiobookRequest | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const x = value as Record<string, unknown>;
  if (Object.keys(x).some(key => !["requestKey", "name", "email", "bookTitle", "details", "consent", "website"].includes(key))) return null;
  const text = (key: string) => typeof x[key] === "string" ? (x[key] as string).trim() : "";
  const requestKey = text("requestKey"), name = text("name"), email = text("email").toLowerCase(), bookTitle = text("bookTitle"), details = text("details");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestKey) || name.length < 2 || name.length > 100 || bookTitle.length < 2 || bookTitle.length > 300 || details.length > 3000 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || x.consent !== true || (x.website !== undefined && x.website !== "")) return null;
  return { requestKey, name, email, bookTitle, details, consent: true };
}