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
  intro: [
    'Outdoor areas need speakers with an IP rating that matches their exposure: IP65 or IPX6 for places open to rain and hose-down, IP54–IP55 for covered terraces and semi-open spaces. Frog-is makes weatherproof models for every part of an outdoor project, from landscape speakers hidden in a garden to IP65 aluminium columns on a facade and IPX6 line arrays for open-air events.',
    'For background music around a restaurant terrace, pool deck or hotel garden, use 70 V / 100 V models such as the [FI-SMS6](/product/fi-sms6-b-w/) (taps 60/30/15/7.5 W) or the omnidirectional [FI-GS6DX](/product/fi-gs6dx/) landscape speaker, so one amplifier can feed long cable runs across several zones. Add the [FI-SUB12IP](/product/fi-sub12ip/) (IP55, 4 Ω or 70 V/100 V) when music needs weight. For announcements and music over a larger open area, the [FS4IP](/product/fs4ip/) and [FS8IP](/product/fs8ip/) aluminium columns (IP65, 140° horizontal) send sound further with less spill to the neighbours.',
  ],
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
