// A short design decision record for this portfolio.
// Values are the actual tokens in src/app/globals.css and next/font imports.

export const designStudy = {
  title: "Carbon, bone, acid — one system",
  summary:
    "The entire site runs on three voices: a near-black ground, warm off-white text, and a single acid accent. Every choice below is visible in the shipped CSS, not a moodboard.",
  decisions: [
    {
      label: "Type",
      choice: "Bricolage Grotesque for display, Instrument Sans for body, JetBrains Mono for labels and data.",
      reason:
        "One expressive face for hierarchy, one quiet face for reading, one fixed-width face for technical labels. Three roles, no fourth font.",
    },
    {
      label: "Grid",
      choice: "12-column layout at lg, 8px spacing rhythm, max-width wrap.",
      reason:
        "A 12-column grid gives reliable editorial breaks; 8px rhythm keeps dense technical content aligned without per-section tweaks.",
    },
    {
      label: "Color",
      choice: "#07070a ground, #f2efe6 text, #d9ff4a signal. Project accents appear only on their own cards.",
      reason:
        "A dark ground makes one accent do all the emphasis work. Per-project accents stay local so the page never fragments into five palettes.",
    },
    {
      label: "Motion",
      choice: "CSS-only reveal, cubic-bezier(0.16, 1, 0.3, 1). No motion library.",
      reason:
        "Entrance and hover states are pure CSS. Under prefers-reduced-motion the content stays visible — motion is enhancement, never a dependency.",
    },
  ],
  rejected: [
    "A second accent color — it competes with the signal accent and dilutes hierarchy.",
    "A card grid with heavy borders and shadows — flat hairlines keep the focus on content.",
    "A component library skin — custom tokens make the site itself the UI-engineering sample.",
  ],
  tokens: [
    { name: "--bg", value: "#07070a" },
    { name: "--ink", value: "#f2efe6" },
    { name: "--signal", value: "#d9ff4a" },
    { name: "--ease-out", value: "cubic-bezier(0.16, 1, 0.3, 1)" },
  ],
} as const;
