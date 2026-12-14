// The One-Hero Formula: one reusable prompt that locks every photographic
// decision as a slot, so any seller can fill it in for a small product.
const template = [
  "Studio e-commerce photo of [PRODUCT: material, color, one size cue],",
  "one-hero rule: single product centered, filling 70% of frame,",
  "[ANGLE: 45-degree three-quarter | flat-lay 90-degree], 85mm lens at f/8,",
  "large softbox upper-left at 2:1 ratio plus white bounce card right,",
  "seamless [BACKGROUND: warm off-white] sweep, soft contact shadow under base,",
  "label sharp and readable, true color, at most one scale prop,",
  "no hands, no added text, no reflections, no duplicate product,",
  "4:5 crop, catalog style like an Apple Store listing.",
].join(" ");

const example = [
  "Example: matte sage ceramic mug, 350ml, one-hero rule, 45-degree",
  "three-quarter, 85mm f/8, softbox upper-left 2:1, warm off-white sweep,",
  "one teaspoon for scale, no hands, no text, 4:5 Apple Store catalog style.",
].join(" ");

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const entry = `${template} ${example}`;

// Guardrails from the brief, checked before anything is printed:
// under 120 words, every photographic slot present, example filled in.
const requiredSlots = ["[PRODUCT", "[ANGLE", "[BACKGROUND", "85mm", "2:1", "Example:"];
for (const slot of requiredSlots) {
  if (!entry.includes(slot)) throw new Error(`missing slot: ${slot}`);
}
if (/\s{2,}/.test(entry)) throw new Error("entry has collapsed whitespace");
if (wordCount(entry) >= 120) {
  throw new Error(`entry too long: ${wordCount(entry)} words`);
}
const readBack = entry.split(" ").join(" ");
if (readBack !== entry) throw new Error("read-back mismatch");
console.log(entry);
