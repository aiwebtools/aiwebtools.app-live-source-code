import { useRef, useState } from "react";
import { BookPlus, CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { friendlyServiceError } from "@/utils/serviceNotice";
import { COMPANY_IDENTITY } from "@/data/companyIdentity";

export default function AudiobookRequestForm() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [consent, setConsent] = useState(false);
  const [result, setResult] = useState<{ id: string; notified: boolean } | null>(null);
  const payload = useRef<Record<string, unknown> | null>(null);
  const send = async (body: Record<string, unknown>) => {
    setBusy(true); setNotice("");
    try {
      const { data, error } = await supabase.functions.invoke("request-audiobook", { body });
      if (error) {
        let message = "Your book request could not be saved. Please try again shortly.";
        if (error.context instanceof Response) {
          const response = await error.context.json().catch(() => null);
          message = response?.error || response?.message || message;
        }
        throw new Error(message);
      }
      if (!data?.saved || !data.id) throw new Error(data?.error || "Your request could not be saved.");
      setResult({ id: data.id, notified: data.notified === true });
    } catch (error) {
      setNotice(friendlyServiceError(error instanceof Error ? error.message : null, "Your request could not be saved."));
    } finally { setBusy(false); }
  };
  if (result) return <div className="space-y-4 py-3" aria-live="polite">
    <CheckCircle2 className="h-8 w-8 text-primary" />
    <h3 className="text-lg font-semibold text-foreground">Your book request is saved.</h3>
    <p className="text-sm text-muted-foreground">{result.notified ? "AWT Productions has been emailed your request." : "The email could not be delivered yet. Your saved request is safe."}</p>
    <p className="break-all text-xs text-muted-foreground">Reference: {result.id}</p>
    {!result.notified && <Button variant="outline" disabled={busy} onClick={() => { if (payload.current) void send(payload.current); }}><Mail />{busy ? "Sending…" : "Retry email"}</Button>}
    {notice && <p role="alert" className="text-sm text-destructive">{notice}</p>}
    <Button variant="outline" onClick={() => { payload.current = null; setResult(null); setConsent(false); setNotice(""); }}>Request another book</Button>
  </div>;
  return <form className="space-y-4 pb-2" onSubmit={event => {
    event.preventDefault();
    if (busy || !consent) return;
    const fields = new FormData(event.currentTarget);
    const values = { name: fields.get("name"), email: fields.get("email"), bookTitle: fields.get("bookTitle"), details: fields.get("details") || "", website: fields.get("website") || "", consent: true };
    const unchanged = payload.current && Object.entries(values).every(([key, value]) => payload.current?.[key] === value);
    const body = { requestKey: unchanged ? payload.current?.requestKey : crypto.randomUUID(), ...values };
    payload.current = body;
    void send(body);
  }}>
    <div><h3 className="text-lg font-semibold text-foreground">Request an audiobook</h3><p className="mt-1 text-xs text-muted-foreground">{COMPANY_IDENTITY.disclosure}</p></div>
    <div className="space-y-2"><Label htmlFor="book-request-title">Book title</Label><Input id="book-request-title" name="bookTitle" required minLength={2} maxLength={300} autoComplete="off" /></div>
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label htmlFor="book-request-name">Your name</Label><Input id="book-request-name" name="name" required minLength={2} maxLength={100} autoComplete="name" /></div>
      <div className="space-y-2"><Label htmlFor="book-request-email">Email</Label><Input id="book-request-email" name="email" type="email" required maxLength={254} autoComplete="email" /></div>
    </div>
    <div className="space-y-2"><Label htmlFor="book-request-note">Author or additional details <span className="text-muted-foreground">(optional)</span></Label><Textarea id="book-request-note" name="details" maxLength={3000} rows={3} /></div>
    <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
    <div className="flex items-start gap-3"><Checkbox id="book-request-consent" checked={consent} onCheckedChange={checked => setConsent(checked === true)} className="mt-0.5 h-5 w-5 shrink-0" /><Label htmlFor="book-request-consent" className="text-sm font-normal leading-relaxed">AWT Productions may contact me about this request. My details will not be published.</Label></div>
    {notice && <p role="alert" className="text-sm text-destructive">{notice}</p>}
    <Button type="submit" disabled={busy || !consent} className="min-h-11 w-full">{busy ? <Loader2 className="animate-spin" /> : <BookPlus />}{busy ? "Saving request…" : "Send book request"}</Button>
  </form>;
}