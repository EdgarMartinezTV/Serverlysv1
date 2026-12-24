/**
 * The name engine behind /domain-name-generator. Pure, deterministic and
 * client-side: the same keywords always give the same list, no AI service,
 * nothing leaves the browser until someone checks a name.
 *
 * Patterns: prefix (getX), suffix (Xly, Xhub), compound (X + a short word),
 * rhyme (X + a word that rhymes with it), blend (two keywords, overlapping
 * where they share letters, and/n joins) and brandable twists (vowel drops, -o/-a endings).
 */

export type Pattern = "prefix" | "suffix" | "compound" | "rhyme" | "blend" | "brandable";
export type Idea = { name: string; pattern: Pattern };

export const PATTERN_LABEL: Record<Pattern, string> = {
  prefix: "Prefix",
  suffix: "Suffix",
  compound: "Compound",
  rhyme: "Rhyme",
  blend: "Two words",
  brandable: "Brandable",
};

const PREFIXES = ["get", "try", "go", "my", "the", "hey", "join", "use", "meet", "hello", "we", "true", "pure", "smart", "bright", "top"];
const SUFFIXES = ["hq", "hub", "ly", "ify", "app", "lab", "labs", "co", "works", "base", "kit", "spot", "nest", "studio", "pro", "now", "zone", "craft", "wise", "able", "io", "verse", "point", "box", "sy"];
const COMPOUNDS = [
  "cloud", "path", "bloom", "forge", "mint", "spark", "wave", "peak", "stack", "leaf", "pilot", "nova", "scale", "flow", "loop",
  "nest", "field", "ridge", "harbor", "rise", "line", "craft", "dock", "port", "gate", "mark", "light", "stone", "river", "grove",
  "bridge", "north", "true", "bold", "swift", "keen", "clear", "fresh", "prime", "bay",
];
/** Short, common words for the rhyme pattern. */
const RHYME_WORDS = [
  "bay", "day", "way", "play", "ray", "sway", "jet", "net", "set", "bet", "fit", "hit", "kit", "lit", "bit", "pop", "shop", "top", "hop",
  "drop", "hub", "pub", "club", "fox", "box", "rocks", "lane", "plane", "main", "rain", "lab", "tab", "grab", "cab", "nest", "best",
  "quest", "zest", "west", "bee", "tree", "free", "key", "sea", "glow", "flow", "go", "show", "grow", "snow", "ink", "link", "think",
  "sync", "pink", "yard", "card", "guard", "star", "bar", "car", "spark", "mark", "park", "bright", "light", "night", "kite", "bite",
  "site", "loop", "hoop", "scoop", "coop", "bloom", "room", "zoom", "dash", "cash", "flash", "dash", "wave", "cave", "brave", "pine",
  "line", "shine", "fine", "nine", "tide", "ride", "side", "glide", "bean", "green", "lean", "seen", "bolt", "volt", "peak", "creek",
  "beam", "dream", "team", "stream", "spot", "dot", "lot", "knot", "craft", "draft", "raft", "hive", "five", "drive", "thrive",
];

const VOWEL = /[aeiouy]/;

/** Lowercase a-z0-9 words, at most three, each 2–20 characters. */
export function keywords(raw: string): string[] {
  return raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2 && w.length <= 20)
    .slice(0, 3);
}

/** The ending that decides a rhyme: last vowel group and what follows it (silent e kept). */
function rime(w: string): string {
  const m = /[aeiouy]+[^aeiouy]*e?$/.exec(w.replace(/e$/, "")) ?? /[aeiouy]+[^aeiouy]*$/.exec(w);
  return m ? m[0] : w.slice(-2);
}

/** Join two parts, merging a shared letter at the seam (cloud + duck → clouduck). */
function join(a: string, b: string): string {
  if (a.endsWith(b[0]) && a.length > 2) return a + b.slice(1);
  return a + b;
}

/** Suffix joining: a final vowel gives way to -ly/-ify/-sy (bakery → bakerly); "" means skip. */
function suffix(word: string, s: string): string {
  if ((s === "ly" || s === "ify" || s === "sy") && /[aeiouy]$/.test(word)) return word.replace(/[aeiouy]$/, "") + s;
  if (s === "able" && /[aeiouy]$/.test(word)) return /e$/.test(word) ? word.slice(0, -1) + s : "";
  return join(word, s);
}

function brandables(w: string): string[] {
  const out: string[] = [];
  // Drop the last vowel before a final consonant (flicker → flickr).
  const drop = w.replace(/([^aeiou])e([rnl])$/, "$1$2");
  if (drop !== w) out.push(drop);
  const noVowels = w[0] + w.slice(1).replace(/[aeiou]/g, "");
  if (noVowels.length >= 3 && noVowels !== w && noVowels.length >= w.length - 3) out.push(noVowels);
  const stem = w.replace(/[aeiouy]+$/, "");
  if (stem.length >= 2) {
    out.push(`${stem}o`, `${stem}a`, `${stem}io`, `${stem}ly`, `${stem}era`, `${stem}ova`);
  }
  if (!/[aeiouy]$/.test(w)) out.push(`${w}r`, `${w}y`);
  return out;
}

export function generate(raw: string): Idea[] {
  const words = keywords(raw);
  if (!words.length) return [];
  const [a, b, c] = words;
  const base = words.join("");
  const ideas: Idea[] = [];
  const push = (name: string, pattern: Pattern) => ideas.push({ name, pattern });

  for (const p of PREFIXES) push(p + base, "prefix");
  for (const s of SUFFIXES) push(suffix(base, s), "suffix");
  for (const cw of COMPOUNDS) {
    push(join(base, cw), "compound");
    push(join(cw, base), "compound");
  }
  const r = rime(a);
  for (const rw of RHYME_WORDS) {
    if (rw !== a && rime(rw) === r) {
      push(join(a, rw), "rhyme");
      push(join(rw, a), "rhyme");
    }
  }
  if (b) {
    push(join(b, a), "blend");
    push(`${a}and${b}`, "blend");
    push(`${a}n${b}`, "blend");
    if (c) push(c + a + b, "blend");
  }
  for (const w of brandables(base)) push(w, "brandable");

  const seen = new Set<string>();
  return ideas.filter(({ name }) => {
    const ok =
      name.length >= 3 &&
      name.length <= 24 &&
      /^[a-z0-9]+$/.test(name) &&
      VOWEL.test(name) &&
      !/(.)\1\1/.test(name) &&
      !seen.has(name);
    if (ok) seen.add(name);
    return ok;
  });
}
