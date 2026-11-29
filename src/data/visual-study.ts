// Visual → spec study #2: source is a REAL screenshot of a shipped UI, not a
// mockup we authored. Captured 2026-11-29 from GitHub's own repository list at
// https://github.com/aditya-fend?tab=repositories, first card in the list.
// Every number below came from `getComputedStyle` on that live DOM, not a guess.
//
// Image: /study/github-repo-card.png (640x180 crop of the 930x502 viewport shot,
// devicePixelRatio 1 — no scaling, no resample).

export const visualStudy = {
  source: {
    label: "GitHub — repository list card",
    url: "https://github.com/aditya-fend?tab=repositories",
    image: "/study/github-repo-card.png",
    captured: "2026-11-29",
    note: "Production UI, captured in Chrome at DPR 1. Values read from the live element's computed styles.",
  },
  observed: [
    { element: "Card row", property: "padding block", value: "24px / 24px" },
    { element: "Card row", property: "top border", value: "1px solid rgba(61,68,77,.7)" },
    { element: "Card row", property: "body font", value: "Mona Sans VF, 14px" },
    { element: "Repo name", property: "type", value: "20px / 600 / 30px line-height / #4493f8" },
    { element: "Public badge", property: "type", value: "12px / #9198a1 / radius 9999px" },
    { element: "Badge", property: "border + padding", value: "1px #3d444d / 6px inline" },
    { element: "Description", property: "type", value: "14px / #9198a1 / 21px line-height" },
    { element: "Name → description", property: "gap", value: "6px" },
    { element: "Language dot", property: "size + colour", value: "12px circle / #3178c6 (TypeScript)" },
    { element: "Language + Updated", property: "type", value: "12px / #9198a1" },
  ],
  target: [
    "One rule per row, hairline separator, no card shadow.",
    "Name is the only blue element; everything else is one neutral grey.",
    "Language dot carries the colour — the label stays neutral.",
    "Vertical rhythm: 24px row padding, 6px name→description, 20/30 name, 14/21 description.",
  ],
  decisions: [
    { choice: "1px rgba(61,68,77,.7) rule", why: "matches the observed separator without introducing a new token" },
    { choice: "20px/30px name, 14px/21px body", why: "the 1.5 line-height ratio is what makes the row breathe at 24px padding" },
    { choice: "colour on the 12px dot only", why: "keeps the language signal scannable without colouring the label" },
  ],
  rejected: [
    { option: "Elevated card with shadow", why: "the source uses a flat rule; a shadow would fake hierarchy it does not have" },
    { option: " coloured language label", why: "two coloured elements compete with the repo name" },
    { option: "8px grid everywhere", why: "the real gap is 6px; forcing 8px changes the measured rhythm" },
  ],
  criteria: [
    "Separator is exactly 1px and uses rgba(61,68,77,.7).",
    "Name is 20px/600 with 30px line-height; description is 14px with 21px line-height.",
    "Name→description gap is 6px.",
    "Language dot is a 12px circle; its text label stays neutral grey.",
    "Only one blue element per row: the repo name.",
  ],
  flow: {
    label: "IntentShield — intent → signed policy → enforced swap",
    steps: [
      { id: "01", title: "Draft intent", detail: "User types a plain-language intent. No chain call yet." },
      { id: "02", title: "Compile policy", detail: "Intent becomes a typed draft policy with explicit caps." },
      { id: "03", title: "Review", detail: "User reads the draft; nothing is signed until confirmed." },
      { id: "04", title: "EIP-712 sign", detail: "User signs the typed policy with the connected wallet." },
      { id: "05", title: "L1 off-chain check", detail: "Incoming swap compared against the signed caps." },
      { id: "06", title: "Decision", detail: "Within cap → on-chain call. Over cap → rejected before execution." },
    ],
    branches: [
      { from: "03", to: "01", label: "edit intent" },
      { from: "05", to: "06", label: "within / over cap" },
    ],
  },
} as const;
