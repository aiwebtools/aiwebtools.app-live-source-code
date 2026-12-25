import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { p256 } from "npm:@noble/curves@1.8.1/p256";

// The access code and signing secret live only in server secrets; neither is ever sent to the browser.
const SESSION_HOURS = Math.min(Math.max(Number(Deno.env.get("AWT_GATE_SESSION_HOURS")) || 24 * 30, 1), 24 * 365);
const headers = { ...corsHeaders, "Content-Type": "application/json" };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
const encoder = new TextEncoder();
const sha256 = async (value: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
const base64Url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function sameBytes(a: Uint8Array, b: Uint8Array): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length && i < b.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
async function signingKey(): Promise<Uint8Array | null> {
  const secret = Deno.env.get("AWT_GATE_SIGNING_SECRET") || "";
  return secret.length >= 32 ? await sha256(`awt-gate-signing:${secret}`) : null;
}

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  let body: { action?: unknown; code?: unknown };
  try {
    const text = await req.text();
    if (text.length > 200) return reply({ error: "Invalid request" }, 400);
    body = JSON.parse(text);
  } catch { return reply({ error: "Invalid request" }, 400); }

  const key = await signingKey();
  const expected = Deno.env.get("AWT_GATE_CODE") || "";
  if (!key || !/^\d{4}$/.test(expected)) return reply({ error: "The gate is not configured." }, 503);

  // The public half only verifies passes; it cannot create them.
  if (body?.action === "public-key") return reply({ publicKey: base64Url(p256.getPublicKey(key, false)) });

  const code = typeof body?.code === "string" ? body.code : "";
  if (!/^\d{4}$/.test(code)) return reply({ error: "Enter exactly four digits." }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");
  const address = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "none";
  const addressKey = `shared:awt-gate:${address}`;
  const sharedKey = "shared:awt-gate";
  // Every check takes an attempt first; refuse as soon as one limit is spent.
  const first = await db.rpc("take_sign_in_attempt", { _key: addressKey, _limit: 10, _window: "15 minutes" });
  if (first.error || first.data !== true) return reply({ granted: false, locked: true }, 429);
  const second = await db.rpc("take_sign_in_attempt", { _key: sharedKey, _limit: 600, _window: "1 hour" });
  if (second.error || second.data !== true) return reply({ granted: false, locked: true }, 429);

  if (!sameBytes(await sha256(code), await sha256(expected))) return reply({ granted: false });

  // Only wrong codes may use up a limit.
  await db.from("sign_in_attempts").delete().eq("key", addressKey);
  await db.rpc("return_sign_in_attempt", { _key: sharedKey });

  const expires = Date.now() + SESSION_HOURS * 3600_000;
  const signature = p256.sign(await sha256(`awt-gate-v1:${expires}`), key, { lowS: false }).toCompactRawBytes();
  return reply({ granted: true, pass: `${expires}.${base64Url(signature)}`, expires });
});
