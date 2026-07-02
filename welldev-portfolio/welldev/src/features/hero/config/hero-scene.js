export const heroScene = {
  codeWindow: {
    filename: "hero.tsx",
    lines: [
      { indent: 0, tokens: [{ text: "const", tone: "keyword" },{ text: " hero ", tone: "ident" },{ text: "= ", tone: "punct" },{ text: "create", tone: "func" },{ text: "({", tone: "punct" }] },
      { indent: 1, tokens: [{ text: "craft", tone: "prop" },{ text: ": ", tone: "punct" },{ text: "'premium'", tone: "string" },{ text: ",", tone: "punct" }] },
      { indent: 1, tokens: [{ text: "ship", tone: "prop" },{ text: ": ", tone: "punct" },{ text: "'fast'", tone: "string" },{ text: ",", tone: "punct" }] },
      { indent: 1, tokens: [{ text: "delight", tone: "prop" },{ text: ": ", tone: "punct" },{ text: "true", tone: "bool" }] },
      { indent: 0, tokens: [{ text: "})", tone: "punct" }] },
    ],
  },
  metrics: { label: "Lighthouse", value: "100" },
  floatChips: ["React", "TypeScript", "Three.js"],
};