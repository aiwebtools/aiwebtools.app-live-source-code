// Entry pass for the AWT Productions Tool Access Gate.
// The access code is checked only by the `access-gate` server function, which answers a correct
// code with a signed, expiring pass. This file holds the public half of that signature, which can
// verify a pass but never create one, so editing browser storage cannot open the gate.
export const GATE_PASS_KEY = 'awt-gate-pass-v2';
const GATE_PUBLIC_KEY = 'BFx8RF-1ixfEra3uYwOVkqoc36WH3I_CnvOYeh5flZMomnC0yQvRzU2m5NFw3DmUUAaxyHEU0EtnRBFA1-iQpDs';
const GATE_ENDPOINT = `${import.meta.env?.VITE_SUPABASE_URL ?? ''}/functions/v1/access-gate`;
const GATE_API_KEY = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ?? '';

type ReadStore = Pick<Storage, 'getItem'>;
type WriteStore = Pick<Storage, 'setItem'>;
type ClearStore = Pick<Storage, 'removeItem'>;
export type GateAttempt = 'granted' | 'denied' | 'locked' | 'offline';

const fromBase64Url = (value: string) => Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0));

/** Splits a stored pass and rejects malformed or expired ones before any signature work. */
export function parsePass(pass: string | null, now = Date.now()): { expires: number; signature: string } | null {
  const match = /^(\d{13})\.([A-Za-z0-9_-]{86})$/.exec(pass || '');
  if (!match) return null;
  const expires = Number(match[1]);
  return expires > now ? { expires, signature: match[2] } : null;
}

export async function verifyPass(pass: string | null, now = Date.now()): Promise<boolean> {
  const parsed = parsePass(pass, now);
  if (!parsed) return false;
  try {
    const key = await crypto.subtle.importKey('raw', fromBase64Url(GATE_PUBLIC_KEY), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key, fromBase64Url(parsed.signature), new TextEncoder().encode(`awt-gate-v1:${parsed.expires}`));
  } catch { return false; }
}

export function readPass(stores: ReadStore[]): string | null {
  for (const store of stores) { try { const value = store.getItem(GATE_PASS_KEY); if (value) return value; } catch { /* try the backup store */ } }
  return null;
}
export function storePass(pass: string, stores: WriteStore[]): void {
  for (const store of stores) { try { store.setItem(GATE_PASS_KEY, pass); } catch { /* the other store is still attempted */ } }
}
export function clearPass(stores: ClearStore[]): void {
  for (const store of stores) { try { store.removeItem(GATE_PASS_KEY); } catch { /* nothing saved there */ } }
}

const browserStores = (): Storage[] => {
  const stores: Storage[] = [];
  for (const kind of ['localStorage', 'sessionStorage'] as const) { try { stores.push(window[kind]); } catch { /* blocked storage */ } }
  return stores;
};
export const hasValidGatePass = () => verifyPass(readPass(browserStores()));

/** Sends the four digits to the server; only a pass the server signed is kept. */
export async function requestGateAccess(code: string): Promise<GateAttempt> {
  try {
    const response = await fetch(GATE_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: GATE_API_KEY }, body: JSON.stringify({ code }) });
    if (response.status === 429) return 'locked';
    if (!response.ok) return 'offline';
    const result = await response.json();
    if (!result?.granted) return 'denied';
    if (!(await verifyPass(result.pass))) return 'offline';
    storePass(result.pass, browserStores());
    return 'granted';
  } catch { return 'offline'; }
}

/** Re-locks this device: the code is required again on the next load. */
export function lockGate(): void {
  clearPass(browserStores());
  window.location.assign('/');
}
