// Spelling help for invoices and receipts. `tidyText` fixes clear typing slips
// ("malll", double spaces, ALL CAPS). `suggestFixes` only proposes: the user taps to accept.

const PLACES = [
  "Lagos", "Ibadan", "Abeokuta", "Osogbo", "Ilorin", "Akure", "Ekiti", "Ado-Ekiti", "Abuja", "Ogbomoso", "Oyo", "Ogun",
  "Osun", "Ondo", "Kwara", "Benin", "Ile-Ife", "Ilesa", "Ikirun", "Ijebu-Ode", "Sagamu", "Moniya", "Bodija", "Challenge",
  "Dugbe", "Mokola", "Akobo", "Iwo", "Apata", "Oluyole", "Jericho", "Agodi", "Gbagada", "Ikeja", "Lekki", "Ikoyi", "Ajah",
  "Surulere", "Yaba", "Maryland", "Ogba", "Alausa", "Allen", "Festac", "Apapa", "Oshodi", "Ikorodu", "Magodo", "Ojodu",
  "Berger", "Victoria", "Island", "Nigeria", "Brent", "Protea", "Murtala", "Muhammed",
];
const CARS = ["Toyota", "Prado", "Camry", "Corolla", "Hummer", "Hiace"];
const WORDS = [
  "airport", "international", "domestic", "pickup", "drop-off", "luggage", "suitcase", "return", "service", "wedding",
  "driver", "hotel", "phase", "estate", "house", "beside", "opposite", "street", "transport", "transfer", "vehicle",
  "chauffeur", "corporate", "funeral", "burial", "conference", "deposit", "balance", "payment", "receipt", "invoice",
  "continue", "journey", "waiting", "rental", "reservation", "mall", "plaza", "church", "university", "hospital", "state",
  "receive", "accommodate", "separate", "vehicles", "Friday", "Saturday", "Sunday", "January", "February", "December",
];

const PROPER = new Map([...PLACES, ...CARS].map((word) => [word.toLowerCase(), word]));
const KNOWN = new Map([...PROPER, ...WORDS.map((word) => [word.toLowerCase(), word] as const)]);
const ACRONYMS = new Set(["MMIA", "MMA", "GRA", "VI", "SUV", "UI", "LASU", "OAU", "FCT", "NNPC", "UCH", "AC", "RC", "VIP"]);
const WORD = /[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*/gu;

const basicTidy = (text: string) =>
  text
    .normalize("NFC")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n ?/g, "\n")
    .replace(/ +([,.;:!?])/g, "$1")
    .replace(/,(?=\p{L})/gu, ", ")
    // No English word or local place name has the same letter three times in a row.
    .replace(/(\p{L})\1{2,}/giu, "$1$1")
    .trim();

// ALL CAPS becomes title case, so an unknown place name keeps its capital letter.
const SMALL_WORDS = new Set(["a", "an", "and", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "via", "with"]);
const titleCase = (word: string) => {
  const lower = word.toLowerCase();
  return SMALL_WORDS.has(lower) ? lower : lower[0].toUpperCase() + lower.slice(1);
};

export const tidyText = (text: string) => {
  let out = basicTidy(text);
  const letters = out.match(/\p{L}/gu) ?? [];
  const shouting = letters.length > 6 && out === out.toUpperCase();
  out = out.replace(WORD, (word) => {
    if (ACRONYMS.has(word.toUpperCase()) && word === word.toUpperCase()) return word;
    return PROPER.get(word.toLowerCase()) ?? (shouting ? titleCase(word) : word);
  });
  out = out.replace(/\bBrent mall\b/g, "Brent Mall");
  return out.replace(/(^|\n)(\p{Ll})/gu, (_, start, letter) => start + letter.toUpperCase());
};

// Names stay as typed (they can be acronyms). Only a fully lowercase name gets capitals.
export const tidyName = (text: string) => {
  const out = basicTidy(text);
  return out === out.toLowerCase() ? out.replace(/(^|[\s-])(\p{L})/gu, (_, gap, letter) => gap + letter.toUpperCase()) : out;
};

const distance = (a: string, b: string) => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
};

export type Fix = { from: string; to: string };

// "hotels", "returned" and "waited" are not mistakes.
const isVariant = (word: string) =>
  WORDS.some((known) => {
    const stem = known.toLowerCase().replace(/(e|ing)$/, "");
    return word.startsWith(stem) && /^(e|es|s|ed|er|ers|ing|al|als)$/.test(word.slice(stem.length));
  });

export const suggestFixes = (text: string): Fix[] => {
  const fixes = new Map<string, Fix>();
  for (const word of text.match(WORD) ?? []) {
    const lower = word.toLowerCase();
    if (lower.length < 5 || KNOWN.has(lower) || fixes.has(word) || isVariant(lower)) continue;
    let best: { display: string; distance: number } | undefined;
    for (const [known, display] of KNOWN) {
      if (known.length < 5) continue;
      const d = distance(lower, known);
      if (d <= (known.length >= 8 ? 2 : 1) && d < (best?.distance ?? 3)) best = { display, distance: d };
    }
    if (best) {
      const capital = word[0] !== lower[0];
      const { display } = best;
      fixes.set(word, { from: word, to: capital ? display[0].toUpperCase() + display.slice(1) : display });
    }
  }
  return [...fixes.values()];
};
