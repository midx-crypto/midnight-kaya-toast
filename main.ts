// Midnight Kaya Toast — entry for make.fun's The Midnight Toast Recipe Contest.
// One slice of bread, four pantry ingredients, five minutes. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Midnight Kaya Toast

One thick slice of white bread, toasted until golden and crackling at the edges. Spread 1 tbsp kaya, coconut-egg jam, edge to edge, then lay a cold slab of salted butter on top so it melts in slow ribbons. Crack a soft-boiled egg into a small bowl, its yolk runny, season with a pinch of white pepper, and dip each bite. Sweet, salty, silky: a kopitiam supper at 2 a.m., ready in minutes.`;

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
