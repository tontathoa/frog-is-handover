/**
 * Hand-written page copy that lives in code (not in the admin database): collection intros and FAQs,
 * the solution pages by venue type and the outdoor speakers page.
 *
 * Copy is plain text. In intros, answers and notes, [label](/path/) makes an internal link; nothing else is parsed.
 */

export type Faq = { q: string; a: string };

/** SEO copy for a /collection/<slug>/ page. */
export type CollectionCopy = {
  /** <title> without the " | Frog-is" suffix; at most ~55 characters. */
  title: string;
  /** Meta description, 140–160 characters. */
  description: string;
  /** The page's H1. */
  h1: string;
  /** Opening paragraphs, 150–250 words in all; the first sentence answers what these products are for and how to choose. */
  intro: string[];
  /** 4–6 questions buyers ask; shown only on the preview page until approved. */
  faq: Faq[];
  /** Solution pages (slugs from solutions.ts) to link from this collection. */
  solutions: string[];
};

/** One line of a configuration package. */
export type PackageItem = {
  /** Product slug from the catalog. */
  product: string;
  qty: number;
  /** Role in the system, e.g. "Ceiling speakers, dining area". */
  role: string;
};

export type SolutionPackage = {
  /** "Small", "Medium" or "Large". */
  name: string;
  /** Floor area this package is sized for, e.g. "up to 80 m²". */
  area: string;
  /** One sentence on the space this suits. */
  summary: string;
  items: PackageItem[];
  /** Speakers drawn on the indicative layout plan. */
  layout: {
    /** Room proportions, width and depth in metres. */
    width: number;
    depth: number;
    /** Speakers on the plan, grouped by kind. */
    speakers: { kind: 'ceiling' | 'wall' | 'column' | 'sub' | 'outdoor' | 'main'; count: number }[];
  };
};

/** A /solutions/<slug>/ page. */
export type Solution = {
  slug: string;
  /** Short name used in lists, e.g. "Restaurant & cafe". */
  name: string;
  title: string;
  description: string;
  h1: string;
  /** Opening paragraphs; the first sentence answers which system the venue needs. */
  intro: string[];
  /** What this kind of venue needs from a sound system: 4–6 short points. */
  needs: string[];
  /** Recommended products by role. */
  products: { role: string; slugs: string[]; why: string }[];
  /** Exactly three: Small, Medium, Large. Draft until Frog-is engineers confirm. */
  packages: SolutionPackage[];
  /** Placement rules shown under the layout plan: 3–5 short points. */
  layoutNotes: string[];
  /** Slugs of News & projects posts from this kind of venue, if any. */
  projects: string[];
  faq: Faq[];
  /** Target search phrases (not shown on the page). */
  keywords: string[];
};
