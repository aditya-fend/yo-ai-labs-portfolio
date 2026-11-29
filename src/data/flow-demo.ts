// Local simulation of IntentShield's three-step signing flow.
//
// Everything here is pure and runs in the browser only — no wallet, no
// backend, no network request. Exported for testing.

export type FlowStep = { id: string; title: string; hint: string };

export type FlowCopy = {
  title: string;
  note: string;
  intentLabel: string;
  intentHelp: string;
  capLabel: string;
  capHelp: string;
  expiryLabel: string;
  expiryHelp: string;
  simulate: string;
  reviewIntent: string;
  reviewCap: string;
  reviewExpiry: string;
  simTitle: string;
  simNote: string;
  signing: string;
  signAgain: string;
  receiptId: string;
};

export const flowSteps: readonly FlowStep[] = [
  {
    id: "intent",
    title: "Intent",
    hint: "Describe what you want to sign in plain language.",
  },
  {
    id: "policy",
    title: "Policy",
    hint: "Set a spending cap and expiry for the instruction.",
  },
  {
    id: "review",
    title: "Review",
    hint: "Confirm the values and sign locally.",
  },
] as const;

// Fixed expiry options used by the policy step.
export const ALLOWED_EXPIRIES = ["1 hour", "1 day", "7 days", "30 days"] as const;

export type FlowExpiry = (typeof ALLOWED_EXPIRIES)[number];

export const flowCopy: FlowCopy = {
  title: "IntentShield signing flow",
  note: "Local simulation only — no wallet, no backend, no network request.",
  intentLabel: "Intent",
  intentHelp:
    "Plain-language instruction, at least 12 characters and containing at least one number.",
  capLabel: "Spending cap",
  capHelp: "Finite number greater than 0 (demo limit: 1000).",
  expiryLabel: "Expiry",
  expiryHelp: "Choose from the allowed set.",
  simulate: "Confirm and sign",
  reviewIntent: "Instruction",
  reviewCap: "Cap",
  reviewExpiry: "Expires",
  simTitle: "Sign locally",
  simNote: "No wallet, no backend — this runs in the browser only.",
  signing: "Signing…",
  signAgain: "Run again",
  receiptId: "Receipt",
};

export function validateIntent(text: string): string | null {
  const trimmed = (text ?? "").trim();
  if (trimmed.length === 0) return "Enter an intent.";
  if (trimmed.length < 12)
    return "Intent must be at least 12 characters long.";
  if (!/\d/.test(trimmed)) return "Intent must contain at least one number.";
  return null;
}

export function validatePolicy(
  cap: string,
  expiry: string,
): { cap?: string; expiry?: string } {
  const errors: { cap?: string; expiry?: string } = {};
  const parsed = Number(cap);
  if (!cap || cap.trim() === "" || !Number.isFinite(parsed)) {
    errors.cap = "Cap must be a finite number.";
  } else if (parsed <= 0) {
    errors.cap = "Cap must be greater than 0.";
  } else if (parsed > 1000) {
    errors.cap = "Cap must not exceed 1000 in this demo.";
  }
  if (!ALLOWED_EXPIRIES.includes(expiry as FlowExpiry)) {
    errors.expiry = "Choose one of the allowed expiry options.";
  }
  return errors;
}

export type SignResult =
  | { ok: true; id: string }
  | { ok: false; reason: string };

function makeId(intent: string, cap: number): string {
  let hash = 0;
  const input = `${intent}|${cap}`;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(6, "0").slice(0, 6);
  return `SIM-${hex.toUpperCase()}`;
}

export function simulateSign(
  intent: string,
  cap: number,
): Promise<SignResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (cap > 1000) {
        resolve({
          ok: false,
          reason: `Cap ${cap} exceeds the 1000 demo limit.`,
        });
        return;
      }
      resolve({ ok: true, id: makeId(intent, cap) });
    }, 600);
  });
}
