import type { CollectionCopy } from './types';

/**
 * SEO copy for the eight /collection/<slug>/ pages. Every model name and number below is taken from the
 * live catalog (titles and spec rows); rules of thumb are labelled as such.
 */
export const COLLECTION_COPY: Record<string, CollectionCopy> = {
  'point-source-speakers': {
    title: 'Point Source Speakers for Installation and Live Sound',
    description:
      'Surface-mount, IP65 outdoor, coaxial and self-powered speakers from 4" to 15", 20 W to 900 W, for bars, retail, hotels, terraces, events and stages.',
    h1: 'Point source speakers',
    intro: [
      'Point source speakers are the right choice when one or a few cabinets must cover a defined area from a wall, bracket or stand: pick a 70V/100V surface-mount model for background music and paging, an IP65 model for outdoor areas, and a coaxial or self-powered cabinet when live music needs real sound pressure. The range runs from 4-inch installation speakers to a 15-inch coaxial rated at 123 dB continuous.',
      'For distributed background music, the TRITON surface-mount series covers most rooms: FI-SMS4 (B/W) taps at 20/10/5/2.5 W on 70V/100V lines, FI-SMS6 at up to 60 W, and FI-SMS8 moves to an 8-inch woofer, 120 W and IP65. For terraces, pool decks and gardens, [FI-CT6IP](/product/fi-ct6ip/) (6.5-inch, 100 W RMS, IP65, 8 Ω or 70V/100V) and the FI-GS6DX landscape speaker with 360° dispersion are built for permanent outdoor use.',
      'For bars, clubs, worship spaces and stages, the coaxial cabinets run on low-impedance amplifiers: FI-CB8 (300 W AES, 80°×80°), FI-CB10 (350 W, 127 dB peak) and [FI-CT15P](/product/fi-ct15p/) (900 W AES, 123 dB continuous). The GIRINO FP series comes in self-powered (FP8, FP12, FP15) and passive (FP8P, FP12P, FP15P) versions, so a rental kit and an installed system can share the same voice. Drive passive models from the [amplifier range](/collection/amplifier-mixer/) and add a [subwoofer](/collection/subwoofers/) for music with weight.',
    ],
    faq: [
      {
        q: 'Should I choose a passive or a self-powered speaker?',
        a: 'Self-powered models such as FP8, FP12 and FP15 have the amplifier and DSP built in (the FP15 carries 500 W + 100 W RMS), so they need only mains power and a line or microphone signal, which suits events and rooms without an equipment rack. Passive models such as FP12P, FI-CB10 and FI-CT15P need an external amplifier but keep the electronics in a rack, which is usually preferred in permanent installations. [See the amplifiers](/collection/amplifier-mixer/).',
      },
      {
        q: 'Which point source speakers can be installed outdoors?',
        a: 'FI-CT4IP and FI-CT6IP are rated IP65, with UV-resistant enclosures and an operating range of -30°C to +70°C; FI-SMS6(ECO) and FI-SMS8 are also IP65. For gardens and landscaping, FI-GS6DX is an all-weather landscape speaker with 360° dispersion that can be installed above or below ground level. [View FI-CT6IP](/product/fi-ct6ip/).',
      },
      {
        q: 'Can I connect these speakers to a 70V or 100V line?',
        a: 'The installation models can: FI-SMS4, FI-SMS6, FI-CT4IP, FI-CT6IP and FI-GS6DX have 70V/100V inputs with selectable power taps as well as an 8 Ω mode, and FI-SMS6(ECO) offers selectable constant voltage from 10V to 100V. The TORO, RANA and GIRINO cabinets are low impedance only (4 Ω or 8 Ω) and need a conventional power amplifier. FI-AMP300X2V offers both 4 Ω/8 Ω and 70V/100V direct outputs.',
      },
      {
        q: 'How many speakers do I need for a bar or restaurant?',
        a: 'As a rule of thumb for background music, plan one small surface-mount speaker for every 15 to 25 m² of floor area and spread them evenly, so no table sits right next to a loud speaker. For live music or a dance area, fewer but larger cabinets such as FI-CB8 or FP12P aimed at the audience work better than many small ones. For an exact layout, send a floor plan with ceiling heights.',
      },
      {
        q: 'What coverage angle do the coaxial models have?',
        a: 'FI-CT8, FI-CT8X2, FI-CT15P and FI-CB8 are rated 80°×80°, FI-CT5 60°×60°, and FI-CB10 90° horizontal by 60° vertical. A coaxial driver keeps the same tonal balance across that angle, which helps where listeners sit close to the speaker, as in bars and meeting rooms. [View FI-CB10](/product/fi-cb10/).',
      },
    ],
    solutions: ['restaurant-cafe', 'bar-lounge', 'outdoor-landscape', 'events-rental'],
  },

  'slimline-array-speaker-systems': {
    title: 'Slimline Column Array Speakers for Speech and Music',
    description:
      'Column array speakers 26 to 110 cm tall: passive SALA, IP65 aluminium, Dante PoE FS4D and portable FS12/FS15 for worship, auditoriums, schools and events.',
    h1: 'Slimline column array speakers',
    intro: [
      'Slimline column arrays are the right choice when speech must stay intelligible in reverberant rooms such as churches, lecture halls, lobbies and transport areas: their narrow vertical coverage puts sound on the audience rather than on the ceiling and floor. Pick the column length by room size and throw, then choose passive, outdoor IP65, Dante-networked or portable.',
      'The passive SALA columns grow in steps: FS2X3 (26 cm, 2 × 3.25", 60 W) and FS4X3 (46 cm, 120 W) for meeting rooms and small venues, FS12-Array (70 cm, 8 drivers, 240 W, 90°×10°) and [FS15-Array](/product/fs15-array/) (110 cm, 12 drivers, 360 W, 124 dB continuous) for halls and houses of worship. For covered outdoor areas and humid spaces, the aluminium FS4IP and FS8IP are rated IP65, with 140° horizontal coverage and 100 W or 200 W RMS. [FS4D](/product/fs4d/) is an active column with a Dante network input and PoE power (802.3af/at/bt), so one network cable carries both audio and power.',
      'For mobile use, FS12 and FS15 combine the 70 cm or 110 cm column with a 12" or 15" bass-reflex subwoofer and a built-in amplifier (600 W + 240 W) with DSP and microphone inputs. The passive columns need an external amplifier from the [amplifier range](/collection/amplifier-mixer/), and because they are specified from 150 Hz, add a [subwoofer](/collection/subwoofers/) when the system plays music.',
    ],
    faq: [
      {
        q: 'Why use a column array instead of a box speaker in a church or hall?',
        a: 'A column array has narrow vertical coverage, 10° on the FS12-Array and FS15-Array, so less sound reaches the ceiling and hard walls and the room reverberation is excited less. In reverberant rooms this gives clearer speech in the back rows than a box speaker of similar power, while horizontal coverage stays wide at 90°.',
      },
      {
        q: 'Which column length do I need?',
        a: 'As a rule of thumb, a longer column holds its level over a longer distance and controls vertical coverage down to lower frequencies. FS2X3 and FS4X3 suit meeting rooms and small venues; FS12-Array (70 cm) and FS15-Array (110 cm) suit worship spaces, auditoriums and halls where the back rows are far from the front. Mount the column above head height and aim it slightly down toward the rear of the audience.',
      },
      {
        q: 'Can column speakers be used outdoors?',
        a: 'FS4IP and FS8IP have aluminium enclosures rated IP65, with 140° horizontal and about 40° vertical coverage, and are the models for outdoor and humid areas. The SALA FS2X3, FS4X3, FS12-Array and FS15-Array have no IP rating in their specifications and should be installed indoors. [View FS8IP](/product/fs8ip/).',
      },
      {
        q: 'What does the Dante column FS4D need to run?',
        a: 'FS4D connects with one RJ-45 cable to a PoE network switch (802.3af, 802.3at or 802.3bt) and receives its audio as a Dante stream, routed with Dante Controller. It is rated 120 W with 120° horizontal and 20° vertical coverage, and needs no separate amplifier or speaker cable.',
      },
      {
        q: 'Which amplifier suits the passive columns?',
        a: 'FS2X3 and FS12-Array are 8 Ω, FS15-Array 6 Ω and FS4X3 4 Ω, rated from 60 W to 360 W. As a rule of thumb, choose an amplifier channel at or somewhat above the column rating into its impedance: a multi-channel amplifier such as FI-Amp4 (4 × 240 W at 4 Ω) covers several smaller columns, and FI-AMP600DSP adds processing for larger systems. [See the amplifiers](/collection/amplifier-mixer/).',
      },
    ],
    solutions: ['auditorium-worship', 'conference-office', 'school', 'events-rental'],
  },

  'high-performance-array-speaker-systems': {
    title: 'Line Array Speakers for Live Sound and Large Venues',
    description:
      'GOLIA line array speakers from a 4" mini array to dual 12" and three-way elements, 0–10° rigging and up to 136 dB peak, for concerts, worship and rental.',
    h1: 'High performance line array speakers',
    intro: [
      'High performance line arrays are for venues where one cabinet cannot reach the back of the audience at the same level as the front: concert halls, large worship spaces, arenas and rental inventories. Choose the element by the distance and sound pressure you need, then build the hang with the matching rigging and subwoofers.',
      'The GOLIA range starts with the [FA-X4T](/product/fa-x4t/), a 1.46 kg two-way mini array with a 4" woofer and 120° horizontal coverage, splayable from 0° to 12°, for small stages, fills and installations. FA-2X6T (2 × 6", 125 dB continuous, 131 dB peak) has vertical coverage selectable from 10° to 30°. The dual 8" FA-2X8TP and FA-2X8A share 100°×10° coverage and a 3" high-frequency driver; [FA-2X12TP](/product/fa-2x12tp/) moves to dual 12" woofers with up to 136 dB peak and four-point rigging, and FA-3X10T is a three-way element with 2 × 10", 4 × 4.5" and 2 × 1" drivers.',
      'The dual 8", dual 12" and three-way elements take separate LF and HF feeds on NL4 connectors, so they are driven by a multi-channel amplifier with processing, such as the 4 × 2000 W [FI-AMP8K4D](/product/ttm-series/) with Dante/AES67 inputs, or FI-AMP1200DSP. For low end, use the FA-2X10S array subwoofer with the smaller hangs, or larger [subwoofers](/collection/subwoofers/) such as the double 18" FA-SUB18X2P.',
    ],
    faq: [
      {
        q: 'How many line array elements do I need per side?',
        a: 'It depends on throw distance, audience depth and target level. As a rule of thumb, a short hang of 4 to 6 elements covers a small to medium audience, and longer hangs are used when the rear of the audience is much farther away than the front. The 8" and 12" GOLIA elements each have 10° nominal vertical coverage, so the splay angles set how the hang spreads; prediction software is the reliable way to fix the count and angles.',
      },
      {
        q: 'Do these line arrays need a processor or DSP amplifier?',
        a: 'FA-2X8A, FA-2X8TP, FA-2X12TP and FA-3X10T take separate low- and high-frequency inputs (bi-amplified), so the crossover, EQ and limiting are set in a DSP amplifier or processor such as FI-AMP8K4D, FI-AMP1200DSP or FI-P4X8. FA-X4T and FA-2X6T have a built-in crossover and run from a single amplifier channel. [See amplifiers and processors](/collection/amplifier-mixer/).',
      },
      {
        q: 'What rigging angles are available?',
        a: 'FA-X4T splays in steps of 0°, 4°, 8° and 12°. FA-2X8A, FA-2X8TP and FA-3X10T use three-point suspension adjustable from 0° to 10° (in 1° steps on FA-2X8TP), and FA-2X12TP uses four-point rigging from 0° to 10°. FI-ANG3 is the rigging mount listed for FA-2X8TP. [View FI-ANG3](/product/fi-ang3/).',
      },
      {
        q: 'Which subwoofer goes with a GOLIA array?',
        a: 'FA-2X10S (2 × 10", 125 dB continuous, 131 dB peak) is the array-format subwoofer for the smaller hangs such as FA-2X6T. For larger systems, FA-SUB18X2P (2 × 18", 2000 W) and FA-SUB21P (21", 2000 W rated, 131 dB continuous) provide the low end. [See all subwoofers](/collection/subwoofers/).',
      },
      {
        q: 'Can line arrays be used in permanent installations?',
        a: 'Yes. Worship spaces, auditoriums and multi-purpose halls often fly a small array on each side permanently. The compact FA-X4T (1.46 kg) and FA-2X6T (10 kg) suit installations where weight and sightlines matter; larger elements such as FA-2X12TP (47 kg) need structural rigging points checked by an engineer.',
      },
    ],
    solutions: ['auditorium-worship', 'events-rental', 'bar-lounge'],
  },

  'ceiling-speakers': {
    title: 'Ceiling Speakers for Commercial Installation',
    description:
      'In-ceiling and pendant speakers from 2" to 8", 6 W to 100 W, on 70V/100V lines, Dante PoE or Bluetooth, for restaurants, retail, hotels, offices and schools.',
    h1: 'Ceiling speakers',
    intro: [
      'Ceiling speakers are the standard way to deliver even background music and paging across restaurants, shops, hotels, offices and classrooms: choose a 70V/100V model with power taps for multi-zone commercial systems, a Dante model for networked AV, and a larger driver where ceilings are high or music matters.',
      'The HYLA two-way range covers most rooms: FI-CS4W (4", taps 20/10/5/2.5 W), FI-CS5W (5.25", taps up to 30 W), [FI-CS6W](/product/fi-cs6w/) (6.5", taps 30/15/7.5/3.75 W) and FI-CS8W (8", taps 60/30/15/7.5 W, 94 dB sensitivity), all on 100V/70V lines or 8 Ω. FI-CS2W needs only a 95 mm cutout for tight ceilings, and FI-MDX8 is a 3-way model with dual passive radiators that is 90 mm deep (8 Ω, 80 W). Where there is no ceiling void, the FI-HPS5 and FI-HPS6 pendant speakers hang from the structure, rated IP65 with 167° dispersion.',
      'For networked systems, [FI-CS6D](/product/fi-cs6d/) and FI-CS8D receive Dante audio and PoE power over one RJ-45 cable, at 60 W and 100 W with 110° coverage. FI-CS6BT is a Bluetooth ceiling speaker with its own amplifier for hotel rooms and small spaces. Pair passive 70V/100V models with a constant-voltage amplifier from the [amplifier range](/collection/amplifier-mixer/), and add the in-ceiling FI-SUB8CS subwoofer for fuller music.',
    ],
    faq: [
      {
        q: 'How many ceiling speakers do I need for my room?',
        a: 'As a rule of thumb, space ceiling speakers about twice the distance from the ceiling to ear height; with a 3 m ceiling that is roughly one speaker per 10 to 15 m² for background music. Use closer spacing where speech must be clear or the ceiling is low. Higher ceilings allow wider spacing but need more output per speaker, where the 8" FI-CS8W or FI-CS8D fit.',
      },
      {
        q: 'Should I use 70V/100V or low impedance (8 Ω)?',
        a: 'Use 70V or 100V lines for commercial systems with many speakers and long cable runs: each speaker is set to a power tap, and the taps add up to the amplifier load. Low-impedance 8 Ω wiring suits a few speakers close to the amplifier. FI-CS2W, FI-CS4W, FI-CS5W, FI-CS6W and FI-CS8W support both modes.',
      },
      {
        q: 'How do I size the amplifier for a 70V/100V ceiling system?',
        a: 'Add up the tap settings of every speaker on the line and choose an amplifier channel rated above the total, keeping about 20 to 25% headroom. For example, 12 × FI-CS6W on the 7.5 W tap draw 90 W, well within one channel of FI-AMP300X2V (2 × 300 W at 70V/100V). [See the amplifiers](/collection/amplifier-mixer/).',
      },
      {
        q: 'Can ceiling speakers be used in damp or semi-outdoor areas?',
        a: 'The FI-HPS5 and FI-HPS6 pendant speakers are rated IP65. The flush-mount HYLA and Dante models have no IP rating in their specifications, so use them indoors; for outdoor walls, see FI-CT4IP and FI-CT6IP (IP65) among the [point source speakers](/collection/point-source-speakers/).',
      },
      {
        q: 'What is the difference between FI-CS6D and FI-CS6W?',
        a: 'FI-CS6W is a passive speaker wired to a 70V/100V or 8 Ω amplifier. FI-CS6D has its own amplifier and receives Dante audio and PoE power over a network cable, so each speaker is routed in Dante Controller and no amplifier rack is needed. [View FI-CS6D](/product/fi-cs6d/).',
      },
      {
        q: 'Do I need a subwoofer with ceiling speakers?',
        a: 'For speech and quiet background music, usually not. For restaurants, bars and shops that play music at higher levels, the in-ceiling [FI-SUB8CS](/product/fi-sub8cs/) (8", 150 W, 40 Hz to 1 kHz) adds low end without a visible cabinet.',
      },
    ],
    solutions: ['restaurant-cafe', 'retail-store', 'hotel-resort', 'conference-office'],
  },

  subwoofers: {
    title: 'Subwoofers for Installation, Live Sound and Events',
    description:
      'Passive, active and outdoor subwoofers from 6" to 21": compact and in-ceiling install subs, an IP55 outdoor model and 2000 W 18" and 21" subs for live events.',
    h1: 'Subwoofers',
    intro: [
      'A subwoofer adds the low end that ceiling, column and compact speakers cannot reproduce, so choose by where it will live: a compact or in-ceiling sub for background music in restaurants and shops, a 10" to 15" cabinet for bars and portable PA, and an 18" or 21" model for live music and dance floors.',
      'For discreet installations, FI-SUB6P is a 20 cm triangular stainless-steel sub rated IP54 with selectable 2, 4 or 8 Ω; [FI-SUB8CS](/product/fi-sub8cs/) mounts in the ceiling with a 320 mm cutout; and FI-SUB10U is only 19.5 cm deep for tight spaces. The PIPA Twin cubes, FI-SUB10P/A and FI-SUB12P/A, load the front woofer with two passive radiators and come as passive or self-powered versions (200 W and 350 W amplifiers). For terraces and gardens, [FI-SUB12IP](/product/fi-sub12ip/) is a 12" outdoor sub rated IP55 that runs on 4 Ω or a 70V/100V line (200 W tap).',
      'For live sound, the ANDRIA FS-SUB12 and FS-SUB15 come as passive (600 W) or self-powered (600 W + 600 W) versions with up to 133 dB peak, and FI-SUB18A is an 18" self-powered sub with DSP presets. [FA-SUB18X2P](/product/fa-sub18x2p/) (2 × 18", 2000 W) and FA-SUB21P (21", 2000 W rated, 4000 W peak) anchor large [line array](/collection/high-performance-array-speaker-systems/) systems.',
    ],
    faq: [
      {
        q: 'Should I choose a passive or an active subwoofer?',
        a: 'Active subs such as FI-SUB12A, FS-SUB15A and FI-SUB18A include the amplifier, and the ANDRIA models add DSP, so they need only mains power and a line signal. Passive subs such as FI-SUB12P, FS-SUB15P and FA-SUB21P are driven from an external amplifier, which suits installations with an equipment rack and large systems with many cabinets.',
      },
      {
        q: 'How many subwoofers do I need?',
        a: 'As a rule of thumb, one compact sub such as FI-SUB10A or FI-SUB12A supports a group of ceiling or wall speakers in a typical restaurant or shop. For live music and dancing, plan at least one 15" or 18" sub per full-range speaker, and more for loud events; subwoofers placed together add output in the low end.',
      },
      {
        q: 'Can I connect a subwoofer to a 70V/100V speaker line?',
        a: 'Only FI-SUB12IP has a 70V/100V input (200 W tap); the other subwoofers are low impedance (2 to 8 Ω) or self-powered. In a constant-voltage system, the usual approach is to feed a low-impedance sub from its own amplifier channel, or to use a self-powered sub on a line-level output.',
      },
      {
        q: 'Which subwoofers can be installed outdoors?',
        a: 'FI-SUB12IP (IP55, ABS enclosure) is designed for permanent outdoor use, and FI-SUB6P has a stainless-steel IP54 enclosure for terraces and covered outdoor areas. [View FI-SUB12IP](/product/fi-sub12ip/).',
      },
      {
        q: 'What crossover frequency should I use?',
        a: 'Most models here are specified up to 150 Hz, some to 200 or 250 Hz. As a rule of thumb, cross over around 80 to 120 Hz with small satellites and ceiling speakers, and near the main speaker low-frequency limit with larger tops. FI-SUB18A has XLR outputs with a switchable 100 Hz or 120 Hz high-pass filter; with passive subs, set the crossover in a DSP amplifier or a processor such as [FI-P4X8](/product/fi-p4x8-2/).',
      },
    ],
    solutions: ['bar-lounge', 'restaurant-cafe', 'events-rental', 'outdoor-landscape'],
  },

  'amplifier-mixer': {
    title: 'Power Amplifiers, DSP and Mixers for Pro Audio',
    description:
      'Class D amplifiers from 4 × 50 W to 4 × 2000 W, 70V/100V and Dante DSP models, speaker processors, a 16-channel matrix and 6 to 24 channel mixers.',
    h1: 'Amplifiers, processors and mixers',
    intro: [
      'This range covers the electronics between the sources and the speakers: power amplifiers to drive passive speakers, DSP processors to route, equalise and protect them, and mixers for live inputs. Pick the amplifier by load type first, 70V/100V constant voltage or 4/8 Ω low impedance, then by channel count and power per channel.',
      'For background music on 70V/100V lines, FI-AMP300X2V and FI-AMP500X2V offer 4 Ω/8 Ω and 70V/100V direct outputs, and [FI-AMP300DP](/product/fi-amp300dp/) gives 4 × 300 W at 8 Ω with DSP, 70V/100V terminals and an optional Dante input. FI-Amp4D is a compact 4 × 50 W amplifier with DSP, Bluetooth and a USB player for small shops and cafes. For low-impedance speakers, the 1U FI-Amp2, FI-Amp4 and FI-Amp8 deliver 240 W per channel at 4 Ω; FI-AMP600DSP, FI-AMP850DSP and FI-AMP1200DSP add DSP; and the [FI-AMP8K4D](/product/ttm-series/) touring amplifier delivers 4 × 2000 W at 4 Ω with Dante/AES67 and AES3 inputs.',
      'For processing, [FI-P4X8](/product/fi-p4x8-2/) is a 4-in, 8-out speaker management processor, FI-DSP1616 a 16-channel matrix with phantom power, and FI-POW8 switches mains power to 8 channels in sequence. The CORO mixers run from the 6-channel FI-MIX6 to the 24-channel FI-Mix24, plus the powered FI-MIX8A. For distributed systems, match a constant-voltage amplifier to the taps of the [ceiling speakers](/collection/ceiling-speakers/).',
    ],
    faq: [
      {
        q: 'How do I choose amplifier power for passive speakers?',
        a: 'As a rule of thumb, choose an amplifier channel that delivers about 1.5 to 2 times the continuous (AES or RMS) rating of the speaker into its impedance, which leaves headroom for peaks without clipping. For example, an FI-CB10 (350 W, 8 Ω) pairs well with one channel of FI-AMP600DSP (600 W at 8 Ω).',
      },
      {
        q: 'Do I need a 70V/100V amplifier or a low-impedance amplifier?',
        a: 'Use a constant-voltage (70V/100V) amplifier for distributed ceiling and wall speakers with power taps, many speakers per line and long cable runs. Use a low-impedance amplifier for full-range cabinets, subwoofers and line arrays. FI-AMP300X2V, FI-AMP500X2V and FI-AMP300DP offer both output types. [See ceiling speakers](/collection/ceiling-speakers/).',
      },
      {
        q: 'Do I need DSP?',
        a: 'DSP sets the crossover between subwoofers and tops, equalises for the room, delays distant speakers and limits output to protect drivers. It is required for bi-amplified line arrays and recommended for any system with subwoofers. Choose an amplifier with built-in DSP (FI-AMP300DP, FI-AMP600DSP, FI-AMP850DSP, FI-AMP1200DSP) or add a processor such as FI-P4X8.',
      },
      {
        q: 'Can the amplifiers join a Dante network?',
        a: 'Yes. FI-AMP8K4D has Dante/AES67 inputs on etherCON, and FI-AMP300DP has an optional Dante input. Speakers with Dante built in, such as FI-CS6D, FI-CS8D and FS4D, need no amplifier at all. [View FI-AMP8K4D](/product/ttm-series/).',
      },
      {
        q: 'Which mixer should I choose?',
        a: 'FI-MIX6 (6 channels, 99 DSP effects, +48V phantom power) suits small meeting rooms and cafes with a few microphones. FI-Mix8 and FI-Mix16 add channels, digital effects and USB, and FI-Mix24 covers worship and event setups with many sources. FI-MIX8A is a powered mixer for a simple PA without a separate amplifier.',
      },
    ],
    solutions: ['conference-office', 'auditorium-worship', 'events-rental', 'hotel-resort'],
  },

  'microphones-headphones': {
    title: 'Wired and Wireless Microphones and Headphones',
    description:
      'Gooseneck conference, dynamic vocal and condenser microphones, dual-channel UHF wireless systems with antennas and splitters, and closed-back headphones.',
    h1: 'Microphones and headphones',
    intro: [
      'These microphones cover speech, vocals and instruments in installed and live systems: choose a gooseneck for lecterns and conference tables, a wired dynamic microphone for vocals and speech, and a UHF wireless system when presenters or performers need to move.',
      '[FI-MC100](/product/fi-mc100/) is a supercardioid condenser gooseneck with a mute switch, powered by 11 to 52 V phantom power. FI-VOX2 and FI-VOX3 are dynamic supercardioid handheld microphones (FI-VOX3 with an on/off switch), and FI-INS1 is a cardioid electret condenser with 48 V phantom power and 140 dB maximum SPL.',
      'For wireless, [FI-WP2V](/product/fi-wp2v/) is a dual-channel UHF handheld system with a diversity receiver and 160 selectable channels, and FI-WP2HL is the bodypack version with headset or lapel microphone; both are specified for a 60 to 80 m working range. FI-W2V is the digital handheld system. In larger venues, the FI-AK directional antenna and FI-SP antenna splitter extend range and let several receivers share antennas. FI-EH300 is a closed-back headphone with 50 mm drivers for monitoring at the mixer. Connect wired and wireless microphones to a [mixer or DSP matrix](/collection/amplifier-mixer/).',
    ],
    faq: [
      {
        q: 'Which microphone suits a conference table or lectern?',
        a: 'A gooseneck condenser such as FI-MC100: its supercardioid pattern rejects sound from the sides and rear, and it has a mute switch. It needs phantom power (11 to 52 V), which the FI-MIX6 mixer and the FI-DSP1616 matrix provide. [View FI-MC100](/product/fi-mc100/).',
      },
      {
        q: 'How many wireless microphones can I use at the same time?',
        a: 'The FI-WP2V system offers 10 frequency groups of up to 16 channels each, 160 in all, and up to 16 transmitter and receiver systems can run at the same time. Check which of the 470–490, 514–542 and 655–679 MHz bands are permitted in your country before ordering.',
      },
      {
        q: 'Should I use a dynamic or a condenser microphone?',
        a: 'Dynamic microphones such as FI-VOX2 and FI-VOX3 need no power, handle loud sources and pick up less room noise, which makes them the safer choice for speech and vocals on loud stages. Condenser microphones such as FI-INS1 and FI-MC100 capture more detail and need phantom power from the mixer.',
      },
      {
        q: 'What range do the wireless systems cover?',
        a: 'FI-WP2V and FI-WP2HL are specified for a 60 to 80 m working range, FI-W2V for 30 m. Walls, people and other radio sources reduce range, so in large halls place the FI-AK directional antenna (4 to 6 dB gain) in line of sight of the stage. [View FI-AK](/product/fi-ak/).',
      },
    ],
    solutions: ['conference-office', 'auditorium-worship', 'school', 'events-rental'],
  },

  accessories: {
    title: 'Speaker Brackets, Rigging and Audio Adaptors',
    description:
      'Wall brackets made for Frog-is FP, FS and FI-SMS speakers with load ratings up to 50 kg, a rigging mount for GOLIA line arrays, stands, cables and adaptors.',
    h1: 'Accessories and adaptors',
    intro: [
      'These brackets, rigging parts and adaptors are made to fit Frog-is speakers, so pick the bracket listed for your model. [FP-BRACKET1](/product/fp-bracket1/) holds the FP8 to FP15 cabinets, up to 50 kg and up to 37 cm from the wall. FS-Bracket1 is made for FS12 and FS15 (up to 40 kg), FS-Bracket2 and [FS-Bracket3](/product/fs-bracket3/) for the FS2X3 and FS4X3 columns, and FI-ANG for the FI-SMS4 and FI-SMS6 surface-mount speakers (up to 10 kg). FI-ANG3 is the rigging mount listed for the FA-2X8TP line array. Speaker and microphone stands, Speakon cables and other adaptors are also available.',
    ],
    faq: [
      {
        q: 'Which bracket fits my speaker?',
        a: 'FP-BRACKET1 fits FP8, FP12, FP15 and their passive versions; FS-Bracket1 fits FS12 and FS15; FS-Bracket2 and FS-Bracket3 fit FS2X3 and FS4X3; FI-ANG fits FI-SMS4 and FI-SMS6 in black or white. FI-ANG3 is listed for the FA-2X8TP line array. [View FS-Bracket3](/product/fs-bracket3/).',
      },
      {
        q: 'How much weight can the brackets carry?',
        a: 'FP-BRACKET1 is rated up to 50 kg, FS-Bracket1 and FS-Bracket3 up to 40 kg, FS-Bracket2 up to 20 kg and FI-ANG up to 10 kg. Fix them into structural wall material with anchors rated for the load.',
      },
      {
        q: 'Can I aim the speaker after mounting?',
        a: 'Yes. FP-BRACKET1 turns -90° to +90° horizontally and tilts 0° to +30°; FI-ANG turns -90° to +90° and tilts -15° to +20°; FS-Bracket3 turns -40° to +40° and has six preset tilt positions from -35° to +32°.',
      },
    ],
    solutions: ['restaurant-cafe', 'retail-store', 'events-rental'],
  },
};
