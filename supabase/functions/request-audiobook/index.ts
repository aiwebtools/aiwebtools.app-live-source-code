import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { validateAudiobookRequest } from "./validation.ts";
import { sendAdminEmail, escapeEmailHtml } from "../_shared/admin-email.ts";
const headers = { ...corsHeaders, "Content-Type": "application/json" };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Please use the book request form." }, 405);
  let input;
  try {
    const body = await req.text();
    if (body.length > 12000) return reply({ error: "Please shorten your request." }, 413);
    input = validateAudiobookRequest(JSON.parse(body));
  } catch { return reply({ error: "Please check your request details." }, 400); }
  if (!input) return reply({ error: "Enter your name, a valid email, the book title and contact consent." }, 400);
  const db = createClient(Deno.env.get("SUPABASE_URL") || "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "");
  const { requestKey, name, email, bookTitle, details } = input;
  try {
    const { data: previous, error: lookupError } = await db.from("audiobook_requests").select("id,name,email,book_title,details,notification_status").eq("request_key", requestKey).maybeSingle();
    if (lookupError) throw lookupError;
    if (previous && (previous.email !== email || previous.name !== name || previous.book_title !== bookTitle || (previous.details || "") !== details)) return reply({ error: "Start a new request to change these details." }, 409);
    let row = previous;
    if (!row) {
      const { data, error } = await db.from("audiobook_requests").insert({ request_key: requestKey, name, email, book_title: bookTitle, details: details || null }).select("id,name,email,book_title,details,notification_status").single();
      if (error) throw error;
      row = data;
    }
    if (!row) throw new Error("Missing saved request");
    if (row.notification_status === "sent") return reply({ saved: true, notified: true, id: row.id });
    try {
      await sendAdminEmail("AWT Productions — New audiobook request", `<p><strong>AWT Productions</strong><br>AI Web Tools LLC · DBA AWT Productions</p><p>A visitor requested an audiobook.</p><p><strong>Book:</strong> ${escapeEmailHtml(bookTitle)}<br><strong>From:</strong> ${escapeEmailHtml(name)}<br><strong>Email:</strong> ${escapeEmailHtml(email)}</p><p style="white-space:pre-wrap">${escapeEmailHtml(details || "No additional note.")}</p><p>Saved request: ${escapeEmailHtml(row.id)}</p>`, email);
    } catch {
      await db.from("audiobook_requests").update({ notification_status: "failed" }).eq("id", row.id);
      return reply({ saved: true, notified: false, id: row.id });
    }
    const { error } = await db.from("audiobook_requests").update({ notification_status: "sent" }).eq("id", row.id);
    // Never encourage another email when Gmail already delivered it.
    if (error) console.error("Audiobook notification status could not be updated", row.id);
    return reply({ saved: true, notified: true, id: row.id });
  } catch {
    return reply({ saved: false, error: "Your book request could not be saved. Please try again shortly." }, 503);
  }
});