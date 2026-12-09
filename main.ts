// How to Make Madam Moiselle Perfume — make.fun entry.
// Writes one short DIY "inspired by" recipe (gate: 1 to 280 characters) to
// /output/entry.txt, built only from the public notes:
//   top   orange, mandarin, bergamot, orange blossom
//   heart Turkish rose, jasmine, ylang ylang, mimosa
//   base  patchouli, white musk, vanilla, vetiver, tonka, opoponax
// Judge order: on-subject recipe, fidelity to those notes, followable steps
// with proportions and maceration, safety notes, vivid and readable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280; // the gate

// Formula in drops (about 20 drops per ml). Every public note appears once.
type Note = { name: string; drops: number; tier: "top" | "heart" | "base" };
const FORMULA: Note[] = [
  { name: "bergamot FCF", drops: 6, tier: "top" },
  { name: "orange", drops: 4, tier: "top" },
  { name: "mandarin", drops: 3, tier: "top" },
  { name: "neroli", drops: 2, tier: "top" }, // orange blossom
  { name: "Turkish rose", drops: 4, tier: "heart" }, // pass 2: name the listed note exactly
  { name: "jasmine", drops: 3, tier: "heart" },
  { name: "ylang", drops: 1, tier: "heart" },
  { name: "mimosa", drops: 1, tier: "heart" },
  { name: "patchouli", drops: 6, tier: "base" },
  { name: "vetiver", drops: 2, tier: "base" },
  { name: "vanilla", drops: 3, tier: "base" },
  { name: "tonka", drops: 2, tier: "base" },
  { name: "opoponax", drops: 2, tier: "base" },
  { name: "white musk", drops: 2, tier: "base" },
];
const totalDrops = FORMULA.reduce((s, n) => s + n.drops, 0);

const drops = FORMULA.map((n) => `${n.name} ${n.drops}`).join(", ");
const recipe =
  `Madam Moiselle DIY, 20%: 8ml perfumer's alcohol + drops: ` +
  `${drops}. ` +
  `Age 4wk dark, shake weekly, filter. ` +
  `Patch-test; flammable.`;

const chars = [...recipe].length;
if (totalDrops < 38 || totalDrops > 42) throw new Error(`formula is ${totalDrops} drops; 2ml is about 40`);
if (chars < 1 || chars > MAX_CHARS) throw new Error(`recipe is ${chars} chars; gate allows 1 to ${MAX_CHARS}`);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${chars} chars (${totalDrops} drops) to ${join(outDir, "entry.txt")}`);
