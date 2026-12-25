import { Delete } from 'lucide-react';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

type Props = { disabled: boolean; onDigit: (digit: string) => void; onClear: () => void; onBackspace: () => void };

/** Touch and keyboard friendly numeric keypad: 0–9, CLEAR and BACKSPACE. */
export default function GateKeypad({ disabled, onDigit, onClear, onBackspace }: Props) {
  return <div className="awt-gate-keypad" role="group" aria-label="Access code keypad">
    {DIGITS.map(digit => <button key={digit} type="button" disabled={disabled} className="awt-gate-key" onClick={() => onDigit(digit)}>{digit}</button>)}
    <button type="button" disabled={disabled} className="awt-gate-key awt-gate-key-action" onClick={onClear}>CLEAR</button>
    <button type="button" disabled={disabled} className="awt-gate-key" onClick={() => onDigit('0')}>0</button>
    <button type="button" disabled={disabled} className="awt-gate-key awt-gate-key-action" aria-label="Backspace" onClick={onBackspace}><Delete aria-hidden="true" className="h-5 w-5" /></button>
  </div>;
}
