import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ACCESS_GATE_ENABLED } from '@/utils/entryExperience';
import { hasValidGatePass, requestGateAccess } from '@/utils/gateAccess';
import GateKeypad from './GateKeypad';
import GatePortal from './GatePortal';
import MatrixRain from './MatrixRain';
import '@/styles/access-gate.css';

type Phase = 'checking' | 'locked' | 'verifying' | 'opening' | 'open';
const NOTICES = {
  denied: 'ACCESS DENIED',
  locked: 'TOO MANY ATTEMPTS · TRY AGAIN IN 15 MINUTES',
  offline: 'GATE UNREACHABLE · CHECK YOUR CONNECTION AND TRY AGAIN',
} as const;
const GATE_REASON = 'IF YOU ARE SEEING THIS GATE, AWT HAS INITIALIZED A GATE ✧ CURRENT REASON: SELF REFLECTION ✧ TIME SHIFT ✧ INITIAL PINGATE OF SELF PROTECTION ✧ ';

/** First-entry layer in front of the whole site; the code itself is checked on the server. */
export default function AccessGate({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>(ACCESS_GATE_ENABLED ? 'checking' : 'open');
  const [digits, setDigits] = useState('');
  const [notice, setNotice] = useState<keyof typeof NOTICES | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!ACCESS_GATE_ENABLED) return;
    let active = true;
    hasValidGatePass().then(valid => { if (active) setPhase(valid ? 'open' : 'locked'); });
    return () => { active = false; };
  }, []);

  const submit = useCallback(async (code: string) => {
    if (busy.current) return;
    busy.current = true;
    setPhase('verifying');
    const result = await requestGateAccess(code);
    busy.current = false;
    if (result === 'granted') {
      setPhase('opening');
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => setPhase('open'), calm ? 500 : 2300);
      return;
    }
    setNotice(result);
    setDigits('');
    setPhase('locked');
  }, []);

  const addDigit = useCallback((digit: string) => {
    if (busy.current) return;
    setNotice(null);
    setDigits(current => current.length >= 4 ? current : current + digit);
  }, []);
  const clear = useCallback(() => { setDigits(''); setNotice(null); }, []);
  const backspace = useCallback(() => { setDigits(current => current.slice(0, -1)); setNotice(null); }, []);

  useEffect(() => { if (digits.length === 4 && phase === 'locked') void submit(digits); }, [digits, phase, submit]);

  useEffect(() => {
    if (phase !== 'locked') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (/^\d$/.test(event.key)) addDigit(event.key);
      else if (event.key === 'Backspace') backspace();
      else if (event.key === 'Delete' || event.key === 'Escape') clear();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, addDigit, backspace, clear]);

  if (phase === 'open') return <>{children}</>;
  if (phase === 'checking') return <div className="awt-gate" aria-hidden="true" />;

  const granted = phase === 'opening';
  const status = granted ? 'ACCESS GRANTED' : phase === 'verifying' ? 'VERIFYING…' : notice ? NOTICES[notice] : '';
  return <main className="awt-gate" data-phase={phase} aria-label="AWT Productions Tool Access Gate">
    <MatrixRain />
    <GatePortal opening={granted} />
    <div className="awt-gate-stage">
      <section className="awt-gate-panel">
        <p className="awt-gate-brand">AWT PRODUCTIONS</p>
        <h1 className="awt-gate-title">TOOL ACCESS GATE</h1>
        <p className="awt-gate-tagline">BEYOND THE STARS. BEYOND THE CODE.</p>
        <p className="awt-gate-prompt" id="awt-gate-prompt">ENTER YOUR FOUR-DIGIT ACCESS CODE TO ENTER</p>
        <div className="awt-gate-digits" role="img" aria-label={`${digits.length} of 4 digits entered`} data-denied={notice === 'denied'}>
          {[0, 1, 2, 3].map(slot => <span key={slot} data-filled={slot < digits.length}>{slot < digits.length ? '✧' : ''}</span>)}
        </div>
        <p className="awt-gate-status" role="status" aria-live="assertive" data-tone={granted ? 'granted' : notice ? 'denied' : 'idle'}>{status}</p>
        <GateKeypad disabled={phase !== 'locked'} onDigit={addDigit} onClear={clear} onBackspace={backspace} />
      </section>
      <footer className="awt-gate-footer">
        <p className="awt-gate-authorized">✧ AUTHORIZED ACCESS ONLY ✧</p>
        <div className="awt-gate-ticker"><div><span>{GATE_REASON}</span><span aria-hidden="true">{GATE_REASON}</span></div></div>
      </footer>
    </div>
  </main>;
}
