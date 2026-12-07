import type { Faq } from './types';

/**
 * /outdoor-speakers/ (task 10): every model rated for outdoor use, grouped by where it goes.
 * Preview until the client approves it: noindex, not in the sitemap, not linked from the site.
 * Each group lists product slugs; every fact below comes from the products' own data sheets.
 */
export const OUTDOOR = {
  title: 'Outdoor Speakers: IP65 Weatherproof Speakers & Subs',
  description:
    'Weatherproof Frog-is speakers for terraces, gardens, pools, facades and outdoor stages: IP65 surface and column speakers, landscape speakers and IP55 subwoofers.',
  h1: 'Outdoor speakers',
  /** Hero photo from Unsplash (rooftop terrace at sunset); real projects are linked from the solution pages. */
  hero: {
    eyebrow: 'Weatherproof sound',
    lead: 'Speakers, columns and subwoofers rated for rain, sun and salt air, from garden landscape speakers to line arrays for open-air stages.',
    image: 'https://images.unsplash.com/photo-1791193706449-a811075610df?w=2400&q=80',
  },
  /** Photo beside the FAQ (Unsplash). */
  faqImage: 'https://images.unsplash.com/photo-1776363284806-873eeef565a7?w=1200&q=80',
  /** The opening answer, kept for search engines and AI assistants (first sentence answers the question). */
  intro:
    'Outdoor areas need speakers with an IP rating that matches their exposure, and a 70 V / 100 V line when the area is large. Frog-is makes weatherproof models for every part of an outdoor project.',
  /** Three things to decide, shown as cards. */
  choose: [
    {
      tag: 'IP65 · IPX6',
      title: 'Open to the weather',
      text: 'Dust-tight and protected against water jets: for walls, poles and facades in the rain, and areas that are hosed down.',
      examples: '[FI-SMS8](/product/fi-sms8-b-w/), [FI-CT6IP](/product/fi-ct6ip/), [FS8IP](/product/fs8ip/), [FA-2X6T](/product/fa-2x6t/)',
    },
    {
      tag: 'IP54 · IP55',
      title: 'Covered and semi-open',
      text: 'Splash and dust protected: for terraces under a canopy, covered walkways, pool bars and planters.',
      examples: '[FI-SUB12IP](/product/fi-sub12ip/), [FI-SUB6P](/product/sub6p/), [FA-2X8TP](/product/fa-2x8tp/)',
    },
    {
      tag: '70 V / 100 V',
      title: 'Large areas, long cable runs',
      text: 'One amplifier drives many speakers over hundreds of metres of cable, each set to its own tap for an even level.',
      examples: '[FI-SMS6](/product/fi-sms6-b-w/) (60/30/15/7.5 W), [FI-GS6DX](/product/fi-gs6dx/), [FI-HPS6](/product/fi-hps6w-b/)',
    },
  ],
  guide:
    'For background music around a restaurant terrace, pool deck or hotel garden, use 70 V / 100 V models such as the [FI-SMS6](/product/fi-sms6-b-w/) or the omnidirectional [FI-GS6DX](/product/fi-gs6dx/) landscape speaker. Add the [FI-SUB12IP](/product/fi-sub12ip/) (IP55, 4 Ω or 70 V/100 V) when music needs weight. For announcements and music over a larger open area, the [FS4IP](/product/fs4ip/) and [FS8IP](/product/fs8ip/) aluminium columns (IP65, 140° horizontal) send sound further with less spill to the neighbours.',
  groups: [
    {
      title: 'Terraces, patios and pool decks',
      text: 'Compact surface-mount and pendant speakers on walls, beams and canopies.',
      products: ['fi-ct4ip', 'fi-ct6ip', 'fi-sms6-b-w', 'fi-sms6eco', 'fi-sms8-b-w', 'fi-hps5w-b', 'fi-hps6w-b'],
    },
    {
      title: 'Gardens and landscape',
      text: 'Speakers and subwoofers that sit among plants and in planters, on a 70 V / 100 V line.',
      products: ['fi-gs6dx', 'fi-sub12ip', 'sub6p'],
    },
    {
      title: 'Facades, courtyards and campuses',
      text: 'Column arrays that throw speech and music across a wide open area.',
      products: ['fs4ip', 'fs8ip'],
    },
    {
      title: 'Outdoor stages, stadiums and theme parks',
      text: 'Weather-resistant line arrays and array subwoofers for permanent outdoor PA.',
      products: ['fa-x4t', 'fa-2x6t', 'fa-2x8tp', 'fa-2x10s'],
    },
  ],
  faq: [
    {
      q: 'What IP rating does an outdoor speaker need?',
      a: 'The first digit rates dust, the second water. IP65 (dust-tight, protected against water jets) or IPX6 suits speakers fully exposed to rain; IP54–IP55 suits covered terraces and canopies where the speaker is sheltered from direct rain. The [FI-SMS8](/product/fi-sms8-b-w/), [FI-CT6IP](/product/fi-ct6ip/) and [FS8IP](/product/fs8ip/) are IP65; the [FI-SUB12IP](/product/fi-sub12ip/) is IP55.',
    },
    {
      q: 'Can outdoor speakers run on a 70 V / 100 V line?',
      a: 'Yes. The FI-SMS6, FI-GS6DX, FI-HPS5/HPS6 pendants and FI-SUB12IP have 70 V / 100 V taps, and the FI-CT4IP and FI-CT6IP accept 8 Ω or 70 V/100 V input. A constant-voltage line lets one amplifier drive many speakers over long cable runs, which is how gardens, pool areas and campuses are usually wired.',
    },
    {
      q: 'How many outdoor speakers do I need for a terrace?',
      a: 'As a rule of thumb, for background music place surface-mount speakers every 6–8 m along the walls, pointing into the seating area, and keep them out of reach. For a 100 m² terrace that usually means four to six 6.5" speakers, plus a subwoofer if music matters. Send a plan of the area and Frog-is can propose a layout.',
    },
    {
      q: 'Do I need an outdoor subwoofer?',
      a: 'Outdoors there are no walls to reinforce the bass, so small speakers sound thin on their own. A weatherproof subwoofer such as the [FI-SUB12IP](/product/fi-sub12ip/) or the stainless-steel [FI-SUB6P](/product/sub6p/) (IP54) fills in the low end for bars, pool parties and gardens.',
    },
    {
      q: 'How do I keep sound from disturbing the neighbours?',
      a: 'Use more speakers at a lower level, close to the listeners, and aim them towards the building rather than away from it. Column speakers such as the FS4IP and FS8IP have a narrow vertical pattern (40° and 38°), so less sound spills upwards and over boundaries.',
    },
  ] satisfies Faq[],
  solutions: ['outdoor-landscape', 'hotel-resort', 'restaurant-cafe', 'events-rental'],
};
