import type { Product } from './types';

/**
 * Model comparison for the collection pages. Spec labels in the catalog were typed by hand over the years
 * ("Rated Power", "Power handling", "RMS Power", "Power rating"…), so each column lists the labels it accepts in
 * order of preference and takes the first row that matches. A value is shown as written, only tidied and shortened.
 */

export type CompareColumn = { key: string; label: string };
export type CompareRow = { product: Product; cells: Record<string, string | null> };
export type CompareTable = { columns: CompareColumn[]; rows: CompareRow[] };

type Rows = [string, string][];

/** "Rated Power (W):" → "rated power (w)". */
const norm = (label: string) =>
  label
    .toLowerCase()
    .replace(/[:：]\s*$/, '')
    .replace(/\s+/g, ' ')
    .trim();

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };

/** Tidy a spec value: entities, full-width colons, long parentheses ("(continuous pink noise, 100 hours)"), length. */
export function tidy(value: string, max = 42): string {
  let text = value
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, name: string) => ENTITIES[name])
    .replace(/：/g, ': ')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/\s*\/\s*Peak Power:\s*/i, ' / peak ')
    .replace(/\(\s*AES\s*\)/gi, '(AES)')
    .replace(/\s*\([^)]{16,}\)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length > max) {
    const cut = text.slice(0, max - 1);
    const space = cut.lastIndexOf(' ');
    text = `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;/–-]+$/, '')}…`;
  }
  return text;
}

const rowsOf = (product: Product): Rows =>
  product.specs.flatMap((section) => section.rows.filter((row) => row.length >= 2 && row[1]?.trim()).map((row) => [norm(row[0]), row[1]] as [string, string]));

/** First row whose label matches one of the patterns, in pattern order. */
function pick(rows: Rows, patterns: RegExp[], skip?: RegExp): [string, string] | null {
  for (const pattern of patterns) {
    const row = rows.find(([label]) => pattern.test(label) && !(skip && skip.test(label)));
    if (row) return row;
  }
  return null;
}

function power(rows: Rows): string | null {
  const row = pick(
    rows,
    [/^rated power(?! output)/, /^power rating/, /^power handling/, /^rms power/, /^power$/, /^70v taps/, /^max(imum)? power/],
    /output|voltage/,
  );
  if (row) return tidy(row[1]);
  // Active speakers list the built-in amplifier per way: "LF: 350 W RMS", "HF: 50 W RMS".
  const amps = rows.filter(([label]) => label === 'amplifier power').map(([, value]) => value.replace(/\s*RMS/i, ''));
  return amps.length ? tidy(`${amps.join(' + ')} (amp)`) : null;
}

function coverage(rows: Rows): string | null {
  const h = rows.find(([label]) => label === 'horizontal');
  const v = rows.find(([label]) => label === 'vertical' || label === 'vectical');
  if (h && v) return tidy(`${h[1]} × ${v[1]}`);
  if (h) return tidy(`${h[1]} (H)`);
  const row = pick(rows, [/coverage/, /^dispersion$/]);
  if (!row) return null;
  // "Coverage Angle (-6 dB, V × H)": put it the other way round so every row reads H × V.
  if (/v\s*[×x]\s*h/.test(row[0])) {
    const parts = row[1].split(/\s*[×x]\s*/);
    if (parts.length === 2) return tidy(`${parts[1]} × ${parts[0]}`);
  }
  return tidy(row[1]);
}

function maxSpl(rows: Rows): string | null {
  const row = pick(rows, [/^maximum spl(?! \(1w)/, /^maximum sound pressure/, /^max\.? (power )?spl/, /^spl$/, /^max(imum)? spl/]);
  return row ? tidy(row[1]) : null;
}

const IP = /\bIP\s?-?([1-6X][0-9X])\b/i;

function ipRating(product: Product, rows: Rows): string | null {
  const row = pick(rows, [/ingress/, /^ip (rating|grade)/, /protection rating/, /^ip$/]);
  const fromRow = row && IP.exec(row[1]);
  if (fromRow) return `IP${fromRow[1].toUpperCase()}`;
  const text = [product.subtitle, ...product.features, ...product.applications, ...rows.map(([, value]) => value)].join(' ');
  const found = IP.exec(text);
  return found ? `IP${found[1].toUpperCase()}` : null;
}

function lineVoltage(rows: Rows): string | null {
  const taps = pick(rows, [/^power taps?/, /^70v taps/]);
  if (taps) return tidy(taps[1].replace(/\s*[;&]\s*8\s*Ω.*$/i, ''), 30);
  return rows.some(([, value]) => /\b(70|100)\s?V\b/.test(value)) ? '70/100 V' : null;
}

function frequency(rows: Rows): string | null {
  const row = pick(rows, [/^frequency response/, /^frequency range/, /^freq/]);
  return row ? tidy(row[1], 30) : null;
}

const plain = (patterns: RegExp[], max = 32) => (rows: Rows) => {
  const row = pick(rows, patterns);
  return row ? tidy(row[1], max) : null;
};

type Spec = CompareColumn & { read: (rows: Rows, product: Product) => string | null; always?: boolean };

const SPEAKERS: Spec[] = [
  { key: 'power', label: 'Power', read: power },
  { key: 'coverage', label: 'Coverage (H × V)', read: coverage },
  { key: 'spl', label: 'Max SPL', read: maxSpl },
  { key: 'frequency', label: 'Frequency range', read: frequency },
  { key: 'line', label: '70/100 V taps', read: lineVoltage },
  // Shown whenever one model is rated: "which ones can go outdoors" is the question buyers ask.
  { key: 'ip', label: 'IP rating', read: (rows, product) => ipRating(product, rows), always: true },
];

/** Amplifier output into a load: its own row ("@ 8Ω"), or a part of "Rated power: 2 x 600 W at 4 Ω; 2 x 450 W at 8 Ω". */
const output = (ohms: number) => (rows: Rows) => {
  const row = pick(rows, [new RegExp(`^@ ?${ohms} ?ω$`), new RegExp(`^@ ?${ohms} ?ω bridged`)]);
  if (row) return tidy(row[1], 32);
  const rated = pick(rows, [/^rated power(?! output)/]);
  const part = rated?.[1].split(/[;,]/).find((piece) => new RegExp(`at ${ohms}\\s?Ω`, 'i').test(piece));
  return part ? tidy(part.replace(/\s*at \d+\s?Ω/i, ''), 32) : null;
};

const AMPLIFIERS: Spec[] = [
  { key: 'p8', label: 'Output @ 8 Ω', read: output(8) },
  { key: 'p4', label: 'Output @ 4 Ω', read: output(4) },
  { key: 'class', label: 'Class', read: plain([/^class$/], 20) },
  { key: 'frequency', label: 'Frequency response', read: frequency },
  { key: 'sn', label: 'S/N ratio', read: plain([/^s\/n/], 24) },
];

const MICROPHONES: Spec[] = [
  { key: 'pattern', label: 'Pick-up pattern', read: plain([/pick-up pattern/, /polar pattern/]) },
  { key: 'frequency', label: 'Frequency response', read: plain([/^frequency response/, /^frequency range/], 30) },
  { key: 'modulation', label: 'Modulation', read: plain([/^modulation/], 24) },
  { key: 'battery', label: 'Battery life', read: plain([/battery life/], 24) },
];

const BY_COLLECTION: Record<string, Spec[]> = {
  'point-source-speakers': SPEAKERS,
  'slimline-array-speaker-systems': SPEAKERS,
  'high-performance-array-speaker-systems': SPEAKERS,
  'ceiling-speakers': SPEAKERS,
  subwoofers: SPEAKERS.filter((spec) => spec.key !== 'coverage'),
  'amplifier-mixer': AMPLIFIERS,
  'microphones-headphones': MICROPHONES,
};

/** The comparison for a collection, or null when it has none (accessories) or too little data to compare. */
export function compareTable(collection: string, products: Product[]): CompareTable | null {
  const specs = BY_COLLECTION[collection];
  if (!specs || products.length < 2) return null;
  const rows = products.map((product) => {
    const specRows = rowsOf(product);
    return { product, cells: Object.fromEntries(specs.map((spec) => [spec.key, spec.read(specRows, product)])) };
  });
  // A column earns its place when at least 30% of the models have the value (IP: when any has it).
  const columns = specs.filter((spec) => {
    const filled = rows.filter((row) => row.cells[spec.key]).length;
    return spec.always ? filled > 0 : filled >= Math.max(2, products.length * 0.3);
  });
  if (columns.length < 2) return null;
  return { columns: columns.map(({ key, label }) => ({ key, label })), rows };
}
