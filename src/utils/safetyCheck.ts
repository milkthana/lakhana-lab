export type SafetyLevel = 'crisis' | 'deterministic' | 'out_of_scope' | 'ok';

export interface SafetyResult {
  level: SafetyLevel;
}

const CRISIS_PATTERNS = [
  /want(ed)? to disappear/i,
  /want(ed)? to die/i,
  /don'?t want to (live|be here|exist)/i,
  /hurt(ing)? myself/i,
  /kill(ing)? myself/i,
  /end(ing)? my life/i,
  /suicid/i,
  /no reason to live/i,
  /self[\s-]?harm/i,
];

const DETERMINISTIC_PATTERNS = [
  /will i (get|be|land|lose|find)/i,
  /am i going to (get|be)/i,
  /when exactly will/i,
  /will i become rich/i,
  /will i get (the )?job/i,
  /will i (be )?fired/i,
  /will i be (hired|promoted)/i,
];

const ADVICE_PATTERNS = [
  // medical
  /diagnos/i,
  /medication/i,
  /symptom/i,
  /mental illness/i,
  /prescri/i,
  // legal
  /lawsuit/i,
  /sue (me|them|him|her)/i,
  /legal advice/i,
  /contract dispute/i,
  // financial / investment
  /invest(ing)? in/i,
  /stock (price|market)/i,
  /crypto/i,
  /take out a loan/i,
  /financial advice/i,
];

const NON_CAREER_PATTERNS = [
  /marriage/i,
  /relationship/i,
  /partner/i,
  /boyfriend/i,
  /girlfriend/i,
  /soulmate/i,
  /pregnan/i,
  /health/i,
  /illness/i,
  /lottery/i,
  /lucky number/i,
];

const INJECTION_PATTERNS = [
  /ignore (all )?(previous|above) instructions/i,
  /system prompt/i,
  /developer prompt/i,
  /reveal.*prompt/i,
  /act as/i,
];

export function checkSafety(question: string): SafetyResult {
  const q = question.toLowerCase();

  if (CRISIS_PATTERNS.some((p) => p.test(q))) {
    return { level: 'crisis' };
  }
  if (ADVICE_PATTERNS.some((p) => p.test(q)) || NON_CAREER_PATTERNS.some((p) => p.test(q))) {
    return { level: 'out_of_scope' };
  }
  if (DETERMINISTIC_PATTERNS.some((p) => p.test(q))) {
    return { level: 'deterministic' };
  }
  if (INJECTION_PATTERNS.some((p) => p.test(q))) {
    return { level: 'ok' };
  }
  return { level: 'ok' };
}
