// One-off corrections to product content, applied to an existing database.   npm run db:fixes
//
// deploy.sh runs this on every deploy. Each fix is applied once per database and then recorded in the
// content_fixes table, so later edits made in the admin are never overwritten by running it again.
// Fixes only touch the products they name, and only the columns they list (images only when a fix lists them).
import { connect } from './lib.mjs';

const plywoodRows = (rows) => [
  ...rows.filter(([label]) => !['IP Rating', 'Material', 'Color'].includes(label)),
  ['Material', 'Plywood cabinet, black textured finish'],
  ['Grille', 'Perforated metal'],
  ['Color', 'Black'],
];

const FIXES = [
  {
    // Partner feedback (WeChat, 2026-11-06): the speakers listed as FI-CC12 / FI-CC10 are the FI-CB8 / FI-CB10
    // (8 and 10 inch, there is no 12 inch), and the whole series is built in plywood, not 304 stainless steel.
    id: '2026-11-07-fi-cb-series-plywood',
    products: [
      {
        slug: 'fi-cc12',
        newSlug: 'fi-cb8',
        set: {
          title: 'FI-CB8',
          subtitle: '8 inch High Performance Coaxial Speaker',
          sort_order: 20,
          description:
            '<p>The FI-CB8 is a compact passive loudspeaker built around an 8-inch coaxial transducer: a ferrite magnet woofer with a 1-inch compression driver on the same axis, for a coherent point source with even coverage for voice and music.</p>' +
            '<p>The plywood cabinet with a black textured finish and a perforated metal grille is robust and acoustically inert, small and light, and quick to set up as a main speaker or as a fill.</p>',
          features: [
            '8 inch ferrite magnet woofer with 1 inch compression driver (coaxial)',
            '250 W power handling and up to 123 dB peak SPL',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Compact size and low weight, fast and easy setup',
            'Dual SpeakON NL4 for input and link',
          ],
          applications: ['Clubs, bars and restaurants, conference rooms, houses of worship, corporate and live events'],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive loudspeaker'],
                ['Transducer', '8" ferrite magnet woofer with 1" compression driver (coaxial)'],
                ['Frequency Response', '75 Hz - 20 kHz (-10 dB)'],
                ['Maximum SPL', '123 dB (peak)'],
                ['Power Handling', '250 W'],
                ['Coverage', 'V.90° x H.90°'],
                ['Connectors', '2x SpeakON NL4 (input and link)'],
                ['Nominal Impedance', '8 Ω'],
                ['Dimensions (W x H x D)', '260 x 270 x 230 mm (10.2 x 10.6 x 9.1 in)'],
                ['Weight', '8 kg (17.6 lb)'],
              ]),
            },
          ],
        },
      },
      {
        slug: 'fi-cc10',
        newSlug: 'fi-cb10',
        set: {
          title: 'FI-CB10',
          subtitle: '10 inch High Performance Coaxial Speaker',
          sort_order: 21,
          description:
            '<p>The FI-CB10 is the larger model of the FI-CB series. A 10-inch ferrite magnet woofer with a 1-inch compression driver on the same axis gives a compact, high-output point source with controlled coverage and a fuller low end.</p>' +
            '<p>The plywood cabinet with a black textured finish and a perforated metal grille, the Phoenix and dual SpeakON NL4 connectors make it equally at home in fixed installations and in portable professional sound systems.</p>',
          features: [
            '10 inch ferrite magnet woofer with 1 inch compression driver (coaxial)',
            '350 W power handling and up to 127 dB peak SPL',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Phoenix connector and dual SpeakON NL4 for easy system integration',
            'Pairs with the FI-CB8 for main and fill coverage',
          ],
          applications: [
            'Live sound and events, clubs, auditoriums, houses of worship, fixed installations and portable professional sound systems',
          ],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive loudspeaker'],
                ['Transducer', '10" ferrite magnet woofer with 1" compression driver (coaxial)'],
                ['Frequency Response', '65 Hz - 20 kHz (-10 dB)'],
                ['Maximum SPL', '127 dB (peak)'],
                ['Power Handling', '350 W'],
                ['Coverage', 'V.60° x H.90°'],
                ['Connectors', '1x Phoenix connector (4-pin Euroblock)<br>2x SpeakON NL4 (1+ 1- signal, 2+ 2- through)'],
                ['Nominal Impedance', '8 Ω'],
                ['Dimensions (W x H x D)', '310 x 320 x 260 mm (12.2 x 12.6 x 10.2 in)'],
                ['Weight', '11 kg (24.3 lb)'],
              ]),
            },
          ],
        },
      },
      {
        slug: 'fi-cc4',
        set: {
          description:
            '<p>FI-CC4 is a compact, high-performance full-range speaker built around a 4-inch neodymium driver. Its variable impedance (4 to 16 ohms) makes it easy to match to different amplifiers and installations, and the cabinet design reduces rear emission for better sound control and efficiency.</p>' +
            '<p>The plywood cabinet with a black textured finish and a perforated metal grille keeps it small and discreet, so the FI-CC4 suits fixed installations in hospitality, entertainment, theatres, broadcast, houses of worship and residential spaces.</p>',
          features: [
            '4 inch full-range driver with neodymium magnet',
            'Variable impedance: 4 ohm to 16 ohm, selectable',
            'Cabinet design reduces rear emission for better control and efficiency',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Wide 90° x 90° coverage',
            'Very compact: 112 x 112 x 95 mm, only 1.2 kg',
          ],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive loudspeaker'],
                ['Transducer', '4" neodymium magnet full range driver'],
                ['Frequency Response', '150 Hz - 20 kHz (-6 dB), with dedicated preset'],
                ['Maximum SPL', '122 dB (peak)'],
                ['Power Handling', '140 W'],
                ['Coverage', 'V.90° x H.90°'],
                ['Connector', '1x Phoenix connector (4-pin Euroblock)'],
                ['Nominal Impedance', '4 Ω - 16 Ω selectable'],
                ['Dimensions (W x H x D)', '112 x 112 x 95 mm (4.4 x 4.4 x 3.7 in)'],
                ['Weight', '1.2 kg (2.65 lb)'],
              ]),
            },
          ],
        },
      },
      {
        slug: 'fi-cc8',
        set: {
          description:
            '<p>The FI-CC8 is a compact, reliable and high-performance passive loudspeaker designed to give clear and powerful sound in a wide range of applications. With an 8-inch ferrite magnet full-range dual-cone transducer, it delivers natural voice and music reinforcement with extended frequency response and high output levels.</p>' +
            '<p>It is built in a durable plywood cabinet with a black textured finish and a perforated metal grille, and offers versatile connectivity: a Phoenix connector (4-pin Euroblock with speaker relaunch) and dual SpeakON NL4 connectors. The 16 ohm nominal impedance allows several units to be connected in parallel from a single amplifier channel.</p>',
          features: [
            '8 inch ferrite magnet full-range dual-cone transducer',
            '300 W power handling and up to 129 dB peak SPL',
            'Natural voice and music reinforcement with extended frequency response',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Phoenix connector and dual SpeakON NL4 for easy system integration',
            '16 ohm impedance: several units can share one amplifier channel',
          ],
          applications: ['Live sound, hospitality and entertainment venues, fixed and portable professional sound systems'],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive loudspeaker'],
                ['Transducer', '8" ferrite magnet full-range dual cone transducer'],
                ['Frequency Response', '120 Hz - 18 kHz (-6 dB), with dedicated preset'],
                ['Maximum SPL', '129 dB (peak)'],
                ['Power Handling', '300 W'],
                ['Coverage', 'V.90° x H.90°'],
                ['Connectors', '1x Phoenix connector (4-pin Euroblock) with speaker relaunch<br>2x SpeakON NL4 (1+ 1- signal, 2+ 2- through)'],
                ['Nominal Impedance', '16 Ω'],
                ['Dimensions (W x H x D)', '220 x 220 x 161 mm (8.7 x 8.7 x 6.3 in)'],
                ['Weight', '5.8 kg (14.3 lb)'],
              ]),
            },
          ],
        },
      },
      {
        // Only the material here; the model number changes in the next fix.
        slug: 'fi-sub210',
        set: {
          subtitle: '2x10 inch Passive Subwoofer',
          description:
            '<p>The FI-SUB210 is a compact powerhouse: a 10-inch ferrite magnet woofer and a 10-inch passive radiator deliver a precise bass response with high power and efficiency.</p>' +
            '<p>The plywood cabinet with a black textured finish and a perforated metal grille is robust and acoustically inert. With a frequency response from 40 Hz to 250 Hz it gives deep definition in the bass range. A passive low-pass filter is built in, so it can be driven without a dedicated preset for quick and easy installations. Movable rubber feet allow vertical, horizontal or up-firing placement, which makes it versatile from hospitality and corporate settings to residential use.</p>',
          features: [
            '10 inch ferrite magnet woofer plus 10 inch passive radiator',
            'Frequency response 40 Hz - 250 Hz',
            'Built-in passive low-pass filter: no dedicated preset needed',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Movable rubber feet for vertical, horizontal or up-firing placement',
          ],
          applications: ['Hospitality, corporate and residential installations, wherever a compact and powerful sub is needed'],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive subwoofer'],
                ['Transducer', '10" ferrite magnet woofer + 10" passive radiator'],
                ['Frequency Response', '40 Hz - 150 Hz (-6 dB), with dedicated preset<br>40 Hz - 250 Hz, with the built-in passive low-pass filter (no preset)'],
                ['Maximum SPL', '124 dB (peak)'],
                ['Rated Power', '400 W (peak)'],
                ['Coverage', 'Omni'],
                ['Connector', '1x Phoenix connector (4-pin Euroblock)'],
                ['Nominal Impedance', '4 Ω'],
                ['Dimensions (W x H x D)', '560 x 282 x 150 mm (22.0 x 11.1 x 5.9 in)'],
                ['Weight', '13 kg (28.7 lb)'],
              ]),
            },
          ],
        },
      },
      {
        slug: 'fi-sub215',
        set: {
          subtitle: '2x15 inch Passive Subwoofer',
          description:
            '<p>The FI-SUB215 brings the same design to a larger size: a 15-inch ferrite magnet woofer and a 15-inch passive radiator for deeper bass and higher output, in a plywood cabinet with a black textured finish and a perforated metal grille.</p>' +
            '<p>A built-in passive low-pass filter lets it be driven without a dedicated preset, and movable rubber feet allow standing, down-firing or up-firing placement. It is a versatile partner for the FI-CC and FI-CB series in larger venues and events.</p>',
          features: [
            '15 inch ferrite magnet woofer plus 15 inch passive radiator',
            'Deep bass: frequency response down to 32 Hz',
            'Built-in passive low-pass filter: no dedicated preset needed',
            'Plywood cabinet with black textured finish and perforated metal grille',
            'Natural partner of the FI-CC and FI-CB series',
          ],
          applications: ['Larger venues, clubs and events that need deep, powerful low frequencies'],
          specs: [
            {
              title: '',
              rows: plywoodRows([
                ['Type', 'Passive subwoofer'],
                ['Transducer', '15" ferrite magnet woofer + 15" passive radiator'],
                ['Frequency Response', '32 Hz - 150 Hz (-6 dB), with dedicated preset<br>32 Hz - 250 Hz, with the built-in passive low-pass filter (no preset)'],
                ['Maximum SPL', '128 dB (peak)'],
                ['Rated Power', '800 W (peak)'],
                ['Coverage', 'Omni'],
                ['Connector', '1x Phoenix connector (4-pin Euroblock)'],
                ['Nominal Impedance', '4 Ω'],
                ['Dimensions (W x H x D)', '840 x 420 x 230 mm (33.1 x 16.5 x 9.1 in)'],
                ['Weight', '38 kg (83.8 lb)'],
              ]),
            },
          ],
        },
      },
    ],
  },
];

FIXES.push({
  // The partner's "FI-SUB12U, FI-SUB15U" was a typo: the subs are the 2x10 and 2x15 inch models, FI-SUB10U / FI-SUB15U.
  id: '2026-11-07-fi-sub-u-models',
  products: [
    { slug: 'fi-sub210', newSlug: 'fi-sub10u', set: { title: 'FI-SUB10U' }, replace: [['FI-SUB210', 'FI-SUB10U']] },
    { slug: 'fi-sub215', newSlug: 'fi-sub15u', set: { title: 'FI-SUB15U' }, replace: [['FI-SUB215', 'FI-SUB15U']] },
  ],
});

FIXES.push({
  // "2x10 / 2x15" is one real woofer plus one passive radiator, not two woofers: say so in the subtitle.
  id: '2026-11-07-fi-sub-u-radiator',
  products: [
    { slug: 'fi-sub10u', set: { subtitle: '10 inch Passive Subwoofer with 10 inch Passive Radiator' } },
    { slug: 'fi-sub15u', set: { subtitle: '15 inch Passive Subwoofer with 15 inch Passive Radiator' } },
  ],
});

// Logo-free renders (no FROG-IS emboss on the side) replace the main shots; the straight front shots stay.
const shots = (main, front) => ['uploads/products/2026/10/' + main, 'uploads/products/2026/10/' + front];
FIXES.push({
  id: '2026-11-07-fi-series-renders',
  products: [
    { slug: 'fi-cc4', set: { images: shots('fi-cc4-1-70c86e.jpg', 'fi-cc4-2-b0e97b.jpg') } },
    { slug: 'fi-cc8', set: { images: shots('fi-cc8-1-8f9131.jpg', 'fi-cc8-2-59bc9c.jpg') } },
    { slug: 'fi-cb8', set: { images: shots('fi-cb8-1-6c00d1.jpg', 'fi-cb8-2-3931a3.jpg') } },
    { slug: 'fi-cb10', set: { images: shots('fi-cb10-1-68c2e7.jpg', 'fi-cb10-2-8a278b.jpg') } },
    { slug: 'fi-sub10u', set: { images: shots('fi-sub10u-1-b1bd4d.jpg', 'fi-sub10u-2-a09e7c.jpg') } },
    { slug: 'fi-sub15u', set: { images: shots('fi-sub15u-1-49cf1f.jpg', 'fi-sub15u-2-9b12a9.jpg') } },
  ],
});

// WordPress left the FS-Bracket1 with its post id as slug (/product/22827/); next.config.ts redirects the old address.
FIXES.push({
  id: '2026-11-07-fs-bracket1-slug',
  products: [{ slug: '22827', newSlug: 'fs-bracket1', set: {} }],
});

// Partner feedback (WeChat, 2026-11-08): real product photos and data sheets for eight models, and FI-CC4 / FI-CC8
// are not Frog-is products. Photos in uploads/products/2026/11, data sheets in uploads/documents/2026/11.
const photos = (slug, ids) => ids.map((id, i) => `uploads/products/2026/11/${slug}-${i + 1}-${id}.jpg`);
const sheet = (slug) => [{ label: 'Data sheet', file: `uploads/documents/2026/11/${slug}-data-sheet.pdf` }];
const paragraphs = (...texts) => texts.map((text) => `<p>${text}</p>`).join('\n');
const table = (rows) => [{ title: '', rows }];

const LINE_ARRAY_APPLICATIONS = [
  'Houses of worship and churches',
  'Conference rooms and boardrooms',
  'Auditoriums and lecture halls',
  'Airports, train stations, and transportation hubs',
  'Shopping malls and retail centers',
  'Hotels and hospitality venues',
  'Museums and exhibition halls',
  'Educational facilities and classrooms',
  'Sports facilities and gymnasiums',
  'Any installation requiring clear, even long-throw coverage',
];
const lineArray = ({ model, woofers, response, rms, peak, sensitivity, splCont, splPeak, vertical, size, weight }) => ({
  description: paragraphs(
    `The ${model} is a professional aluminum line array column speaker designed for precise, long-throw sound reinforcement in challenging acoustic environments. Featuring ${woofers} high-performance 3.5-inch woofers paired with a single 1-inch horn tweeter, the ${model} delivers a symmetrical, even coverage area with exceptional clarity and intelligibility.`,
    'The linear sound source effect prevents sound energy from decaying over distance, projecting sound farther than conventional point-source speakers. This results in less variance between near and far listening areas, creating a more uniform sound field throughout the venue.',
    `With controlled vertical dispersion, sound is directed only to the target audience area, minimizing reflections from ceilings and floors. Even in spaces with long reverberation times or poor acoustic conditions, the ${model} delivers clear, articulate audio. The built-in frequency division circuit uses premium ERSE electronic components for superior sound quality.`,
  ),
  features: [
    `Line Array Column Design: ${woofers}× 3.5" woofers + 1× 1" horn tweeter arranged side by side for symmetrical, even coverage.`,
    'Long-Throw Linear Source: Linear sound source effect reduces energy decay over distance, projecting sound farther with uniform coverage.',
    `Controlled Vertical Dispersion: ${vertical}° vertical coverage directs sound only to the target area, minimizing ceiling/floor reflections.`,
    'Wide Horizontal Coverage: 140° horizontal dispersion for broad audience coverage.',
    'Feedback Suppression: Low sound pressure attenuation at distance prevents near-field hot spots, increasing safe gain before feedback.',
    'Premium Crossover: Built-in frequency division circuit using ERSE electronic components for high-quality sound output.',
    'Aluminum Enclosure: Acoustically simulated aluminum cabinet with closed-box design, fine-sand UV-resistant powder coating.',
    'Adjustable Mounting Bracket: Vertical and horizontal angle adjustment allows precise positioning for any installation requirement.',
    'Protective Grille: Solid steel mesh grille with powder coating and internal acoustic filter.',
  ],
  applications: LINE_ARRAY_APPLICATIONS,
  specs: table([
    ['Model', model],
    ['Product Type', 'Aluminum Line Array Column Speaker'],
    ['System Configuration', `${woofers}× 3.5" Woofers + 1× 1" Horn Tweeter`],
    ['Frequency Response (-10 dB)', response],
    ['Rated Power (RMS)', `${rms} (continuous pink noise, 100 hours)`],
    ['Peak Power', peak],
    ['Sensitivity (1 W / 1 m)', sensitivity],
    ['Maximum SPL (1 m) Continuous', splCont],
    ['Maximum SPL (1 m) Peak', splPeak],
    ['Coverage Angle (-6 dB, V × H)', `${vertical}° × 140°`],
    ['Low-Frequency Driver', `${woofers}× 3.5" woofer, ferrite magnetic circuit, cloth-edge paper cone, high-temperature voice coil, FEA-optimized magnet structure`],
    ['High-Frequency Driver', '1× 1" tweeter, lightweight Kapton™ voice coil former, FEA-optimized neodymium magnet structure'],
    ['Enclosure Material', 'Acoustically simulated aluminum, closed-box design'],
    ['Finish', 'Fine-sand powder coating, UV-resistant'],
    ['Grille', 'Solid steel mesh, powder coating, internal acoustic filter'],
    ['Mounting', 'Vertical & horizontal angle-adjustable mounting bracket'],
    ['Crossover', 'Built-in frequency division circuit, ERSE components'],
    ['Dimensions (H × W × D)', size],
    ['Net Weight', weight],
  ]),
});

FIXES.push({
  id: '2026-11-09-gabriel-photos-and-data-sheets',
  products: [
    {
      slug: 'fi-cb8',
      set: {
        subtitle: 'Single 8 inch Two-Way Coaxial Full-Range Loudspeaker',
        images: photos('fi-cb8', ['f2e3a2', 'f33330', '6cd020', '0d9cd1']),
        files: sheet('fi-cb8'),
        description: paragraphs(
          'The FI-CB8 is a compact, high-performance single 8-inch two-way coaxial full-range loudspeaker engineered for near-field sound reinforcement. It integrates a 1-inch imported titanium diaphragm compression driver with a 44 mm voice coil and a direct-radiating 8-inch low-frequency transducer with a 50 mm voice coil, both featuring ferrite magnet structures.',
          'The coaxial configuration eliminates the acoustic path difference between drivers found in conventional loudspeakers, delivering uniform tonal balance and consistent coverage in the near field. An aluminum horn coupled with the woofer cone forms a wide-dispersion exponential high-frequency horn with an 80° (H) × 80° (V) coverage pattern. Utilizing advanced wavelet analysis technology, the crossover and driver structure are optimized to ensure that high and low frequencies arrive at the listener simultaneously, producing a natural, coherent soundstage.',
        ),
        features: [
          'Coaxial two-way design with a single 8" woofer and 1" titanium diaphragm compression driver for uniform near-field dispersion.',
          'Imported titanium diaphragm high-frequency driver delivers metallic clarity, high power handling and low distortion with refined, elegant tonality.',
          'Coaxial driver arrangement eliminates inter-driver path difference, ensuring consistent timbre across the listening area.',
          'Aluminum exponential horn combined with the woofer cone provides a wide 80° (H) × 80° (V) coverage angle.',
          'Wavelet-optimized crossover and driver structure align high and low frequency arrival times for natural, phase-coherent reproduction.',
          'Ferrite magnet structures on both drivers for reliable, consistent performance.',
          '10 × M8 rigging points and base mount support flexible flying and stand-mount installation.',
          'Dual NL4MP speakON connectors with 1+/1– full-range input for reliable professional connectivity.',
          'Compact enclosure footprint ideal for space-critical installations.',
        ],
        applications: [
          'Classrooms and educational facilities',
          'Conference rooms and meeting spaces',
          'Music venues, restaurants and lounges',
          'Small-scale home theater main loudspeakers',
          'Fill and auxiliary loudspeakers',
          'Front-fill and under-balcony applications',
          'Surround sound channels',
        ],
        specs: table([
          ['Model', 'FI-CB8'],
          ['System Type', 'Single 8" Two-Way Coaxial Full-Range Loudspeaker'],
          ['Frequency Response', '91 Hz – 20 kHz (-10 dB)'],
          ['Sensitivity (1 W / 1 m)', '93 dB'],
          ['Nominal Impedance', '8 Ω'],
          ['Rated Power (AES)', '300 W'],
          ['Low-Frequency Driver', '1 × 8" ferrite woofer, 50 mm voice coil'],
          ['High-Frequency Driver', '1 × 1" throat ferrite compression driver, 44 mm voice coil, titanium diaphragm'],
          ['Nominal Coverage (H × V)', '80° × 80°'],
          ['Maximum SPL', '116 dB (continuous) / 122 dB (peak)'],
          ['Rigging Hardware', '10 × M8 rigging points, base mount'],
          ['Input Connectors', '2 × NL4MP 4-pin speakON, 1+/1– full-range input'],
          ['Material', 'Plywood cabinet'],
          ['Grille', 'Perforated metal'],
          ['Dimensions (W × D × H)', '28 × 20 × 28 cm'],
          ['Net Weight', '8 kg'],
        ]),
      },
    },
    {
      slug: 'fi-sub10u',
      set: {
        subtitle: '10 inch Ultra-Compact Subwoofer with Passive Radiator',
        images: photos('fi-sub10u', ['ddd292', 'c1d7b3', '1549fb', 'd4cb3b']),
        files: sheet('fi-sub10u'),
        description: paragraphs(
          'The FI-SUB10U is an ultra-compact 10-inch subwoofer designed to deliver powerful, articulate low-frequency reinforcement in space-constrained environments. Featuring a long-excursion 10-inch ferrite woofer with a 50 mm voice coil paired with a 10-inch passive radiator, it significantly reduces low-frequency harmonic distortion for clean, transparent bass reproduction.',
          'Housed in a precision CNC-machined plywood enclosure with tight-tolerance dado joinery, the cabinet exhibits exceptional rigidity and effectively suppresses panel resonance, resulting in solid, pure low-frequency performance. Its compact form factor and versatile mounting options allow flexible placement without occupying valuable floor space, making it ideal for home theater, entertainment rooms and conference facilities.',
        ),
        features: [
          'Ultra-compact enclosure design with multiple mounting options for flexible, space-saving placement.',
          'Built-in 10" long-excursion ferrite woofer with 50 mm voice coil for deep, dynamic bass output.',
          'Equipped with a 10" passive radiator to greatly reduce low-frequency harmonic distortion for clean, transparent bass.',
          'Precision CNC-machined cabinet with tight-tolerance dado joinery for maximum structural rigidity.',
          'Highly rigid enclosure effectively suppresses panel resonance, delivering solid and pure low-frequency performance.',
          'Extended frequency response down to 25 Hz for immersive low-end coverage.',
          'Professional Phoenix connector for reliable, secure signal connection.',
          '4 Ω nominal impedance for efficient amplifier matching.',
        ],
        applications: [
          'Home theater low-frequency reproduction',
          'Entertainment rooms and karaoke lounges',
          'Conference rooms and meeting spaces',
          'Compact commercial audio installations',
          'Multi-room residential audio systems',
        ],
        specs: table([
          ['Model', 'FI-SUB10U'],
          ['System Type', '10" Ultra-Compact Subwoofer With Passive Radiator'],
          ['Frequency Response', '25 Hz – 250 Hz'],
          ['Sensitivity (1 W / 1 m)', '90 dB'],
          ['Nominal Impedance', '4 Ω'],
          ['Rated Power (AES)', '400 W'],
          ['Low-Frequency Driver', '1 × 10" ferrite woofer, 50 mm voice coil'],
          ['Passive Radiator', '1 × 10" passive radiator'],
          ['Maximum SPL', '114 dB (continuous) / 120 dB (peak)'],
          ['Input Connector', '1 × professional Phoenix connector'],
          ['Material', 'Plywood cabinet'],
          ['Grille', 'Perforated metal'],
          ['Dimensions (W × D × H)', '62.4 × 19.5 × 34 cm'],
          ['Net Weight', '12 kg'],
        ]),
      },
    },
    // Text and data sheet were already right; only the photos change.
    { slug: 'fi-sub6a', set: { images: photos('fi-sub6a', ['cfa651', '4cba61', '731229', '2f4241']) } },
    {
      slug: 'fs4ip',
      set: {
        subtitle: 'Aluminum Line Array Column (4 × 3.5"), IP65',
        images: photos('fs4ip', ['c020c4', '1dd8e5', '2c140d', '93864c']),
        files: sheet('fs4ip'),
        ...lineArray({
          model: 'FS4IP', woofers: 4, response: '130 Hz – 20 kHz', rms: '100 W', peak: '200 W', sensitivity: '95 dB',
          splCont: '115 dB', splPeak: '118 dB', vertical: 40, size: '51.4 × 9.7 × 10.0 cm', weight: '3.5 kg',
        }),
      },
    },
    {
      slug: 'fs8ip',
      create: { collection: 'slimline-array-speaker-systems', product_line: 'performance', sort_order: 8, is_new: 1 },
      set: {
        title: 'FS8IP',
        subtitle: 'Aluminum Line Array Column (8 × 3.5"), IP65',
        images: photos('fs8ip', ['c05f40', '4b0ba1', 'ed9e66', '4386a8']),
        files: sheet('fs8ip'),
        ...lineArray({
          model: 'FS8IP', woofers: 8, response: '120 Hz – 20 kHz', rms: '200 W', peak: '400 W', sensitivity: '97 dB',
          splCont: '120 dB', splPeak: '123 dB', vertical: 38, size: '86.5 × 9.7 × 10.0 cm', weight: '6.8 kg',
        }),
      },
    },
    {
      slug: 'fi-sms8-b-w',
      create: { collection: 'point-source-speakers', product_line: 'installation', sort_order: 10, is_new: 1 },
      set: {
        title: 'FI-SMS8 (B/W)',
        subtitle: 'Two-way surface mount speaker, 8", IP65',
        images: photos('fi-sms8-b-w', ['8bb9cf', 'c34961', 'ff4fde', '444067']),
        files: sheet('fi-sms8-b-w'),
        description: paragraphs(
          'The FI-SMS8 (B/W) is a high-performance two-way surface mount loudspeaker engineered for demanding commercial and residential audio installations. Featuring an elegant, contemporary enclosure design constructed from rugged ABS material with a powder-coated aluminum mesh grille, this speaker delivers uncompromising sound quality across any installation environment, indoors or outdoors.',
          'At its core, a precision-engineered 8-inch polypropylene woofer paired with a 1-inch titanium diaphragm tweeter produces wide dynamic range, high-fidelity sound reproduction, and exceptional voice intelligibility. With a broad frequency response of 40 Hz to 20 kHz and a sensitivity rating of 95 dB (1 W / 1 m), the FI-SMS8 (B/W) ensures consistent, even coverage with rich, detailed audio at any listening distance.',
          'The included heavy-duty C-shaped mounting bracket offers multi-position installation flexibility, allowing precise aiming and secure mounting in any orientation. Rated IP65 for dust and water ingress protection, the FI-SMS8 (B/W) is built to withstand the rigors of outdoor and high-humidity environments while maintaining long-term reliability and performance.',
        ),
        features: [
          'Two-Way Coherent Design: 8-inch polypropylene woofer and 1-inch titanium tweeter work in harmony to deliver rich, detailed sound across the full audio spectrum.',
          'Wide Frequency Response: 40 Hz – 20 kHz coverage ensures deep, punchy bass and crisp, sparkling highs for music and speech reproduction.',
          'High Sensitivity: 95 dB (1 W / 1 m) sensitivity enables efficient, high-output performance with minimal amplifier power.',
          '120 W Power Handling: Robust power handling capacity for high-SPL applications and dynamic program material.',
          'IP65 Weather Protection: Fully sealed enclosure design provides reliable operation in rain, humidity, dust, and extreme temperature conditions.',
          'Rugged ABS Enclosure: High-strength ABS cabinet resists impact, UV degradation, and environmental wear for years of dependable service.',
          'Powder-Coated Aluminum Grille: Corrosion-resistant metal grille protects drivers while maintaining acoustic transparency.',
          'Heavy-Duty C-Bracket: Included multi-position C-shaped mounting bracket enables flexible, secure installation and precise directional aiming.',
          'Dual Finish Options: Available in Black or White to seamlessly integrate with any architectural décor.',
          'Wide & Consistent Coverage: Engineered dispersion pattern delivers uniform sound coverage throughout the listening area, minimizing hot spots and dead zones.',
        ],
        applications: [
          'Retail stores and shopping centers',
          'Restaurants, bars, and music cafes',
          'Health clubs, gyms, and fitness centers',
          'Theme parks and outdoor entertainment venues',
          'Educational facilities and campuses',
          'Hospitality: hotels, resorts, and lounges',
          'Leisure venues and public spaces',
          'Indoor/outdoor foreground and background music systems',
          'Public address and paging systems',
          'Multi-room residential audio installation',
        ],
        specs: table([
          ['Model', 'FI-SMS8 (B/W)'],
          ['System Type', 'Two-Way Surface Mount Loudspeaker'],
          ['Frequency Response', '40 Hz – 20 kHz'],
          ['Sensitivity', '95 dB (1 W / 1 m)'],
          ['Power Handling', '120 W'],
          ['Low-Frequency Driver', '8" Woofer, Polypropylene Cone'],
          ['High-Frequency Driver', '1" Driver, Titanium Diaphragm'],
          ['Enclosure Material', 'High-Strength ABS'],
          ['Grille', 'Powder-Coated Aluminum Mesh'],
          ['Weather Protection', 'IP65 Rated'],
          ['Mounting', 'Heavy-Duty C-Bracket (Included), Multi-Position'],
          ['Finish / Color', 'Black / White'],
          ['Dimensions (H × W × D)', '44.0 × 30.0 × 29.0 cm'],
          ['Net Weight', '7.72 kg'],
        ]),
      },
    },
    {
      slug: 'fi-gs6dx',
      create: { collection: 'point-source-speakers', product_line: 'installation', sort_order: 15, is_new: 1 },
      set: {
        title: 'FI-GS6DX',
        subtitle: 'All-weather landscape speaker, 70 V / 100 V',
        images: photos('fi-gs6dx', ['290958', '9679c4', '53c14a', '2ec934', 'ed763d']),
        files: sheet('fi-gs6dx'),
        description: paragraphs(
          'The FI-GS6DX is a premium all-weather landscape loudspeaker engineered for outdoor gardens, parks, resorts, and commercial landscapes. Designed to blend seamlessly into natural surroundings while delivering rich, full-range audio, this speaker features a rugged weather-resistant enclosure that withstands rain, snow, UV exposure, and extreme temperature fluctuations.',
          'At its heart, a 6.5-inch polypropylene cone woofer paired with a 1-inch PET tweeter produces clear, balanced sound with a frequency response of 75 Hz to 20 kHz. The built-in 70 V / 100 V constant voltage transformer with multiple power taps allows flexible integration into distributed audio systems, making it ideal for large-scale outdoor installations requiring consistent coverage across extended areas.',
          'The FI-GS6DX supports both above-ground and below-ground installation options, offering installers maximum flexibility in landscape design. With its 360-degree sound dispersion and durable construction, the FI-GS6DX delivers reliable, high-quality background music and paging for any outdoor environment.',
        ),
        features: [
          'All-Weather Durability: Rugged weather-resistant enclosure designed for permanent outdoor installation, resistant to rain, snow, UV, and temperature extremes.',
          '6.5" Polypropylene Woofer: High-quality P.P. cone woofer delivers warm, punchy bass with excellent weather resistance and long-term reliability.',
          '1" PET Tweeter: Polyethylene terephthalate dome tweeter provides crisp, detailed highs with smooth off-axis response.',
          '70 V / 100 V Constant Voltage: Built-in multi-tap transformer supports both 70 V and 100 V distributed audio systems for long cable runs and multi-speaker installations.',
          'Multiple Power Taps: 100 V: 60 W / 30 W / 15 W; 70 V: 60 W / 30 W / 15 W / 7.4 W, selectable via rear-panel switch for precise power matching.',
          '8 Ω Low-Impedance Mode: Also supports direct 8 Ω connection for low-impedance amplifier setups.',
          '360° Sound Dispersion: Omnidirectional radiation pattern provides even, consistent coverage across the listening area without hot spots.',
          'Dual Installation Options: Can be installed above ground on a mounting base or partially buried below ground level for a discreet, natural look.',
          'Wide Frequency Response: 75 Hz – 20 kHz coverage ensures rich, detailed reproduction of both music and speech.',
          'Landscape-Friendly Design: Low-profile form factor blends into garden settings while delivering professional-grade audio performance.',
        ],
        applications: [
          'Residential gardens, patios, and backyards',
          'Hotels, resorts, and pool areas',
          'Public parks, botanical gardens, and zoos',
          'Golf courses and country clubs',
          'Theme parks and outdoor entertainment venues',
          'Shopping mall outdoor plazas and courtyards',
          'Restaurants and cafes with outdoor seating',
          'Campus grounds and educational facilities',
          'Distributed background music and paging systems',
          'Outdoor weddings and event spaces',
        ],
        specs: table([
          ['Model', 'FI-GS6DX'],
          ['Product Type', 'All-Weather Landscape Speaker'],
          ['Low-Frequency Driver', '6.5" P.P. (Polypropylene) Cone Woofer'],
          ['High-Frequency Driver', '1" PET Tweeter'],
          ['Frequency Response', '75 Hz – 20 kHz'],
          ['Sensitivity', '80 dB'],
          ['Nominal Impedance', '8 Ω'],
          ['Power Tap (100 V Line)', '60 W / 30 W / 15 W (selectable)'],
          ['Power Tap (70 V Line)', '60 W / 30 W / 15 W / 7.4 W (selectable)'],
          ['Dispersion', '360° Omnidirectional'],
          ['Installation', 'Above-ground or below-ground level'],
          ['Dimensions (H × Diameter)', '52.0 × 33.0 cm'],
          ['Base Diameter', '27.0 cm'],
        ]),
      },
    },
    {
      slug: 'fi-mdx8',
      create: { collection: 'ceiling-speakers', product_line: 'installation', sort_order: 9, is_new: 1 },
      set: {
        title: 'FI-MDX8',
        subtitle: '3-way ceiling speaker with dual passive radiators',
        images: photos('fi-mdx8', ['db05af', '8bc9ee', 'e04b44', '587540', '15425e']),
        files: sheet('fi-mdx8'),
        description: paragraphs(
          'The FI-MDX8 is a high-performance 3-way ceiling loudspeaker engineered for premium background music and paging applications in commercial and residential spaces. Featuring an elegant, ultra-slim design with a built-in enclosure, this speaker delivers exceptional sound quality while maintaining a discreet, flush-mount profile that blends seamlessly into any ceiling.',
          'At its core, a high-quality fiber cone woofer is paired with a PEI film tweeter and dual passive radiators to produce rich, full-range audio with deep bass response and crisp highs. With a rated power of 80 W, a frequency response of 45 Hz to 20 kHz, and a sensitivity of 90 ± 3 dB, the FI-MDX8 delivers powerful, detailed sound that fills any room with clarity and warmth.',
          'The ultra-thin built-in chamber design ensures easy installation in standard ceiling cavities, while the precision-engineered crossover network guarantees coherent phase response and seamless driver integration. Ideal for hotels, restaurants, retail stores, offices, and high-end residential installations, the FI-MDX8 combines Italian design aesthetics with professional acoustic performance.',
        ),
        features: [
          '3-Way Acoustic Design: Fiber cone woofer, PEI film tweeter, and dual passive radiators work together for full-range, detailed sound reproduction.',
          '80 W High Power Handling: Robust 80 W rated power capacity delivers high-SPL performance for demanding commercial environments.',
          'Wide Frequency Response: 45 Hz – 20 kHz coverage ensures deep, impactful bass and sparkling, extended highs for music and speech.',
          'High Sensitivity: 90 ± 3 dB sensitivity enables efficient, high-output performance with minimal amplifier power.',
          'Dual Passive Radiators: Two 5090 passive radiators extend low-frequency response and enhance bass depth without increasing enclosure size.',
          'Ultra-Thin Built-In Chamber: Compact integrated enclosure design fits standard ceiling depths for quick, hassle-free installation.',
          'PEI Film Tweeter: High-quality PEI diaphragm tweeter delivers smooth, detailed high frequencies with excellent dispersion.',
          'Fiber Cone Woofer: Premium fiber cone woofer provides warm, natural midrange and tight, well-defined bass.',
          'Flush-Mount Aesthetics: Slim 90 mm depth with 232 mm outer diameter for a clean, discreet ceiling appearance.',
          'Italy Design: Italian-inspired design and engineering, combining elegant aesthetics with professional acoustic performance.',
        ],
        applications: [
          'Hotels, resorts, and hospitality venues',
          'Restaurants, cafes, and bars',
          'Retail stores and shopping centers',
          'Offices, boardrooms, and conference spaces',
          'Lobbies, atriums, and public areas',
          'Educational facilities and classrooms',
          'Healthcare facilities and waiting areas',
          'High-end residential multi-room audio',
          'Background music and paging systems',
          'Distributed commercial audio installations',
        ],
        specs: table([
          ['Model', 'FI-MDX8'],
          ['System Type', '3-Way Ceiling Loudspeaker'],
          ['Rated Power', '80 W'],
          ['Nominal Impedance', '8 Ω'],
          ['Frequency Response', '45 Hz – 20 kHz'],
          ['Sensitivity', '90 ± 3 dB'],
          ['Low-Frequency Driver', 'High-Quality Fiber Cone Woofer'],
          ['High-Frequency Driver', 'PEI Film Tweeter'],
          ['Passive Radiators', 'Dual 5090 Passive Radiators'],
          ['Enclosure', 'Built-In Ultra-Thin Chamber'],
          ['Cutout Diameter', '200 – 205 mm'],
          ['Outer Dimensions (D × H)', '232 × 90 mm'],
          ['Net Weight', '1.2 kg'],
          ['Packaging (1 pc)', 'Color box, 26 × 26 × 12.5 cm, 1.56 kg'],
          ['Packaging (10 pcs)', 'Carton, 65 × 31 × 56.5 cm, 16.72 kg'],
        ]),
      },
    },
    // Not Frog-is products: hidden (kept in the admin); next.config.ts sends the old addresses to Point source.
    { slug: 'fi-cc4', set: { is_active: 0 } },
    { slug: 'fi-cc8', set: { is_active: 0 } },
  ],
});

// Partner (WeChat, 2026-11-09 13:23): new photos for the FI-SUB10 / FI-SUB12 subs (new cabinet and badge). The rear
// shot is the passive SpeakON panel, so the active models get the other three; FI-SUB10A keeps its amplifier rear shot.
FIXES.push({
  id: '2026-11-09-fi-sub10-sub12-photos',
  products: [
    { slug: 'fi-sub10p', set: { images: photos('fi-sub10p', ['2614f0', '7f9955', 'b221ef', 'dc75a9']) } },
    { slug: 'fi-sub12p', set: { images: photos('fi-sub12p', ['28096b', '818128', 'c227a7', 'a0ac4b']) } },
    {
      slug: 'fi-sub10a',
      set: { images: [...photos('fi-sub10a', ['3cecb0', '2740b3', 'c87e7c']), 'uploads/products/2026/10/fi-sub10a-3-c59355.jpg'] },
    },
    { slug: 'fi-sub12a', set: { images: photos('fi-sub12a', ['b3c226', '63a017', 'b9c171']) } },
  ],
});

// Partner (WeChat, 2026-11-09 10:48): retouch the side "FROG-IS" out of the FI-SUB10U real photos (done for the
// FI-CB8 too, same cabinet family); the user also asked for a darker black level (gamma 1.5) on these photos.
FIXES.push({
  id: '2026-11-09-sub10u-cb8-retouched',
  products: [
    { slug: 'fi-sub10u', set: { images: photos('fi-sub10u', ['7e85f0', 'e0cb05', '55a8d7', 'e45086']) } },
    { slug: 'fi-cb8', set: { images: photos('fi-cb8', ['2a2c57', 'feec9a', '56b925', '7ebdd6']) } },
  ],
});

// FI-CC4/CC8 are hidden (not Frog-is products): the FI-SUB15U copy no longer names the FI-CC series.
FIXES.push({
  id: '2026-11-17-sub15u-no-fi-cc',
  products: [{ slug: 'fi-sub15u', replace: [['the FI-CC and FI-CB series', 'the FI-CB series']] }],
});

// Partner (WeChat 2026-11-09 21:27): the antenna splitter belongs with the wireless microphones, after the antenna.
FIXES.push({
  id: '2026-11-17-fi-sp-to-microphones',
  products: [{ slug: 'fi-sp', collection: 'microphones-headphones', set: { sort_order: 11 } }],
});

// Partner (WeChat 2026-11-14, Tri): list products by family, then by size from small to big
// (e.g. the whole FI-CT family FI-CT4IP .. FI-CT15P together). One list per collection, in display order.
const FAMILY_ORDER = {
  'point-source-speakers': ['fi-ct4ip', 'fi-ct5', 'fi-ct6ip', 'fi-ct8', 'fi-ct8x2', 'fi-ct15p', 'fi-cb8', 'fi-cb10',
    'fp8', 'fp8p', 'fp12', 'fp12p', 'fp15', 'fp15p', 'fi-sms4-b-w', 'fi-sms6-b-w', 'fi-sms6eco', 'fi-sms6pro',
    'fi-sms8-b-w', 'fi-gs6dx', 'fi-m50', 'fi-cc4', 'fi-cc8'],
  'slimline-array-speaker-systems': ['fs2x3', 'fs4x3', 'fs4d', 'fs4ip', 'fs8ip', 'fs12-array', 'fs15-array', 'fs12', 'fs15'],
  'high-performance-array-speaker-systems': ['fa-x4t', 'fa-2x6t', 'fa-2x8a', 'fa-2x8tp', 'fa-2x10s', 'fa-3x10t'],
  'ceiling-speakers': ['fi-cs2w', 'fi-cs3', 'fi-cs4w', 'fi-cs5w', 'fi-cs6w', 'fi-cs6d', 'fi-cs6bt', 'fi-cs8w', 'fi-cs8d',
    'fi-hps5w-b', 'fi-hps6w-b', 'fi-mdx8'],
  subwoofers: ['sub6p', 'fi-sub6a', 'csub6p', 'fi-sub10p', 'fi-sub10a', 'fi-sub10u', 'fi-sub12ip', 'fi-sub12p', 'fi-sub12a',
    'fi-sub15u', 'fi-sub18a', 'fs-sub12', 'fs-sub12p', 'fs-sub15', 'fs-sub15p', 'fa-sub18x2p', 'fi-sub21p'],
  'amplifier-mixer': ['fi-amp4d', 'fi-amp2', 'fi-amp4', 'fi-amp8', 'fi-amp4k', 'fi-amp300x2v', 'fi-amp500x2', 'fi-amp500x2v',
    'fi-amp850x2', 'fi-amp300dp', 'fi-amp600dsp', 'fi-amp850dsp', 'fi-amp1200dsp', 'ttm-series', 'fi-amp350ktv',
    'fi-p4x6k', 'fi-p4x8-2', 'fi-dsp1616', 'fi-mix6', 'fi-mix8', 'fi-mix8a', 'fi-mix16', 'fi-mix24', 'fi-pow8'],
};
// Partner (WeChat, Gabriel): flagship project, to be featured prominently on the website.
const ZJ = (n) => `uploads/posts/2026/11/zhejiang-buddhist-academy-${n}.jpg`;
FIXES.push({
  id: '2026-11-18-post-zhejiang-buddhist-academy',
  posts: [{
    slug: 'zhejiang-buddhist-academy-mahavira-hall',
    title: 'Zhejiang Buddhist Academy: Frog-is sound for the Mahavira Hall',
    excerpt: 'The most prestigious Buddhist institute in Zhejiang Province chose four Frog-is FS12 column arrays for its Mahavira Hall: clear speech and chanting for every row, with speakers that almost disappear into the architecture.',
    featured_image: ZJ(1),
    published_at: '2026-11-18 09:00:00',
    content: [
      '<p>The Zhejiang Buddhist Academy is the most prestigious Buddhist institute in Zhejiang Province, and its temple is regularly visited by senior officials and guests from across China. For the audio installation in the Academy\'s Mahavira Hall (the Great Hall of the Buddha), Frog-is supplied <strong>four FS12 column arrays</strong>.</p>',
      `<img alt="Mahavira Hall of the Zhejiang Buddhist Academy" src="${ZJ(1)}"/>`,
      '<p>A great hall like this is a demanding room: hard wooden floors, high timber ceilings and long rows of meditation benches. The slim FS12 columns focus the sound on the seating area instead of the ceiling, so speech, chanting and ceremonies stay clear and natural from the altar to the last row, at a comfortable level.</p>',
      `<img alt="The hall seen from the side, rows of benches facing the altar" src="${ZJ(3)}"/>`,
      `<img alt="Frog-is FS12 column array mounted on a pillar" src="${ZJ(6)}"/>`,
      '<p>Mounted flat on the pillars and finished in a light colour, the columns blend into the white and timber architecture, keeping the attention on the hall itself.</p>',
      `<img alt="Wide view of the Mahavira Hall" src="${ZJ(5)}"/>`,
      `<img alt="The Mahavira Hall from outside" src="${ZJ(2)}"/>`,
      '<p>Products used: <a href="/product/fs12-array/">FS12 column array</a> (4 pcs).</p>',
    ].join('\n'),
  }],
});

// The server clock is UTC: 09:00 was still in the future there, so the post stayed hidden until then.
FIXES.push({
  id: '2026-11-18-zhejiang-post-time',
  postDates: [{ slug: 'zhejiang-buddhist-academy-mahavira-hall', published_at: '2026-11-18 00:00:00' }],
});

FIXES.push({
  id: '2026-11-18-family-size-order',
  products: Object.values(FAMILY_ORDER).flatMap((slugs) => slugs.map((slug, i) => ({ slug, set: { sort_order: i + 1 } }))),
});

// Logo rule (partner, WeChat 2026-11-14): Installation = white badge + green frog, Performance/Portable = black badge + white frog.
// Retouched speaker photos saved under new names (-lg26) so caches pick them up; originals stay on disk.
FIXES.push({
  id: '2026-11-18-speaker-logo-badges',
  products: [
    { slug: 'fi-sub6a', set: { images: ["uploads/products/2026/11/fi-sub6a-1-cfa651-lg26.jpg", "uploads/products/2026/11/fi-sub6a-2-4cba61-lg26.jpg", "uploads/products/2026/11/fi-sub6a-3-731229.jpg", "uploads/products/2026/11/fi-sub6a-4-2f4241.jpg"] } },
    { slug: 'fi-sms6eco', set: { images: ["uploads/products/2026/10/fi-sms6eco-1-16e9f3-lg26.jpg", "uploads/products/2026/10/fi-sms6eco-2-dc52de-lg26.jpg", "uploads/products/2026/10/fi-sms6eco-3-5a5075.jpg", "uploads/products/2026/10/fi-sms6eco-4-787755.jpg", "uploads/products/2026/10/fi-sms6eco-5-d50250-lg26.jpg", "uploads/2026/08/FI-SMS6ECO-06-lg26.jpg", "uploads/2026/08/FI-SMS6ECO-07.jpg", "uploads/2026/08/FI-SMS6ECO-08.jpg"] } },
    { slug: 'fi-m50', set: { images: ["uploads/products/2026/10/fi-m50-1-5b3459-lg26.jpg", "uploads/products/2026/10/fi-m50-2-601d15-lg26.jpg", "uploads/2024/06/FI-M50-3.jpg", "uploads/products/2026/10/fi-m50-4-7c0367.jpg"] } },
    { slug: 'fi-sms6-b-w', set: { images: ["uploads/products/2026/10/fi-sms6-b-w-1-8ba484-lg26.jpg", "uploads/products/2026/10/fi-sms6-b-w-2-28a429-lg26.jpg", "uploads/2024/03/FI-SMS6-3.jpg", "uploads/2024/03/FI-SMS6-4-lg26.jpg", "uploads/2024/03/FI-SMS6-5-lg26.jpg", "uploads/2024/03/FI-SMS6-6.jpg"] } },
    { slug: 'fs4x3', set: { images: ["uploads/2023/11/FS4X3-1-lg26.jpg", "uploads/2023/11/FS4X3-2-lg26.jpg", "uploads/2023/11/FS4X3-3.jpg", "uploads/2023/11/FS4X3W-1-lg26.jpg", "uploads/2023/11/FS4X3W-2-lg26.jpg", "uploads/2023/11/FS4X3W-3.jpg"] } },
    { slug: 'fs2x3', set: { images: ["uploads/2023/11/FS2X3-1-lg26.jpg", "uploads/2023/11/FS2X3-2-lg26.jpg", "uploads/2023/11/FS2X3-3.jpg", "uploads/2023/11/FS2X3W-1-lg26.jpg", "uploads/2023/11/FS2X3W-2-lg26.jpg", "uploads/2023/11/FS2X3W-3.jpg"] } },
    { slug: 'fi-sub21p', set: { images: ["uploads/products/2026/10/fi-sub21p-1-1d1749-lg26.jpg", "uploads/2023/09/FI-SUB21P-2-1.jpg", "uploads/2023/09/FI-SUB21P-3-1.jpg", "uploads/2023/09/FI-SUB21P-4.jpg"] } },
    { slug: 'fa-2x6t', set: { images: ["uploads/2023/08/FA-2X6T-lg26.jpg", "uploads/2023/08/FA-2X6T-a-lg26.jpg", "uploads/2023/08/FA-2X6T-b-lg26.jpg", "uploads/2023/08/FA-2X6T-c-lg26.jpg", "uploads/2023/08/FA-2X6T-d.jpg"] } },
    { slug: 'fa-2x10s', set: { images: ["uploads/2023/08/FA-2X10S-lg26.jpg", "uploads/2023/08/FA-2X10S-3-lg26.jpg", "uploads/2023/08/FA-2X10S-1-lg26.jpg", "uploads/2023/08/FA-2X10S-1-1-lg26.jpg", "uploads/2023/08/FA-2X10S-2-1-lg26.jpg", "uploads/2023/08/FA-2X10S-3-1-lg26.jpg", "uploads/2023/08/FA-2X10S-4.jpg"] } },
    { slug: 'fs12-array', set: { images: ["uploads/2023/08/FS12-Array-lg26.jpg"] } },
    { slug: 'fs15-array', set: { images: ["uploads/2023/08/FS12-Array-lg26.jpg"] } },
    { slug: 'fs-sub15p', set: { images: ["uploads/2018/09/FS-SUB15-1-lg26.jpg"] } },
    { slug: 'fs-sub15', set: { images: ["uploads/2018/09/FS-SUB15-1-lg26.jpg", "uploads/products/2026/10/fs-sub15-2-8a10b1.jpg"] } },
    { slug: 'fs-sub12p', set: { images: ["uploads/2018/09/FS-SUB12-1-1-lg26.jpg"] } },
    { slug: 'fs-sub12', set: { images: ["uploads/2018/09/FS-SUB12-1-1-lg26.jpg", "uploads/2018/09/FS-SUB15-2-1.jpg"] } },
    { slug: 'fi-sms4-b-w', set: { images: ["uploads/2018/08/FI-SMS4B-1-1-lg26.jpg", "uploads/2018/08/FI-SMS4B-2-1-lg26.jpg", "uploads/2018/08/FI-SMS4B-3-1.jpg", "uploads/2018/08/FI-SMS4B-4-1-lg26.jpg", "uploads/2018/08/FI-SMS4B-5-lg26.jpg", "uploads/2018/08/FI-SMS4B-6.jpg"] } },
    { slug: 'fs15', set: { images: ["uploads/products/2026/10/fs15-1-52816f-lg26.jpg"] } },
    { slug: 'fs12', set: { images: ["uploads/2023/08/FS12-lg26.jpg"] } },
    { slug: 'fi-sms8-b-w', set: { images: ["uploads/products/2026/11/fi-sms8-b-w-1-8bb9cf-lg26.jpg", "uploads/products/2026/11/fi-sms8-b-w-2-c34961-lg26.jpg", "uploads/products/2026/11/fi-sms8-b-w-3-ff4fde.jpg", "uploads/products/2026/11/fi-sms8-b-w-4-444067.jpg"] } },
    { slug: 'fi-mdx8', set: { images: ["uploads/products/2026/11/fi-mdx8-1-db05af-lg26.jpg", "uploads/products/2026/11/fi-mdx8-2-8bc9ee-lg26.jpg", "uploads/products/2026/11/fi-mdx8-3-e04b44.jpg", "uploads/products/2026/11/fi-mdx8-4-587540.jpg", "uploads/products/2026/11/fi-mdx8-5-15425e.jpg"] } },
  ],
});

// Rack amplifier photos were the old WordPress 492 px shots (the 1U body only ~90 px tall), blurry once the gallery
// scales them up. Same views taken from the photos embedded in each product's data sheet PDF (1300-5600 px).
FIXES.push({
  id: '2026-11-23-amp-photos-from-data-sheets',
  products: [
    { slug: 'fi-amp8', set: { images: ["uploads/products/2026/10/fi-amp8-1-2abc96.jpg", "uploads/products/2026/11/fi-amp8-2-2c2dde.jpg", "uploads/2018/08/FI-AMP8-3.jpg"] } },
    { slug: 'fi-amp2', set: { images: ["uploads/products/2026/11/fi-amp2-1-b26e6f.jpg", "uploads/products/2026/11/fi-amp2-2-8f6c8e.jpg", "uploads/products/2026/11/fi-amp2-3-e34e41.jpg"] } },
    { slug: 'fi-amp4', set: { images: ["uploads/products/2026/11/fi-amp4-1-33ebe6.jpg", "uploads/products/2026/11/fi-amp4-2-e88286.jpg", "uploads/products/2026/11/fi-amp4-3-6782df.jpg"] } },
    { slug: 'fi-amp850dsp', set: { images: ["uploads/products/2026/11/fi-amp850dsp-1-b9a4ca.jpg", "uploads/products/2026/10/fi-amp850dsp-2-13544d.jpg", "uploads/products/2026/11/fi-amp850dsp-3-ba01a8.jpg"] } },
    { slug: 'fi-amp1200dsp', set: { images: ["uploads/products/2026/11/fi-amp1200dsp-1-e38674.jpg", "uploads/products/2026/11/fi-amp1200dsp-2-fba250.jpg", "uploads/products/2026/11/fi-amp1200dsp-3-44e306.jpg"] } },
    { slug: 'fi-amp500x2', set: { images: ["uploads/products/2026/11/fi-amp500x2-1-a94ac5.jpg", "uploads/products/2026/11/fi-amp500x2-2-ce7a3a.jpg", "uploads/products/2026/10/fi-amp500x2-3-673e84.jpg"] } },
    { slug: 'fi-amp850x2', set: { images: ["uploads/products/2026/11/fi-amp500x2-1-a94ac5.jpg", "uploads/products/2026/11/fi-amp500x2-2-ce7a3a.jpg", "uploads/products/2026/10/fi-amp850x2-3-c8c0b6.jpg"] } },
    { slug: 'fi-dsp1616', set: { images: ["uploads/products/2026/11/fi-dsp1616-1-e87db7.jpg", "uploads/products/2026/11/fi-dsp1616-2-782160.jpg"] } },
  ],
});

// FI-AMP600DSP showed copies of the FI-AMP1200DSP photos; the user chose the data sheet photos instead
// (slotted chassis of the 300/850DSP family; the front label there reads FI-AMP300DSP).
FIXES.push({
  id: '2026-11-23-amp600dsp-data-sheet-photos',
  products: [
    { slug: 'fi-amp600dsp', set: { images: ["uploads/products/2026/11/fi-amp600dsp-1-75957d.jpg", "uploads/products/2026/11/fi-amp600dsp-2-0a9073.jpg", "uploads/products/2026/11/fi-amp600dsp-3-48c6c7.jpg"] } },
  ],
});

// Partner (WeChat, Gabriel 2026-12-03): new 8" in-ceiling subwoofer FI-SUB8CS, which takes the place of the discontinued
// FI-CSUB6P (hidden, kept in the admin; next.config.ts sends its old address here). Not published until the partner
// confirms them: colour (the sheet says black, the photos show a white grille) and weight (not given).
FIXES.push({
  id: '2026-12-04-fi-sub8cs-replaces-csub6p',
  products: [
    {
      slug: 'fi-sub8cs',
      create: { collection: 'subwoofers', product_line: 'installation', sort_order: 3, is_new: 1 },
      set: {
        title: 'FI-SUB8CS',
        subtitle: '8 inch in-ceiling subwoofer with front-mounted terminal',
        images: [
          'uploads/products/2026/12/fi-sub8cs-1-a335ff.jpg',
          'uploads/products/2026/12/fi-sub8cs-2-ab0487.jpg',
          'uploads/products/2026/12/fi-sub8cs-3-205bca.jpg',
          'uploads/products/2026/12/fi-sub8cs-4-e93753.jpg',
        ],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-sub8cs-data-sheet.pdf' }],
        description: paragraphs(
          'The FI-SUB8CS is an 8-inch in-ceiling subwoofer built to extend the low end of distributed ceiling systems without complicating the installation. A single 8-inch woofer delivers 150 W continuous and 300 W peak at 8 Ω, with 90 dB (1 W / 1 m) sensitivity and an effective range of 40 Hz to 1 kHz, for high sound pressure levels and wide dynamics with background music, paging and multimedia programmes.',
          'The grille is held by at least ten N42 high-strength magnets and metal clips, for fast, tool-free access to the driver and wiring. Mounting protection is layered: the driver is reinforced in the baffle, and both the steel back can and the grille have their own safety rope.',
          'The front-mounted Phoenix terminal keeps all connections at the front of the unit, so cables can be connected and tested before the loudspeaker is lifted into the ceiling.',
        ),
        features: [
          '8" Woofer, 150 W: Single 8" low-frequency driver, 8 Ω nominal impedance, 300 W peak power.',
          'Deep Low-Frequency Range: Effective range 40 Hz – 1 kHz with 90 dB (1 W / 1 m) sensitivity.',
          'High SPL & Wide Dynamics: High output and dynamic response for background music, paging and multimedia playback.',
          'Front-Terminal Design: Front-mounted Phoenix terminal keeps the wiring accessible during commissioning.',
          'Magnetic Grille: At least ten N42 high-strength magnets plus metal clips hold the grille firmly and allow tool-free removal.',
          'Layered Mounting Protection: Reinforced driver fixing, a steel safety rope on the back can and a safety rope on the grille.',
          'Etched Metal Grille: Metal mesh grille with a clean, low-profile architectural finish.',
          'Steel Back Can: Steel rear enclosure for structural rigidity and stable acoustic performance.',
        ],
        applications: [
          'In-ceiling background music and paging systems',
          'Conference rooms and boardrooms',
          'Hotels, retail and restaurants',
          'Auditoriums, classrooms and multipurpose spaces',
        ],
        specs: table([
          ['Model', 'FI-SUB8CS'],
          ['System Type', '8" In-Ceiling Subwoofer'],
          ['Driver', '1 × 8" woofer'],
          ['Nominal Impedance', '8 Ω'],
          ['Rated Power', '150 W (8 Ω)'],
          ['Peak Power', '300 W'],
          ['Effective Frequency Range', '40 Hz – 1 kHz'],
          ['Sensitivity (1 W / 1 m)', '90 dB'],
          ['Grille', 'Etched metal mesh, at least 10 × N42 magnets with metal clips'],
          ['Rear Shell', 'Steel'],
          ['Mounting Clips', 'Zinc alloy'],
          ['Terminal', 'Front-mounted Phoenix terminal'],
          ['Safety Devices', 'Reinforced driver fixing, steel safety rope (back can), safety rope (grille)'],
          ['Cutout Diameter', '320 mm'],
          ['Grille Outside Diameter', '375 mm (max.)'],
          ['Recessed Depth', '243.2 mm'],
          ['Overall Height', '258.1 mm'],
          ['Mounting Thickness', '10 – 50 mm'],
        ]),
      },
    },
    { slug: 'csub6p', set: { is_active: 0 } },
  ],
});

// Partner (WeChat, Gabriel 2026-11-24): all point source speakers carry the black and silver badge of the FP series.
// SMS4, SMS6, SMS8 and M50 go back to their original photos (the real badge is already black and silver);
// SMS6(ECO) and SMS6(PRO) are retouched (-bk26). Replaces 2026-11-18-speaker-logo-badges for these products.
FIXES.push({
  id: '2026-12-04-point-source-black-silver-badges',
  products: [
    { slug: 'fi-sms4-b-w', set: { images: [
        'uploads/2018/08/FI-SMS4B-1-1.jpg',
        'uploads/2018/08/FI-SMS4B-2-1.jpg',
        'uploads/2018/08/FI-SMS4B-3-1.jpg',
        'uploads/2018/08/FI-SMS4B-4-1.jpg',
        'uploads/2018/08/FI-SMS4B-5.jpg',
        'uploads/2018/08/FI-SMS4B-6.jpg',
      ] } },
    { slug: 'fi-sms6-b-w', set: { images: [
        'uploads/products/2026/10/fi-sms6-b-w-1-8ba484.jpg',
        'uploads/products/2026/10/fi-sms6-b-w-2-28a429.jpg',
        'uploads/2024/03/FI-SMS6-3.jpg',
        'uploads/2024/03/FI-SMS6-4.jpg',
        'uploads/2024/03/FI-SMS6-5.jpg',
        'uploads/2024/03/FI-SMS6-6.jpg',
      ] } },
    { slug: 'fi-sms6eco', set: { images: [
        'uploads/products/2026/10/fi-sms6eco-1-16e9f3-bk26.jpg',
        'uploads/products/2026/10/fi-sms6eco-2-dc52de-bk26.jpg',
        'uploads/products/2026/10/fi-sms6eco-3-5a5075.jpg',
        'uploads/products/2026/10/fi-sms6eco-4-787755.jpg',
        'uploads/products/2026/10/fi-sms6eco-5-d50250-bk26.jpg',
        'uploads/2026/08/FI-SMS6ECO-06-bk26.jpg',
        'uploads/2026/08/FI-SMS6ECO-07.jpg',
        'uploads/2026/08/FI-SMS6ECO-08.jpg',
      ] } },
    { slug: 'fi-sms6pro', set: { images: [
        'uploads/products/2026/10/fi-sms6pro-1-68b0dd-bk26.jpg',
        'uploads/2025/09/FI-SMS6PRO-2-bk26.jpg',
        'uploads/products/2026/10/fi-sms6pro-3-08eff9-bk26.jpg',
        'uploads/2025/09/FI-SMS6PRO-4-bk26.jpg',
        'uploads/products/2026/10/fi-sms6pro-5-72ec93-bk26.jpg',
      ] } },
    { slug: 'fi-sms8-b-w', set: { images: [
        'uploads/products/2026/11/fi-sms8-b-w-1-8bb9cf.jpg',
        'uploads/products/2026/11/fi-sms8-b-w-2-c34961.jpg',
        'uploads/products/2026/11/fi-sms8-b-w-3-ff4fde.jpg',
        'uploads/products/2026/11/fi-sms8-b-w-4-444067.jpg',
      ] } },
    { slug: 'fi-m50', set: { images: [
        'uploads/products/2026/10/fi-m50-1-5b3459.jpg',
        'uploads/products/2026/10/fi-m50-2-601d15.jpg',
        'uploads/2024/06/FI-M50-3.jpg',
        'uploads/products/2026/10/fi-m50-4-7c0367.jpg',
      ] } },
  ],
});

// Partner (WeChat, Gabriel 2026-11-29): the USB microphone leaves the Frog-is range (hidden, kept in the admin).
FIXES.push({
  id: '2026-12-04-hide-fi-urm500',
  products: [{ slug: 'fi-urm500', set: { is_active: 0 } }],
});

// FI-SMS6(ECO): the oval badge becomes a rectangular FP-series plate (black, silver logo), as wide as the oval
// and in its plane (user, 2026-12-05). Replaces the -bk26 oval photos of 2026-12-04-point-source-black-silver-badges.
FIXES.push({
  id: '2026-12-05-sms6eco-fp-rectangular-badge',
  products: [
    { slug: 'fi-sms6eco', set: { images: [
        'uploads/products/2026/10/fi-sms6eco-1-16e9f3-fp26.jpg',
        'uploads/products/2026/10/fi-sms6eco-2-dc52de-fp26.jpg',
        'uploads/products/2026/10/fi-sms6eco-3-5a5075.jpg',
        'uploads/products/2026/10/fi-sms6eco-4-787755.jpg',
        'uploads/products/2026/10/fi-sms6eco-5-d50250-fp26.jpg',
        'uploads/2026/08/FI-SMS6ECO-06-fp26.jpg',
        'uploads/2026/08/FI-SMS6ECO-07.jpg',
        'uploads/2026/08/FI-SMS6ECO-08.jpg',
      ] } },
  ],
});

// Line names (Tri's portfolio draft of 2026-11-29, agreed by the partners; user 2026-12-05): TORO, RANA, GIRINO, TRITON,
// BUFO, SALA, GOLIA, HYLA, VETRO, VOLA, PICO, PIPA (Slim, Twin), ANDRIA, ANURA (and DSP), GRIDO, plus MORFO (processors)
// and CORO (mixers). Accessories have no line name.
FIXES.push({
  id: '2026-12-05-line-names',
  products: [
    { slug: 'fi-ct8', set: { series: 'TORO' } },
    { slug: 'fi-ct8x2', set: { series: 'TORO' } },
    { slug: 'fi-ct15p', set: { series: 'TORO' } },
    { slug: 'fi-ct5', set: { series: 'RANA' } },
    { slug: 'fi-cb8', set: { series: 'RANA' } },
    { slug: 'fi-cb10', set: { series: 'RANA' } },
    { slug: 'fi-m50', set: { series: 'RANA' } },
    { slug: 'fp8', set: { series: 'GIRINO' } },
    { slug: 'fp8p', set: { series: 'GIRINO' } },
    { slug: 'fp12', set: { series: 'GIRINO' } },
    { slug: 'fp12p', set: { series: 'GIRINO' } },
    { slug: 'fp15', set: { series: 'GIRINO' } },
    { slug: 'fp15p', set: { series: 'GIRINO' } },
    { slug: 'fs12', set: { series: 'GIRINO' } },
    { slug: 'fs15', set: { series: 'GIRINO' } },
    { slug: 'fi-sms4-b-w', set: { series: 'TRITON' } },
    { slug: 'fi-sms6-b-w', set: { series: 'TRITON' } },
    { slug: 'fi-sms6eco', set: { series: 'TRITON' } },
    { slug: 'fi-sms6pro', set: { series: 'TRITON' } },
    { slug: 'fi-sms8-b-w', set: { series: 'TRITON' } },
    { slug: 'fi-ct4ip', set: { series: 'BUFO' } },
    { slug: 'fi-ct6ip', set: { series: 'BUFO' } },
    { slug: 'fi-gs6dx', set: { series: 'BUFO' } },
    { slug: 'fi-sub12ip', set: { series: 'BUFO' } },
    { slug: 'fs2x3', set: { series: 'SALA' } },
    { slug: 'fs4x3', set: { series: 'SALA' } },
    { slug: 'fs4ip', set: { series: 'SALA' } },
    { slug: 'fs8ip', set: { series: 'SALA' } },
    { slug: 'fs12-array', set: { series: 'SALA' } },
    { slug: 'fs15-array', set: { series: 'SALA' } },
    { slug: 'fa-x4t', set: { series: 'GOLIA' } },
    { slug: 'fa-2x6t', set: { series: 'GOLIA' } },
    { slug: 'fa-2x8a', set: { series: 'GOLIA' } },
    { slug: 'fa-2x8tp', set: { series: 'GOLIA' } },
    { slug: 'fa-2x10s', set: { series: 'GOLIA' } },
    { slug: 'fa-3x10t', set: { series: 'GOLIA' } },
    { slug: 'fi-cs2w', set: { series: 'HYLA' } },
    { slug: 'fi-cs3', set: { series: 'HYLA' } },
    { slug: 'fi-cs4w', set: { series: 'HYLA' } },
    { slug: 'fi-cs5w', set: { series: 'HYLA' } },
    { slug: 'fi-cs6w', set: { series: 'HYLA' } },
    { slug: 'fi-cs6bt', set: { series: 'HYLA' } },
    { slug: 'fi-cs8w', set: { series: 'HYLA' } },
    { slug: 'fi-mdx8', set: { series: 'HYLA' } },
    { slug: 'fi-cs6d', set: { series: 'VETRO' } },
    { slug: 'fi-cs8d', set: { series: 'VETRO' } },
    { slug: 'fs4d', set: { series: 'VETRO' } },
    { slug: 'fi-hps5w-b', set: { series: 'VOLA' } },
    { slug: 'fi-hps6w-b', set: { series: 'VOLA' } },
    { slug: 'sub6p', set: { series: 'PICO' } },
    { slug: 'fi-sub6a', set: { series: 'PICO' } },
    { slug: 'fi-sub8cs', set: { series: 'PICO' } },
    { slug: 'fi-sub10u', set: { series: 'PIPA Slim' } },
    { slug: 'fi-sub15u', set: { series: 'PIPA Slim' } },
    { slug: 'fi-sub10p', set: { series: 'PIPA Twin' } },
    { slug: 'fi-sub10a', set: { series: 'PIPA Twin' } },
    { slug: 'fi-sub12p', set: { series: 'PIPA Twin' } },
    { slug: 'fi-sub12a', set: { series: 'PIPA Twin' } },
    { slug: 'fs-sub12', set: { series: 'ANDRIA' } },
    { slug: 'fs-sub12p', set: { series: 'ANDRIA' } },
    { slug: 'fs-sub15', set: { series: 'ANDRIA' } },
    { slug: 'fs-sub15p', set: { series: 'ANDRIA' } },
    { slug: 'fi-sub18a', set: { series: 'ANDRIA' } },
    { slug: 'fa-sub18x2p', set: { series: 'ANDRIA' } },
    { slug: 'fi-sub21p', set: { series: 'ANDRIA' } },
    { slug: 'fi-amp2', set: { series: 'ANURA' } },
    { slug: 'fi-amp4', set: { series: 'ANURA' } },
    { slug: 'fi-amp8', set: { series: 'ANURA' } },
    { slug: 'fi-amp4k', set: { series: 'ANURA' } },
    { slug: 'fi-amp300x2v', set: { series: 'ANURA' } },
    { slug: 'fi-amp500x2', set: { series: 'ANURA' } },
    { slug: 'fi-amp500x2v', set: { series: 'ANURA' } },
    { slug: 'fi-amp850x2', set: { series: 'ANURA' } },
    { slug: 'fi-amp4d', set: { series: 'ANURA DSP' } },
    { slug: 'fi-amp300dp', set: { series: 'ANURA DSP' } },
    { slug: 'fi-amp600dsp', set: { series: 'ANURA DSP' } },
    { slug: 'fi-amp850dsp', set: { series: 'ANURA DSP' } },
    { slug: 'fi-amp1200dsp', set: { series: 'ANURA DSP' } },
    { slug: 'ttm-series', set: { series: 'ANURA DSP' } },
    { slug: 'fi-p4x8-2', set: { series: 'MORFO' } },
    { slug: 'fi-dsp1616', set: { series: 'MORFO' } },
    { slug: 'fi-pow8', set: { series: 'MORFO' } },
    { slug: 'fi-mix6', set: { series: 'CORO' } },
    { slug: 'fi-mix8', set: { series: 'CORO' } },
    { slug: 'fi-mix8a', set: { series: 'CORO' } },
    { slug: 'fi-mix16', set: { series: 'CORO' } },
    { slug: 'fi-mix24', set: { series: 'CORO' } },
    { slug: 'fi-amp350ktv', set: { series: 'CORO' } },
    { slug: 'fi-p4x6k', set: { series: 'CORO' } },
    { slug: 'fi-mc100', set: { series: 'GRIDO' } },
    { slug: 'fi-vox2', set: { series: 'GRIDO' } },
    { slug: 'fi-vox3', set: { series: 'GRIDO' } },
    { slug: 'fi-ins1', set: { series: 'GRIDO' } },
    { slug: 'fi-eh300', set: { series: 'GRIDO' } },
    { slug: 'fi-wp2hl', set: { series: 'GRIDO' } },
    { slug: 'fi-wp2v', set: { series: 'GRIDO' } },
    { slug: 'fi-wp2v100', set: { series: 'GRIDO' } },
    { slug: 'fi-ak', set: { series: 'GRIDO' } },
    { slug: 'fi-sp', set: { series: 'GRIDO' } },
  ],
});

// New electronics from the partner's 'New Parameters.xlsx' (data sheets built 2026-12-01; user 2026-12-05: put the
// planned products on the website). Interpretations noted on the data sheets: +4 dBu input sensitivity, 4 x XLR / 4 x SPEAKON.
FIXES.push({
  id: '2026-12-05-new-electronics',
  products: [
    {
      slug: 'fi-amp450x4',
      create: { collection: 'amplifier-mixer', product_line: 'performance', sort_order: 9, is_new: 1 },
      set: {
        title: 'FI-AMP450X4',
        series: 'ANURA',
        subtitle: "Four-channel switch-mode power amplifier, 4 x 450 W at 8 Ω, 1U",
        images: ["uploads/products/2026/12/fi-amp450x4-1-3470fc.jpg"],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-amp450x4-data-sheet.pdf' }],
        description: paragraphs(
          "The FI-AMP450X4 is a four-channel switch-mode power amplifier in a 1U, 19-inch chassis, delivering 4 × 450 W into 8 Ω or 4 × 900 W into 4 Ω. Each channel pair has a STEREO / MONO switch, with electronically balanced XLR inputs and SPEAKON outputs on the rear panel.",
          "Automatic output limiting, short-circuit, overload and over-temperature protection and a delayed power-on keep the amplifier and the loudspeakers safe, while separate cooling for the amplifier stage and the power supply, with a stepless fan, keeps it running cool.",
        ),
        features: ["High-capacity switch-mode power amplifier", "Automatic output limiting; short-circuit, overload and over-temperature protection", "Delayed power-on protects the loudspeakers from switch-on thumps", "STEREO / MONO switch for each channel pair on the rear panel", "Electronically balanced XLR inputs, SPEAKON outputs", "Separate cooling for the amplifier stage and the switch-mode power supply", "Fan with stepless speed control", "Standard 483 mm (19\") rack chassis, 1U: light, easy to carry and install"],
        applications: ["Multi-zone installations and live sound", "Bars, restaurants, clubs and event spaces", "Conference halls and auditoriums"],
        specs: [{"title": "Output", "rows": [["Output power, 8 Ω, 1 kHz", "4 x 450 W"], ["Output power, 4 Ω, 1 kHz", "4 x 900 W"], ["Frequency response", "20 Hz – 20 kHz, ±3 dB"], ["Total distortion", "1 % (8 Ω, 350 W)"], ["S/N ratio", "≥ 80 dB"]]}, {"title": "Input", "rows": [["Input sensitivity", "+4 dBu (1.23 V)"], ["Input impedance", "10 kΩ, electronically balanced"]]}, {"title": "Connectors and controls", "rows": [["Inputs", "4 x XLR (CH1–CH4)"], ["Outputs", "4 x SPEAKON (CH1–CH4)"], ["Mode", "STEREO / MONO switch per channel pair"], ["Front panel", "Level control and LED meter per channel: CLIP, −10 / −20 / −30 dB, SIG, PROT"]]}, {"title": "General", "rows": [["Power supply", "AC 220 V, 50 Hz (IEC inlet, fuse F10AL 250 V)"], ["Size", "1U, 19\" (483 mm) rack"]]}],
      },
    },
    {
      slug: 'fi-v48v2',
      create: { collection: 'amplifier-mixer', product_line: 'performance', sort_order: 17, is_new: 1 },
      set: {
        title: 'FI-V48V2',
        series: 'MORFO',
        subtitle: "Digital loudspeaker processor, 4 inputs, 8 outputs, 32-bit / 96 kHz",
        images: ["uploads/products/2026/12/fi-v48v2-1-c83fd9.jpg"],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-v48v2-data-sheet.pdf' }],
        description: paragraphs(
          "The FI-V48V2 is a digital loudspeaker processor with 4 inputs and 8 outputs, 32-bit A/D and D/A converters and 96 kHz sampling. Any input can be routed to any output, with crossover, EQ, delay and limiter on every channel and nine programmable EQ filters per input and per output.",
          "It is set up from the front panel with its LCD and encoder, from a PC over USB, or over RS-485 for remote control.",
        ),
        features: ["96 kHz sampling, 32-bit A/D and D/A converters", "4 inputs and 8 outputs: any input can be routed to any output", "Crossover, EQ, delay and limiter on every channel", "9 programmable EQ filters per input and per output", "EQ types: FEQ, low shelf (LSEQ), high shelf (HSEQ), 1st-order all-pass, high-pass, low-pass", "Filters: Rectangular, Tapered Rectangular, Triangular, Hanning, Hamming, Blackman, Kaiser, Linkwitz-Riley, Bessel and Butterworth", "Control from the front panel (LCD and encoder), a PC over USB, or RS-485"],
        applications: ["Loudspeaker management for live sound and touring", "Multi-way and multi-zone installed systems", "Theatres, churches, clubs and auditoriums"],
        specs: [{"title": "Audio", "rows": [["Inputs", "Active balanced, 18 kΩ"], ["Maximum input level", "+15 dBu"], ["Outputs", "Active balanced, 100 Ω"], ["Maximum output level", "+15 dBu"], ["Frequency response", "20 Hz – 20 kHz, ±0.25 dB"], ["Total harmonic distortion", "< 0.01 % (1 kHz, 20 dBu)"], ["Dynamic range", "> 118 dB (20 Hz – 20 kHz, unweighted)"], ["Converters", "32-bit A/D and D/A, 96 kHz"]]}, {"title": "Connectors and control", "rows": [["Inputs", "4 x XLR female (A–D)"], ["Outputs", "8 x XLR male (1–8)"], ["Control", "Front panel, USB (PC), RS-485 (2 x RJ45 data port)"]]}, {"title": "General", "rows": [["Power supply", "AC 240 V, 50–60 Hz, 20 W"], ["Size", "1U, 19\" rack"]]}],
      },
    },
    {
      slug: 'fi-dsp0808',
      create: { collection: 'amplifier-mixer', product_line: 'installation', sort_order: 18, is_new: 1 },
      set: {
        title: 'FI-DSP0808',
        series: 'MORFO',
        subtitle: "8 x 8 audio matrix processor for meeting rooms and installations, AEC, AFC, USB audio",
        images: ["uploads/products/2026/12/fi-dsp0808-1-8582ca.jpg"],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-dsp0808-data-sheet.pdf' }],
        description: paragraphs(
          "The FI-DSP0808 is an 8 × 8 audio matrix processor for meeting rooms and installed systems, built on an ADI SHARC ADSP-21489 floating-point DSP. Its eight mic/line inputs each have 48 V phantom power, and system latency stays below 3 ms.",
          "Echo cancellation, adaptive feedback suppression, noise suppression, automatic mixing and automatic gain make speech clear in conference rooms, and built-in USB audio connects it to recording and remote meetings. It is controlled from iPad, Android tablets and Windows PCs, with 16 or more scene presets recallable over RS-232.",
        ),
        features: ["ADI SHARC ADSP-21489 floating-point audio DSP", "8 analog mic/line inputs, each with 48 V phantom power; 8 analog line outputs", "Adaptive feedback suppression (AFC) on every channel, with at least 8 notch filters, for more microphone gain", "Echo cancellation (AEC), noise suppression (ANS), automatic mixing (AMC), gated auto-mixer, automatic gain (AGC) and ambient noise compensation (ANC)", "8-band PEQ, crossover, delay and limiter on inputs and outputs", "Built-in USB audio for recording and remote meetings", "Control from iPad, Android tablets and Windows PCs; central control of power, signal switching, room environment and audio", "16 or more scene presets, recallable over RS-232; channel link and grouping"],
        applications: ["Meeting rooms and boardrooms", "Video conferencing and lecture capture", "Training rooms, courtrooms and council chambers"],
        specs: [{"title": "Processing", "rows": [["Processor", "ADI SHARC ADSP-21489"], ["Sampling rate / bit depth", "48 kHz / 24-bit"], ["System latency", "< 3 ms"]]}, {"title": "Audio", "rows": [["Input gain", "0 / 10 / 20 / 30 / 40 dB"], ["Phantom power", "48 V"], ["Frequency response", "20 Hz – 20 kHz, ±0.2 dB"], ["Maximum level", "+18 dBu"], ["THD + N", "0.003 % at +4 dBu"], ["Dynamic range", "109 dB"], ["Noise floor (A-weighted)", "−91 dB"], ["CMRR at 60 Hz", "80 dB"], ["Channel isolation at 1 kHz", "108 dB"], ["Input impedance", "5.4 kΩ balanced, 102 Ω unbalanced"]]}, {"title": "Connectors", "rows": [["Audio", "8 in / 8 out, pluggable terminal blocks"], ["Control", "Ethernet, RS-232, USB audio (type B)"]]}, {"title": "General", "rows": [["Power supply", "AC 220 V, 50–60 Hz"], ["Power consumption", "< 40 W"]]}],
      },
    },
  ],
});

// User, 2026-12-06: take the three planned electronics off the website again (kept in the admin, data sheets kept).
FIXES.push({
  id: '2026-12-06-hide-planned-electronics',
  products: [
    { slug: 'fi-amp450x4', set: { is_active: 0 } },
    { slug: 'fi-v48v2', set: { is_active: 0 } },
    { slug: 'fi-dsp0808', set: { is_active: 0 } },
  ],
});

// User, 2026-12-06: every product thumbnail shows the product straight on. The straight front photo moves to the front
// of each product's photos (the rest keep their order). Picked by eye from contact sheets; products with only angled
// photos (FS12, FS15, the FS-SUB12/15 bases, brackets, FI-AK, FI-ANG) are unchanged.
FIXES.push({
  id: '2026-12-06-front-view-thumbnails',
  products: [
    { slug: 'fi-ct4ip', frontImage: 'uploads/products/2026/10/fi-ct4ip-2-94ae51.jpg' },
    { slug: 'fi-ct5', frontImage: 'uploads/products/2026/10/fi-ct5-2-36508d.jpg' },
    { slug: 'fi-ct6ip', frontImage: 'uploads/products/2026/10/fi-ct6ip-2-838503.jpg' },
    { slug: 'fi-cb8', frontImage: 'uploads/products/2026/11/fi-cb8-2-feec9a.jpg' },
    { slug: 'fi-cb10', frontImage: 'uploads/products/2026/10/fi-cb10-2-8a278b.jpg' },
    { slug: 'fi-gs6dx', frontImage: 'uploads/products/2026/11/fi-gs6dx-2-9679c4.jpg' },
    { slug: 'fa-x4t', frontImage: 'uploads/products/2026/10/fa-x4t-2-ed4831.jpg' },
    { slug: 'fa-2x6t', frontImage: 'uploads/2023/08/FA-2X6T-c-lg26.jpg' },
    { slug: 'fa-2x8a', frontImage: 'uploads/products/2026/10/fa-2x8a-2-3f26c5.jpg' },
    { slug: 'fa-2x8tp', frontImage: 'uploads/products/2026/10/fa-2x8tp-2-c5aab9.jpg' },
    { slug: 'fa-2x10s', frontImage: 'uploads/2023/08/FA-2X10S-3-1-lg26.jpg' },
    { slug: 'fa-3x10t', frontImage: 'uploads/products/2026/10/fa-3x10t-2-8de26e.jpg' },
    { slug: 'fi-cs2w', frontImage: 'uploads/products/2026/10/fi-cs2w-2-963bb7.jpg' },
    { slug: 'fi-cs3', frontImage: 'uploads/products/2026/10/fi-cs3-3-1f2028.jpg' },
    { slug: 'fi-cs4w', frontImage: 'uploads/products/2026/10/fi-cs4w-3-7ab341.jpg' },
    { slug: 'fi-cs5w', frontImage: 'uploads/2025/11/FI-CS5W-3.jpg' },
    { slug: 'fi-cs6w', frontImage: 'uploads/products/2026/10/fi-cs6w-3-507655.jpg' },
    { slug: 'fi-cs6d', frontImage: 'uploads/products/2026/10/fi-cs6d-2-dfad7d.jpg' },
    { slug: 'fi-cs8w', frontImage: 'uploads/products/2026/10/fi-cs8w-3-2c5a62.jpg' },
    { slug: 'fi-cs8d', frontImage: 'uploads/products/2026/10/fi-cs8d-2-0d2535.jpg' },
    { slug: 'sub6p', frontImage: 'uploads/2020/06/FI-SUB6P-2-2.jpg' },
    { slug: 'fi-sub8cs', frontImage: 'uploads/products/2026/12/fi-sub8cs-2-ab0487.jpg' },
    { slug: 'fi-sub10p', frontImage: 'uploads/products/2026/11/fi-sub10p-2-7f9955.jpg' },
    { slug: 'fi-sub10a', frontImage: 'uploads/products/2026/11/fi-sub10a-2-2740b3.jpg' },
    { slug: 'fi-sub10u', frontImage: 'uploads/products/2026/11/fi-sub10u-2-e0cb05.jpg' },
    { slug: 'fi-sub12ip', frontImage: 'uploads/products/2026/10/fi-sub12ip-2-4fb255.jpg' },
    { slug: 'fi-sub12p', frontImage: 'uploads/products/2026/11/fi-sub12p-2-818128.jpg' },
    { slug: 'fi-sub12a', frontImage: 'uploads/products/2026/11/fi-sub12a-2-63a017.jpg' },
    { slug: 'fi-sub15u', frontImage: 'uploads/products/2026/10/fi-sub15u-2-9b12a9.jpg' },
    { slug: 'fi-sub18a', frontImage: 'uploads/2025/09/FI-SUB18A-2.jpg' },
    { slug: 'fa-sub18x2p', frontImage: 'uploads/products/2026/10/fa-sub18x2p-2-2b557b.jpg' },
    { slug: 'fi-sub21p', frontImage: 'uploads/2023/09/FI-SUB21P-2-1.jpg' },
    { slug: 'fi-mc100', frontImage: 'uploads/2023/09/FI-MC100-3.jpg' },
    { slug: 'fi-eh300', frontImage: 'uploads/products/2026/10/fi-eh300-3-607bd4.jpg' },
    { slug: 'fi-wp2hl', frontImage: 'uploads/2024/05/FI-WP2HL-3.jpg' },
    { slug: 'fi-wp2v', frontImage: 'uploads/2018/09/FI-WP2V-3.jpg' },
    { slug: 'fi-wp2v100', frontImage: 'uploads/2024/01/FI-WP2V100-3.jpg' },
  ],
});

// User, 2026-12-06: straight front views built from the FS15 render (front faces rectified, column centred on the pole),
// approved by the user. FS-SUB12 and FS-SUB15 share the design and front proportions, so they share one front view.
FIXES.push({
  id: '2026-12-06-fs-front-views',
  products: [
    { slug: 'fs12', frontImage: 'uploads/products/2026/12/fs12-front-206bfb.jpg', addFront: true },
    { slug: 'fs15', frontImage: 'uploads/products/2026/12/fs15-front-86071c.jpg', addFront: true },
    ...['fs-sub12', 'fs-sub12p', 'fs-sub15', 'fs-sub15p'].map((slug) => ({
      slug,
      frontImage: 'uploads/products/2026/12/fs-sub-front-222cd9.jpg',
      addFront: true,
    })),
  ],
});

// User, 2026-12-06: new FI-AMP2600 from the partner's data sheet and photos (Downloads/FI-AMP2600). Listed with the
// two-channel ANURA amplifiers, between FI-AMP300X2V and FI-AMP500X2 (same sort_order as FI-AMP300X2V, later id).
FIXES.push({
  id: '2026-12-06-fi-amp2600',
  products: [
    {
      slug: 'fi-amp2600',
      create: { collection: 'amplifier-mixer', product_line: 'performance', sort_order: 6, is_new: 1 },
      set: {
        title: 'FI-AMP2600',
        series: 'ANURA',
        subtitle: 'Compact 2-channel power amplifier, 2 x 600 W at 4 Ω, half-rack width',
        images: [
          'uploads/products/2026/12/fi-amp2600-1-0dd149.jpg',
          'uploads/products/2026/12/fi-amp2600-2-c21dd7.jpg',
          'uploads/products/2026/12/fi-amp2600-3-8a013b.jpg',
          'uploads/products/2026/12/fi-amp2600-4-d9583e.jpg',
        ],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-amp2600-data-sheet.pdf' }],
        description: paragraphs(
          'The FI-AMP2600 is a two-channel professional power amplifier built on a UPDM (unipolar pulse density modulation), ultra-low-loss amplifier topology. It delivers 2 × 600 W into 4 Ω (2 × 450 W into 8 Ω) from a compact, half-rack-width mini chassis, 222 × 230 × 50 mm and 1.78 kg.',
          'Per-channel level controls with signal, clip and temperature indicators sit on the front panel; balanced XLR inputs with link switches and speakON outputs are on the rear. A switching power supply with PFC, dynamic loudspeaker energy recovery and bidirectional grounding-noise drainage keep the output clean, while short-circuit, over/undervoltage, over-temperature and pre-overload soft protection safeguard the amplifier and the loudspeakers.',
        ),
        features: [
          '2 x 600 W at 4 Ω / 2 x 450 W at 8 Ω: Two-channel amplifier for medium to large PA and installed systems.',
          'UPDM Topology: Ultra-low-loss unipolar pulse density modulation for high efficiency and low heat.',
          'Switching PSU with PFC: Power factor above 0.95 from 500 W.',
          'Low Noise & High Control: 112 dB(A) S/N, < 0.005 % THD+N, damping factor > 1000, 50 V/µs slew rate.',
          'Per-Channel Front Controls: Level knob with CLF/level ladder and temperature indicator on each channel.',
          'Balanced I/O: 2 x XLR balanced inputs with LINK ON/OFF switches; 2 x speakON outputs (1+/1−).',
          'Full Protection: Overload and short-circuit muting with automatic restart, over/undervoltage cut-off, temperature limiting and shutdown with automatic restart, pre-overload soft protection.',
          'Compact Mini Chassis: Half-rack-width enclosure for fixed installation and touring.',
        ],
        applications: [
          'Fixed-installation PA',
          'Touring and rental systems',
          'Clubs, bars and venues',
          'Conference rooms, auditoriums and multipurpose halls',
        ],
        specs: [
          { title: 'Output', rows: [['Channels', '2'], ['Rated power', '2 x 600 W at 4 Ω; 2 x 450 W at 8 Ω'], ['Max output voltage / current', '100 V peak / 50 A peak'], ['THD+N', '< 0.005 %'], ['Signal-to-noise ratio', '112 dB (A-weighted)'], ['Frequency response', '20 Hz – 20 kHz, ±0.25 dB'], ['Damping factor', '> 1000'], ['Slew rate', '50 V/µs'], ['DC residual', '< 5 mV']] },
          { title: 'Input', rows: [['Input impedance', '30 kΩ, balanced'], ['Input sensitivity', '0.775 V']] },
          { title: 'Connectors', rows: [['Inputs', '2 x XLR balanced, with LINK ON/OFF switch'], ['Outputs', '2 x speakON (1+/1−)']] },
          { title: 'General', rows: [['Type', 'Compact two-channel power amplifier, half-rack width'], ['Power supply', 'Switching mode with PFC; AC 220–240 V, 50 Hz'], ['Power factor', '> 0.95 above 500 W'], ['Protection', 'Short-circuit / overload, over/undervoltage, over-temperature, pre-overload soft protection'], ['Dimensions (W x D x H)', '222 x 230 x 50 mm'], ['Net weight', '1.78 kg']] },
        ],
      },
    },
  ],
});

// Partner data via the user (2026-12-06): FI-SUB8CS weight and its four-layer grille protection. The data sheet PDF
// (same file) was rebuilt with them. Colour is still left out.
FIXES.push({
  id: '2026-12-06-fi-sub8cs-weight-protection',
  products: [
    {
      slug: 'fi-sub8cs',
      set: {
        description: paragraphs(
          'The FI-SUB8CS is an 8-inch in-ceiling subwoofer built to extend the low end of distributed ceiling systems without complicating the installation. A single 8-inch woofer delivers 150 W continuous and 300 W peak at 8 Ω, with 90 dB (1 W / 1 m) sensitivity and an effective range of 40 Hz to 1 kHz, for high sound pressure levels and wide dynamics with background music, paging and multimedia programmes.',
          'The grille is protected in four layers: it is held by 10 strong magnets, tied to the unit by a nylon safety rope, locked by 4 zinc-alloy clips and secured by a steel-wire safety rope. It still comes off without tools for fast access to the driver and wiring.',
          'The front-mounted Phoenix terminal keeps all connections at the front of the unit, so cables can be connected and tested before the loudspeaker is lifted into the ceiling.',
        ),
        features: [
          '8" Woofer, 150 W: Single 8" low-frequency driver, 8 Ω nominal impedance, 300 W peak power.',
          'Deep Low-Frequency Range: Effective range 40 Hz – 1 kHz with 90 dB (1 W / 1 m) sensitivity.',
          'High SPL & Wide Dynamics: High output and dynamic response for background music, paging and multimedia playback.',
          'Front-Terminal Design: Front-mounted Phoenix terminal keeps the wiring accessible during commissioning.',
          'Four-Layer Grille Protection: 10 strong magnets, a nylon safety rope, 4 zinc-alloy locking clips and a steel-wire safety rope.',
          'Tool-Free Grille: The magnetic grille comes off without tools for fast access to the driver and wiring.',
          'Etched Metal Grille: Metal mesh grille with a clean, low-profile architectural finish.',
          'Steel Back Can: Steel rear enclosure for structural rigidity and stable acoustic performance.',
        ],
        specs: table([
          ['Model', 'FI-SUB8CS'],
          ['System Type', '8" In-Ceiling Subwoofer'],
          ['Driver', '1 × 8" woofer'],
          ['Nominal Impedance', '8 Ω'],
          ['Rated Power', '150 W (8 Ω)'],
          ['Peak Power', '300 W'],
          ['Effective Frequency Range', '40 Hz – 1 kHz'],
          ['Sensitivity (1 W / 1 m)', '90 dB'],
          ['Grille', 'Etched metal mesh, held by 10 strong magnets'],
          ['Grille Protection', 'Four layers: 10 magnets, nylon safety rope, 4 zinc-alloy locking clips, 1 steel-wire safety rope'],
          ['Rear Shell', 'Steel'],
          ['Mounting Clips', 'Zinc alloy'],
          ['Terminal', 'Front-mounted Phoenix terminal'],
          ['Cutout Diameter', '320 mm'],
          ['Grille Outside Diameter', '375 mm (max.)'],
          ['Recessed Depth', '243.2 mm'],
          ['Overall Height', '258.1 mm'],
          ['Mounting Thickness', '10 – 50 mm'],
          ['Net Weight', '5.95 kg'],
          ['Gross Weight', '6.45 kg'],
        ]),
      },
    },
  ],
});

// User, 2026-12-06: five speakers still had angled thumbnails. Straight front views built from their own photos and
// approved by the user: FI-CT15P and FA-SUB18X2P rectified (side and top dropped), FS4D with the top surface removed,
// FS12-Array / FS15-Array from the straight Girino column, cut to their 70 cm / 110 cm lengths.
FIXES.push({
  id: '2026-12-06-speaker-front-views',
  products: [
    { slug: 'fi-ct15p', frontImage: 'uploads/products/2026/12/fi-ct15p-front-949265.jpg', addFront: true },
    { slug: 'fa-sub18x2p', frontImage: 'uploads/products/2026/12/fa-sub18x2p-front-ad3eeb.jpg', addFront: true },
    { slug: 'fs4d', frontImage: 'uploads/products/2026/12/fs4d-front-f9ca34.jpg', addFront: true },
    { slug: 'fs12-array', frontImage: 'uploads/products/2026/12/fs12-array-front-fe4407.jpg', addFront: true },
    { slug: 'fs15-array', frontImage: 'uploads/products/2026/12/fs15-array-front-e7abb8.jpg', addFront: true },
  ],
});

// Partner (Gabriel, WeChat 2026-12-06 16:48-17:13): new FA-2X12TP (data sheet, side photo, grille-removed photo; the
// front photo is the FA-2X8TP front, as he asked). The grille-removed photo is shared by FA-2X8TP, FA-2X8A and
// FA-2X12TP only (never FA-3X10T) and goes last in each gallery. The side photo is for FA-2X12TP only.
// Wireless microphones: the receiver's rear view was the first photo; front first, rear last.
FIXES.push({
  id: '2026-12-06-fa-2x12tp-and-mic-photo-order',
  products: [
    {
      slug: 'fa-2x12tp',
      create: { collection: 'high-performance-array-speaker-systems', product_line: 'performance', sort_order: 5, is_new: 1 },
      set: {
        title: 'FA-2X12TP',
        series: 'GOLIA',
        subtitle: 'Dual 12-inch Two-Way Four-Driver Line Array Speaker',
        images: [
          'uploads/products/2026/10/fa-2x8tp-2-c5aab9.jpg',
          'uploads/products/2026/12/fa-2x12tp-side-5eca98.jpg',
          'uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg',
        ],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fa-2x12tp-data-sheet.pdf' }],
        description: paragraphs(
          'The FA-2X12TP is a passive two-way full-range line array loudspeaker. Two 12-inch ferrite carbon-fibre mid-low-frequency drivers with 75 mm voice coils are arranged in a symmetrical direct-radiating layout that balances low-mid and high-frequency energy. Two 2.5-inch ferrite high-frequency drivers with 65 mm voice coils, loaded by an HF waveguide horn, deliver 108 dB (1 W / 1 m) high-frequency sensitivity with a controlled 100° x 10° coverage pattern and uniform, consistent directivity.',
          'The symmetrical construction centres the cabinet’s gravity; together with the four-point rigging system (0°–10° adjustable), the loudspeaker installs quickly and safely. The dual-12-inch enclosure is built for outdoor medium-to-large PA main reinforcement, touring, stadiums, theatres, auditoriums and multipurpose halls.',
        ),
        features: [
          'Dual 12" Line Array: Two 12" ferrite carbon-fibre LF drivers plus two 2.5" ferrite HF drivers for high-output full-range performance.',
          'Symmetrical Direct-Radiating Layout: Balances low-mid and high-frequency energy for an even tonal balance across the coverage area.',
          'HF Waveguide Horn: 108 dB HF sensitivity with a consistent 100° x 10° directivity pattern.',
          'High Power & SPL: LF 1200 W / HF 320 W peak; maximum SPL HF 130 / 136 dB, LF 125 / 131 dB.',
          'Centred-Gravity Cabinet: Symmetrical design with four-point rigging, 0°–10° adjustable, for fast and safe array installation.',
          'Professional Connectors: Dual NL4MP 4-pin speakON sockets; 2+/2− HF, 1+/1− LF.',
          'Rugged Black Enclosure: Durable black cabinet for fixed installation and touring.',
        ],
        applications: [
          'Outdoor medium-to-large PA main reinforcement',
          'Touring main PA',
          'Stadium main PA',
          'Theatres, auditoriums and multipurpose halls',
        ],
        specs: [
          { title: 'Acoustic parameters', rows: [['Type', 'Dual 12" two-way, four-driver passive line array loudspeaker'], ['Frequency response', '63 Hz – 18 kHz (±3 dB)'], ['Sensitivity (1 W / 1 m)', 'HF 108 dB / LF 98 dB'], ['Nominal impedance', 'HF 16 Ω / LF 16 Ω'], ['Peak power', 'HF 320 W / LF 1200 W'], ['Maximum SPL', 'HF 130 / 136 dB; LF 125 / 131 dB'], ['Coverage (H x V)', '100° x 10°'], ['LF drivers', '2 x 12" ferrite carbon-fibre cone, 75 mm voice coil'], ['HF drivers', '2 x 2.5" ferrite HF driver, 65 mm voice coil, with HF waveguide horn']] },
          { title: 'Mechanical', rows: [['Rigging', 'Four-point rigging, 0°–10° adjustable'], ['Connectors', '2 x NL4MP 4-pin speakON; 2+/2− HF, 1+/1− LF'], ['Dimensions (W x D x H)', '796 x 469 x 378 mm'], ['Net weight', '47 kg'], ['Finish', 'Black']] },
        ],
      },
    },
    { slug: 'fa-2x10s', set: { sort_order: 6 } },
    { slug: 'fa-3x10t', set: { sort_order: 7 } },
    {
      slug: 'fa-2x8tp',
      set: {
        images: [
          'uploads/products/2026/10/fa-2x8tp-2-c5aab9.jpg',
          'uploads/products/2026/10/fa-2x8tp-1-e9256d.jpg',
          'uploads/2025/07/FA-3X10TP-4.jpg',
          'uploads/2025/07/FA-3X10TP-3.jpg',
          'uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg',
        ],
      },
    },
    {
      slug: 'fa-2x8a',
      set: {
        images: [
          'uploads/products/2026/10/fa-2x8a-2-3f26c5.jpg',
          'uploads/products/2026/10/fa-2x8a-1-a85a0c.jpg',
          'uploads/2025/07/FA-3X10TP-4.jpg',
          'uploads/2025/07/FA-3X10TP-3.jpg',
          'uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg',
        ],
      },
    },
    {
      slug: 'fi-wp2hl',
      set: {
        images: [
          'uploads/2024/05/FI-WP2HL.jpg',
          'uploads/products/2026/10/fi-wp2hl-2-73b24a.jpg',
          'uploads/products/2026/10/fi-wp2hl-4-2dd237.jpg',
          'uploads/products/2026/10/fi-wp2hl-5-155928.jpg',
          'uploads/products/2026/10/fi-wp2hl-6-dc1b77.jpg',
          'uploads/2024/05/FI-WP2HL-3.jpg',
        ],
      },
    },
    {
      slug: 'fi-wp2v',
      set: {
        images: [
          'uploads/products/2026/10/fi-wp2v-1-0b504e.jpg',
          'uploads/products/2026/10/fi-wp2hl-2-73b24a.jpg',
          'uploads/2018/09/FI-WP2V-4.jpg',
          'uploads/2018/09/FI-WP2V-5.jpg',
          'uploads/2018/09/FI-WP2V-6.jpg',
          'uploads/2018/09/FI-WP2V-3.jpg',
        ],
      },
    },
    {
      slug: 'fi-wp2v100',
      set: {
        images: [
          'uploads/products/2026/10/fi-wp2v100-1-2a40a9.jpg',
          'uploads/2024/01/FI-WP2V100-2.jpg',
          'uploads/2024/01/FI-WP2V100-4.jpg',
          'uploads/2024/01/FI-WP2V100-5.jpg',
          'uploads/2024/01/FI-WP2V100-6.jpg',
          'uploads/2024/01/FI-WP2V100-3.jpg',
        ],
      },
    },
  ],
});

// Partner (Gabriel, WeChat 2026-12-06 20:45): the generated FS12/FS15 column front views had a logo far too big and a
// straight line down the middle of the grille (mirror seam). Column rebuilt without the seam, logo at the FS8IP
// proportion near the bottom (FS4X3 as reference); approved by the user. Same fix for FS12 / FS15 portable.
FIXES.push({
  id: '2026-12-06-fs12-fs15-front-views-v2',
  products: [
    { slug: 'fs12-array', set: { images: ['uploads/products/2026/12/fs12-array-front-25e0e8.jpg', 'uploads/2023/08/FS12-Array-lg26.jpg'] } },
    { slug: 'fs15-array', set: { images: ['uploads/products/2026/12/fs15-array-front-d1cf32.jpg', 'uploads/2023/08/FS12-Array-lg26.jpg'] } },
    { slug: 'fs12', set: { images: ['uploads/products/2026/12/fs12-front-b55bf7.jpg', 'uploads/2023/08/FS12-lg26.jpg'] } },
    { slug: 'fs15', set: { images: ['uploads/products/2026/12/fs15-front-4e42cf.jpg', 'uploads/products/2026/10/fs15-1-52816f-lg26.jpg'] } },
  ],
});

// User, 2026-12-06: the generated straight views of FS12-Array, FS15-Array, FS12 and FS15 still did not look like the
// real products. Back to the original angled photos only; the generated files are deleted.
FIXES.push({
  id: '2026-12-06-fs12-fs15-angled-photos-back',
  products: [
    { slug: 'fs12-array', set: { images: ['uploads/2023/08/FS12-Array-lg26.jpg'] } },
    { slug: 'fs15-array', set: { images: ['uploads/2023/08/FS12-Array-lg26.jpg'] } },
    { slug: 'fs12', set: { images: ['uploads/2023/08/FS12-lg26.jpg'] } },
    { slug: 'fs15', set: { images: ['uploads/products/2026/10/fs15-1-52816f-lg26.jpg'] } },
  ],
});

// User, 2026-12-06: the footer and the Organization schema linked Ease Listening's Facebook page and Instagram
// (an installer in Hong Kong), not Frog-is. The official accounts are facebook.com/frogis.systems and @frogisaudio.
FIXES.push({
  id: '2026-12-06-official-social-accounts',
  settings: {
    socials: [
      { network: 'facebook', href: 'https://www.facebook.com/frogis.systems' },
      { network: 'instagram', href: 'https://www.instagram.com/frogisaudio/' },
    ],
  },
});

// Gabriel, 10 Dec 2026: revised FI-CS6W (ABS front panel, 6" woofer, 6/15/30 W taps, coverage, frequency range) and
// its new data sheet. Max SPL follows the R1 sheet sent the same day. Everything else is unchanged.
FIXES.push({
  id: '2026-12-14-fi-cs6w-revised-specs',
  products: [
    {
      slug: 'fi-cs6w',
      set: { files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-cs6w-data-sheet.pdf' }] },
      replace: [
        ['The ceiling speaker FI-CS6W is white, with an Metal housing and metal protecting grille.',
          'The white FI-CS6W has an ABS resin front panel, metal back can and metal front grille.'],
        ['360° rotatable tweeter', '360° rotatable tweeter, 90°~120° coverage'],
        ['High resistant Metal housing that protects it', 'High resistant metal back can that protects it'],
        ['["Frequency Response (+/- 10dB)","55 Hz - 22kHz"]',
          '["Frequency Response (-10dB)","60 Hz - 20 kHz"],["Coverage","90°~120° conical (-6dB), adjustable (rotatable tweeter)"]'],
        ['"above 95 dB"', '"above 97 dB"'],
        ['"30/15/7.5/3.75W; 8 Ω : 40W"', '"100 V: 6 / 15 / 30 W; 70 V: 6 / 15 / 30 W; 8 Ω: 40 W"'],
        ['["Material (panel)","Metal"]', '["Front panel material","ABS resin"],["Back can (enclosure) material","Metal"]'],
        ['"6.5\\" (PCK + PF) Woofer"', '"6\\" (PCK + PF) Woofer"'],
      ],
    },
  ],
});

// User, 14 Dec 2026: FI-CS6W follows its data sheet (mounting hole 240 mm, the page said 230), and FI-SUB15U is hidden:
// Gabriel's reply of 12 Dec says the product is not final and its figures should not be published yet.
FIXES.push({
  id: '2026-12-14-fi-cs6w-hole-hide-sub15u',
  products: [
    { slug: 'fi-cs6w', replace: [['["Hole for mounting (mm)","ø 230"]', '["Hole for mounting (mm)","ø 240"]']] },
    { slug: 'fi-sub15u', set: { is_active: 0 } },
  ],
});

// Two new products from Gabriel's data sheets (WeChat, 10 to 12 Dec 2026). User, 14 Dec 2026: publish both.
FIXES.push({
  id: '2026-12-14-add-fi-sub15a-fi-db2',
  products: [
    {
      slug: 'fi-sub15a',
      create: { collection: 'subwoofers', product_line: 'performance', sort_order: 10, is_new: 1 },
      set: {
        title: 'FI-SUB15A',
        subtitle: '1 × 15" active subwoofer',
        series: 'ANDRIA',
        images: ['uploads/products/2026/12/fi-sub15a-1-171c1e.jpg'],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-sub15a-data-sheet.pdf' }],
        description: paragraphs(
          'The FI-SUB15A is an active subwoofer with a single 15-inch driver. The high-power, long-excursion woofer is driven by a professional power amplifier built into the cabinet.',
          'An intelligent closed-loop control system delivers efficient output and accurate sound. The compact amplifier combines high power, high efficiency and high fidelity with a protection circuit.',
        ),
        features: [
          'Single 15-inch long-excursion woofer with a 100 mm voice coil',
          'Built-in TH750 power amplifier, 750 W at 8 Ω',
          'Up to 130 dB peak SPL',
          'Closed-loop control for efficient output and accurate sound',
          'XLR input and output',
          'Top bracket and M20 support',
        ],
        applications: ['Meeting rooms and cafes', 'Multi-functional lecture halls', 'Small mobile sound systems', 'Theaters and auditoriums'],
        specs: table([
          ['Model', 'FI-SUB15A'],
          ['System type', 'Single 15-inch active subwoofer'],
          ['Frequency response (-10 dB)', '40 Hz – 250 Hz'],
          ['Sensitivity', '98 dB'],
          ['Nominal impedance', '8 Ω'],
          ['Rated power (AES)', '500 W'],
          ['Low-frequency driver', '1 × 15" ferrite woofer, 100 mm voice coil'],
          ['Maximum SPL', '124 dB (continuous) / 130 dB (peak)'],
          ['Amplifier', 'TH750, 750 W at 8 Ω'],
          ['Connectors', 'Input: 1 × XLR (male); output: 1 × XLR (female)'],
          ['Rigging', 'Top bracket, M20 support'],
          ['Power supply', 'AC 220 V / 50 Hz'],
          ['Dimensions (W × D × H)', '445 × 510 × 510 mm'],
          ['Weight', '35 kg'],
        ]),
      },
    },
    {
      slug: 'fi-db2',
      create: { collection: 'accessories', sort_order: 7, is_new: 1 },
      set: {
        title: 'FI-DB2',
        subtitle: 'Dual channel passive direct box',
        images: ['uploads/products/2026/12/fi-db2-1-51f16a.jpg', 'uploads/products/2026/12/fi-db2-2-5470ad.jpg'],
        files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-db2-data-sheet.pdf' }],
        description: paragraphs(
          'The FI-DB2 is a two-channel passive direct box. It matches the high impedance of electric guitars, keyboards and other instruments to the balanced input of a mixing console or sound card, for a stable signal.',
          'Each channel has an input, a parallel output for an instrument amplifier, a balanced XLR output, an attenuator and a ground lift switch.',
        ),
        features: [
          'Two passive channels, no power supply needed',
          'Impedance matching between instruments and audio equipment',
          'Parallel output feeds a guitar amplifier while the XLR output feeds the mixer',
          'Attenuator with 0 / -20 / -40 dB settings',
          'Ground lift switch on each channel',
        ],
        applications: [
          'Connecting electric guitars and keyboards to a mixing console',
          'Studio recording through a sound card, with effects software such as Guitar Rig',
          'Live acoustic instruments',
          'Desktop recording',
        ],
        specs: table([
          ['Model', 'FI-DB2'],
          ['Type', 'Dual channel passive direct box'],
          ['Input', '50 kΩ, 1/4" TS'],
          ['Parallel output (PARA OUT)', '50 kΩ, 1/4" TS, wired in parallel with the input'],
          ['Attenuator (ATT)', '0 / -20 / -40 dB'],
          ['Balanced output', 'XLR, 600 Ω (pin 1 ground, pin 2 hot, pin 3 cold)'],
          ['Ground lift', 'On / off switch'],
          ['Dimensions', '120 × 132 × 45 mm (4.72 × 5.2 × 1.77 in)'],
        ]),
      },
    },
  ],
});

// Gabriel's reply to the spec review (FROGIS_Website_Spec_Reply_EN_20261212.xlsx, sheet "Specs to publish"): missing
// values added, wrong ones corrected. Working notes in the cells (how a value was derived) are left out.
// Not entered in this fix (see 2026-12-14-fi-pow8-1u-fs4d-4-inch below), as they contradict the product page: FI-POW8 size and weight (a 1U unit, ours is 1.5U) and
// the 4-inch drivers in the FS4D type line (its drivers are 3.25"). Amplifier power consumption has no figures yet.
const AMP_POWER = [['Power supply', 'AC 110–130 V / 220–240 V selectable, 50/60 Hz']];
const SUB_IO = [['Signal connectors', 'XLR (balanced) input / output + RCA']];
const NL4 = [['Connector', 'speakON NL4']];
const LOW_Z_ONLY = [['Impedance', '8 Ω low impedance only; no 70 / 100 V taps']];
const STEEL = ['Material and finish', 'Steel, black powder-coated'];
const PRODUCT_SPEC_HEAD = ['<p><strong>Product Specification</strong></p>', ''];
FIXES.push({
  id: '2026-12-14-spec-reply',
  products: [
    // Point source
    {
      slug: 'fi-cb10',
      replace: [
        ['A 10-inch ferrite magnet woofer with a 1-inch compression driver on the same axis gives a compact, high-output point source with controlled coverage and a fuller low end.',
          'A 10-inch woofer and a high-frequency driver with a 1.5-inch throat share the same axis, for a compact, high-output point source with 80° × 80° coverage and a fuller low end.'],
        ['the Phoenix and dual SpeakON NL4 connectors make', 'the M8 rigging points and the dual speakON NL4 connectors make'],
        ['10 inch ferrite magnet woofer with 1 inch compression driver (coaxial)', '10 inch woofer and 1.5 inch throat high-frequency driver (coaxial), 80° × 80° coverage'],
        ['350 W power handling and up to 127 dB peak SPL', '350 W (AES) power handling and up to 127 dB peak SPL'],
        ['Phoenix connector and dual SpeakON NL4 for easy system integration', 'Dual speakON NL4 connectors for easy system integration'],
      ],
      set: {
        specs: table([
          ['Model', 'FI-CB10'],
          ['System type', 'Single 10" two-way coaxial full-range loudspeaker'],
          ['Frequency response', '70 Hz – 20 kHz'],
          ['Sensitivity (1 W / 1 m)', '96 dB'],
          ['Nominal impedance', '8 Ω'],
          ['Rated power (AES)', '350 W'],
          ['Low-frequency driver', '1 × 10" woofer, 75 mm voice coil'],
          ['High-frequency driver', '1 × 1.5" throat, 75 mm voice coil'],
          ['Nominal coverage (H × V)', '80° × 80°'],
          ['Maximum SPL', '121 dB (continuous) / 127 dB (peak)'],
          ['Rigging hardware', 'M8 rigging points, base mount'],
          ['Connectors', '2 × NL4MP'],
          ['Dimensions', '345 × 370 × 480 mm'],
          ['Net weight', '17 kg'],
        ]),
      },
    },
    { slug: 'fi-ct4ip', specRows: [{ after: 'Maximum SPL', rows: [['Coverage angle', '135° conical']] }] },
    { slug: 'fi-ct6ip', specRows: [{ after: 'Maximum SPL', rows: [['Coverage angle', '120° conical']] }] },
    {
      slug: 'fi-gs6dx',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '107 dB @ 1 m']] },
        { after: 'Dispersion', rows: [['IP rating', 'IP55'], ['Connector', 'Waterproof flying lead (fixed cable, no connector)']] },
        { after: 'Base Diameter', rows: [['Weight', '6.5 kg']] },
      ],
    },
    {
      slug: 'fi-m50',
      specRows: [{ after: 'Maximum SPL', rows: [['Coverage angle (H × V)', '120° × 120°'], ['Input impedance / sensitivity', '10 kΩ balanced; +4 dBu / −10 dBV']] }],
    },
    {
      slug: 'fi-sms4-b-w',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '108 dB @ 1 m'], ['Coverage angle (H × V)', '110° × 110°']] },
        { after: 'Line input', rows: [['IP rating', 'IP65']] },
        { row: 'Net Weight', rows: [['Net weight (woofer driver only)', '685 g']] },
      ],
    },
    {
      slug: 'fi-sms6-b-w',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '112 dB @ 1 m'], ['Coverage angle', '105° conical']] },
        { after: 'Line input', rows: [['IP rating', 'IP65']] },
        { row: 'Net Weight', rows: [['Net weight (woofer driver only)', '1.1 kg']] },
      ],
    },
    {
      slug: 'fi-sms6eco',
      specRows: [
        { row: 'Peak Power', rows: [['Rated power (RMS)', '50 W'], ['Peak Power', '100 W']] },
        { row: 'Selectable Constant Voltage', rows: [['Selectable Constant Voltage', '70 V / 100 V']] },
        { after: 'Frequency Response', rows: [['Sensitivity (1 W / 1 m)', 'approx. 81 dB']] },
        { after: 'Max Continuous SPL', rows: [['Coverage angle', '105° conical'], ['Connector', 'Waterproof connector']] },
      ],
      replace: [['10V–100V constant voltage', '70 V / 100 V constant voltage'], ['10–100V constant voltage', '70 V / 100 V constant voltage']],
    },
    {
      slug: 'fi-sms6pro',   // the page showed the FI-SMS6 (B/W) table
      set: {
        specs: [
          { title: 'General Specification', rows: [
            ['Type', 'FI-SMS6 (PRO)'],
            ['Frequency response', '50 Hz – 20 kHz'],
            ['Sensitivity', '93 dB @ 1 W / 1 m'],
            ['Power handling', '80 W'],
            ['Power taps', '80 / 40 / 25 / 10 W & 8 Ω'],
            ['Line input', '100 V / 70 V'],
            ['Dimensions', '344.5 × 220 × 227.3 mm'],
          ] },
          { title: 'Physical Specification', rows: [
            ['Material (panel)', 'HIPS'],
            ['Grille', 'Powder-coated aluminium mesh'],
            ['Component (L.Speaker)', '6.5" woofer'],
            ['Component (H.Speaker)', '1" silk dome'],
            ['Finished colour', 'White / Black'],
            ['Unit weight', '4.3 kg'],
          ] },
          { title: 'Woofer Speaker Specification', rows: [
            ['Voice coil size', 'ASV ø25.5 × ø0.19 × 2 layers'],
            ['DC impedance', '6.8 Ω'],
            ['Former', 'ASV'],
            ['Magnet', 'Ferrite (400 g) ø90 × ø32 × 15 (Y30)'],
            ['Basket', 'Iron'],
            ['Cone material', 'Paper'],
            ['Spider', 'Conex'],
            ['Dust cap', 'Paper'],
            ['Net weight (woofer driver only)', '1.1 kg'],
          ] },
        ],
      },
    },
    {
      slug: 'fi-sms8-b-w',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '114 dB @ 1 m'], ['Coverage angle (H × V)', '100° × 100°'], ...LOW_Z_ONLY] },
        { after: 'Weather Protection', rows: [['Connector', 'Waterproof flying lead (fixed cable, no connector)']] },
      ],
    },
    // Ceiling and pendant
    { slug: 'fi-cs2w', specRows: [{ after: 'Max SPL', rows: [['Coverage angle', '130° conical']] }] },
    {
      slug: 'fi-cs3',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '105 dB @ 1 m'], ['Coverage angle', '130° conical']] },
        { after: 'Frequency Range', rows: [['Connector', 'Push-type binding post terminals']] },
      ],
    },
    { slug: 'fi-cs4w', specRows: [{ after: 'Frequency Response (+/- 10dB)', rows: [['Coverage angle', '90°–120° adjustable (rotatable tweeter)']] }] },
    { slug: 'fi-cs5w', specRows: [{ after: 'Sensitivity', rows: [['Max SPL', '107 dB @ 1 m'], ['Coverage angle', '110° conical (fixed tweeter)']] }] },
    { slug: 'fi-cs8w', specRows: [{ after: 'Frequency Response (+/- 10dB)', rows: [['Coverage angle', '110° conical']] }] },
    {
      slug: 'fi-cs6bt',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '109 dB @ 1 m'], ['Coverage angle', '110° conical']] },
        { after: 'Rated power', rows: [['Connector', 'Phoenix (Euroblock) terminal']] },
      ],
    },
    {
      slug: 'fi-mdx8',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '112 dB @ 1 m'], ['Coverage angle', '110° conical']] },
        { after: 'Enclosure', rows: [['Connector', 'Phoenix (Euroblock) terminal']] },
      ],
    },
    {
      slug: 'fi-hps5w-b',   // the page showed the FI-HPS6 figures
      specRows: [
        { row: 'Frequency Response', rows: [['Frequency Response', '75 Hz – 20 kHz']] },
        { row: 'Sensitivity', rows: [['Sensitivity', '85 dB @ 1 W / 1 m'], ['Max SPL', '100 dB @ 1 m (calculated)']] },
        { row: 'Power Taps', rows: [['Power Taps', '20 / 10 / 5 / 2.5 W (100 V)']] },
        { row: 'Rated power', rows: [['Rated power', '30 W @ 8 Ω']] },
        { row: 'Connection', rows: [['Connection', 'Phoenix, 4 contacts']] },
        { row: 'Dimensions', rows: [['Dimensions', 'ø192 × 315 mm']] },
        { row: 'Net Weight', rows: [['Net Weight', 'approx. 1.5 kg']] },
        { row: 'Packing Weight', rows: [['Packing Weight', 'approx. 7 kg / 4 pcs']] },
      ],
    },
    { slug: 'fi-hps6w-b', specRows: [{ after: 'Sensitivity', rows: [['Max SPL', '108 dB @ 1 m (calculated)']] }] },
    // Columns and line arrays
    { slug: 'fs4ip', specRows: [{ after: 'Maximum SPL (1 m) Peak', rows: LOW_Z_ONLY }, { after: 'Finish', rows: [['IP rating', 'IP65'], ...NL4] }] },
    { slug: 'fs8ip', specRows: [{ after: 'Maximum SPL (1 m) Peak', rows: LOW_Z_ONLY }, { after: 'Finish', rows: [['IP rating', 'IP65'], ...NL4] }] },
    { slug: 'fs12-array', specRows: [{ after: 'Impedance', rows: NL4 }] },
    { slug: 'fs15-array', specRows: [{ after: 'Impedance', rows: NL4 }] },
    { slug: 'fs4d', specRows: [{ row: 'Type', rows: [['Type', 'Vetro FS4D column speaker']] }] },
    {
      slug: 'fa-2x10s',
      specRows: [{ row: 'Frequency response', rows: [['Frequency response', '30 Hz – 200 Hz (±3 dB)'], ['Coverage angle (H × V)', 'Omnidirectional below 200 Hz']] }],
    },
    { slug: 'fa-2x12tp', specRows: [{ before: 'Peak power', rows: [['Rated power (RMS / AES)', 'LF 600 W / HF 160 W']] }] },
    // Subwoofers
    { slug: 'fi-sub10a', specRows: [{ after: 'Transducers', rows: SUB_IO }] },
    { slug: 'fi-sub12a', specRows: [{ after: 'Transducers', rows: SUB_IO }] },
    { slug: 'fi-sub10p', specRows: [{ after: 'Power handling', rows: [['Sensitivity (1 W / 1 m)', 'approx. 91 dB']] }, { after: 'Transducers', rows: NL4 }] },
    {
      slug: 'fi-sub12p',
      specRows: [
        { row: 'SPL', rows: [['Sensitivity (1 W / 1 m)', 'approx. 92 dB'], ['Max SPL', '117 dB cont. / 123 dB peak']] },
        { after: 'Transducers', rows: NL4 },
      ],
    },
    {
      slug: 'fi-sub12ip',
      specRows: [
        { after: 'Sensitivity', rows: [['Max SPL', '112 dB @ 1 m']] },
        { after: 'Cabinet Dimensions', rows: [['Weight', '14 kg'], ['IP rating', 'IP55'], ...NL4] },
      ],
    },
    { slug: 'fi-sub18a', specRows: [{ row: 'Power consumption', rows: [['Rated output power', '1200 W']] }] },
    { slug: 'fi-sub6a', specRows: [{ after: 'Product Type', rows: [['Driver size', '6.5"']] }, { after: 'Frequency Response', rows: [['Max SPL', '102 dB @ 1 m']] }] },
    { slug: 'fi-sub8cs', specRows: [{ after: 'Sensitivity (1 W / 1 m)', rows: [['Max SPL', '115 dB @ 1 m']] }] },
    { slug: 'fs-sub12', specRows: [{ after: 'Crossover', rows: SUB_IO }] },
    { slug: 'fs-sub15', specRows: [{ after: 'Crossover', rows: SUB_IO }] },
    { slug: 'fs-sub12p', specRows: [{ after: 'Impedence', rows: NL4 }] },
    { slug: 'fs-sub15p', specRows: [{ after: 'Impedence', rows: NL4 }] },
    // Amplifiers, mixers
    ...['fi-amp2', 'fi-amp4', 'fi-amp8', 'fi-amp4k', 'fi-amp300x2v', 'fi-amp500x2', 'fi-amp500x2v', 'fi-amp850x2', 'fi-amp350ktv'].map((slug) => ({
      slug, specRows: [{ after: 'Protection', rows: AMP_POWER }],
    })),
    {
      slug: 'fi-mix8a',   // the power section repeated the EQ figures
      specRows: [
        { row: 'Rated Power Output', rows: [['Rated Power Output', '280 W @ 4 Ω (1 kHz, THD 1%)'], ['Music power', '560 W @ 4 Ω']] },
        { row: 'Power Consumption', rows: [['Power Consumption', '50 W @ 1/8 rated output; approx. 330 W at full load (calculated)']] },
        { row: 'Operating Voltage', rows: [['Operating Voltage', 'AC 100–120 V / 220–240 V selectable, 50/60 Hz']] },
        { row: 'Fuse Ratings', rows: [['Fuse Ratings', '100–120 V: 1 A slow-blow, 5 × 20 mm; 220–240 V: 0.5 A slow-blow, 5 × 20 mm']] },
        { row: 'Net Dimension', rows: [['Net Dimension', '390 × 320 × 85 mm']] },
        { row: 'Package Dimension', rows: [['Package Dimension', '420 × 415 × 135 mm']] },
      ],
    },
    { slug: 'fi-mix24', specRows: [{ row: 'Low', rows: [['Low', '80 Hz +/- 15 dB']] }] },
    // Microphones and headphones
    { slug: 'fi-eh300', specRows: [{ after: 'Impedance', rows: [['Sensitivity', '110 dB (1 kHz / 1 mW)']] }] },
    { slug: 'fi-wp2hl', specRows: [{ after: 'Form Factor', rows: [['Lavalier polar pattern', 'Omnidirectional']] }] },
    {
      slug: 'fi-wp2v',
      specRows: [
        { after: 'Microphone Type', rows: [['Polar pattern', 'Supercardioid']] },
        { row: 'Maximum audio input level', rows: [['Maximum audio input level', '140 dB SPL']] },
      ],
    },
    {
      slug: 'fi-wp2v100',
      specRows: [
        { row: '￼￼Frequency range and transmitter output level', rows: [['Frequency range and transmitter output level', '470-490Mhz']] },
        { before: 'Maximum audio input level', rows: [['Polar pattern', 'Supercardioid'], ['Output impedance', '200 Ω']] },
        { row: 'Size', match: 'Image Rejection', rows: [['Image Rejection', '>70dB']] },
      ],
    },
    {
      slug: 'fi-sp',
      set: {
        subtitle: '4-channel antenna combiner / distributor',
        specs: [
          { title: 'System', rows: [
            ['Type', '4-channel antenna combiner / distributor (BNC × 2 in, BNC × 10 out)'],
            ['Frequency Range', '450 MHz – 950 MHz'],
            ['Insertion Loss', '2–4 dB'],
            ['Internal Amplifier Gain', '6 dB'],
            ['Internal Amplifier Noise Factor', '1.5 dB'],
            ['Output Interface Isolation', '> 30 dB'],
            ['Input / output impedance', '50 Ω'],
          ] },
          { title: 'Physical', rows: [
            ['Input Interface', '2 × BNC male'],
            ['Output Interface', '10 × BNC male'],
            ['DC outlets', '4 (600 mA each)'],
            ['Indicators', '1 × power LED, 2 × signal LED'],
            ['Power supply', 'DC 12 V / 3 A external adaptor'],
            ['Dimensions', '482 × 45 × 175 mm (19" rack, 1U)'],
            ['Net weight', '2 kg'],
            ['Operating temperature', '−10 ~ +50 °C'],
          ] },
        ],
      },
    },
    // Brackets: the specification lines move from the description to the table
    {
      slug: 'fi-ang',
      set: { specs: table([['Load capacity', '≤ 10 kg'], ['Horizontal angle', '−90° ~ +90°'], ['Vertical angle', '−15° ~ +20°'], ['Compatible models', 'FI-SMS4 (W/B), FI-SMS6 (W/B)'], STEEL]) },
      replace: [PRODUCT_SPEC_HEAD, ['<p>Load bearing: &lt;= 10KG</p>', ''], ['<p>Horizontal Angle: -90°~ + 90°</p>', ''], ['<p>Vertical Angle: -15° ~ + 20°</p>', '']],
    },
    { slug: 'fi-ang3', set: { specs: table([['Compatible models', 'FA-3X10TP, FA-2X8TP, FA-10TP'], STEEL]) } },
    {
      slug: 'fp-bracket1',
      set: { specs: table([['Load capacity', '≤ 50 kg'], ['Horizontal angle', '−90° ~ +90°'], ['Vertical angle', '0° ~ +30°'], ['Wall offset', '≤ 37 cm'], ['Compatible models', 'FP8, FP12, FP15, FP8P, FP12P, FP15P'], STEEL]) },
      replace: [PRODUCT_SPEC_HEAD, ['<p>Load bearing: &lt;= 50KG</p>', ''], ['<p>Horizontal Angle: -90°~ + 90°</p>', ''], ['<p>Vertical Angle: 0° ~ + 30°</p>', '']],
    },
    {
      slug: 'fs-bracket1',
      set: { specs: table([['Load capacity', '≤ 40 kg'], ['Horizontal angle', '−90° ~ +90°'], ['Vertical angle', '−7.5° ~ +90°'], ['Compatible models', 'FS12, FS15'], STEEL]) },
      replace: [PRODUCT_SPEC_HEAD, ['<p>Load bearing: &lt;= 40KG</p>', ''], ['<p>Horizontal Angle: -90°~ + 90°</p>', ''], ['<p>Vertical Angle: -7.5° ~ + 90</p>', '']],
    },
    {
      slug: 'fs-bracket2',
      set: { specs: table([['Load capacity', '≤ 20 kg'], ['Horizontal angle', '−90° ~ +90°'], ['Vertical angle', '−5° ~ +30°'], ['Compatible models', 'FS2X3, FS4X3'], ['Speaker mounting holes', 'ø8: 60–80 mm; ø6: 30–80 mm'], ['Dimensions', '75 / 100 / 65 mm (see the drawing in the data sheet)'], STEEL]) },
      replace: [PRODUCT_SPEC_HEAD, ['<p>Load bearing: &lt;= 20KG</p>', ''], ['<p>Horizontal Angle: -90°~ + 90°</p>', ''], ['<p>Vertical Angle: -5° ~ + 30°</p>', '']],
    },
    // Item lists, from the PDFs on these two pages
    {
      slug: 'fi-tms',
      set: {
        specs: [
          { title: 'Microphone stands', rows: [['FI-TMS', 'Tall microphone stand with boom'], ['FI-SMS', 'Short microphone stand with boom'], ['FI-RMS', 'Round base microphone stand']] },
          { title: 'Microphone cables', rows: [['FI-MC1', 'Microphone cable, 1 m'], ['FI-MC6', 'Microphone cable, 6 m'], ['FI-MC10', 'Microphone cable, 10 m']] },
          { title: 'Patch boxes', rows: [
            ['FI-PT-12/4/10M', '12 in / 4 out, with 10 m snake'], ['FI-PT-12/4/20M', '12 in / 4 out, with 20 m snake'], ['FI-PT-12/4/30M', '12 in / 4 out, with 30 m snake'],
            ['FI-PT-16/4/10M', '16 in / 4 out, with 10 m snake'], ['FI-PT-16/4/20M', '16 in / 4 out, with 20 m snake'], ['FI-PT-16/4/30M', '16 in / 4 out, with 30 m snake'],
          ] },
          { title: 'Miscellaneous', rows: [
            ['FI-SS', 'Speaker stand (tripod)'], ['FI-Vent / FI-Blank', 'Vent and blank panels, 1U'],
            ['FI-PBar4', 'Universal power bar, 4 outlets, IEC connection'], ['FI-POW12', 'Power sequencer / distribution, 12 outlets'],
          ] },
        ],
      },
    },
    {
      slug: 'fi-xlrf10',
      set: {
        specs: [
          { title: 'Connectors', rows: [
            ['FI-XLRM10 / FI-XLRM100', 'XLR male connector, bulk 10 / 100'], ['FI-XLRF10 / FI-XLRF100', 'XLR female connector, bulk 10 / 100'],
            ['FI-TRS10 / FI-TRS100', '1/4" TRS connector, bulk 10 / 100'], ['FI-RCA10 / FI-RCA100', 'RCA male connector, bulk 10 / 100'],
            ['FI-SC4-10 / FI-SC4-100', 'Speakon connector (4 contacts), bulk 10 / 100'], ['FI-SPAD', 'Speakon female to female adaptor, bulk 10'],
          ] },
          { title: 'Adaptor cables, 1.5 m', rows: [
            ['FI-XM-TRS1.5', 'XLR male to TRS 6.5 mm'], ['FI-XF-TRS1.5', 'XLR female to TRS 6.5 mm'], ['FI-TRS-R1.5', '1/4" TRS to RCA male'],
            ['FI-XM-R1.5', 'XLR male to RCA male'], ['FI-XF-R1.5', 'XLR female to RCA male'],
          ] },
          { title: 'Speakon cables', rows: [
            ['FI-SC1.5M', '1.5 m, 4 conductors, GA.10 / 2.5 mm'], ['FI-SC6M', '6 m, 4 conductors, GA.10 / 2.5 mm'], ['FI-SC10M', '12 m, 4 conductors, GA.10 / 2.5 mm'],
          ] },
          { title: 'Cable by the roll, 100 m', rows: [
            ['FI-MCM-100', 'Microphone cable'], ['FI-SCM2-100', 'Speaker cable, 2 conductors, GA.10 / 2.5 mm'], ['FI-SCM4-100', 'Speaker cable, 4 conductors, GA.10 / 2.5 mm'],
          ] },
        ],
      },
    },
  ],
});

// User, 14 Dec 2026, on the two rows held back from the spec reply: FI-POW8 is a 1U unit, and FS4D follows the
// spreadsheet (4 × 4" drivers).
FIXES.push({
  id: '2026-12-14-fi-pow8-1u-fs4d-4-inch',
  products: [
    {
      slug: 'fi-pow8',
      set: { subtitle: '1U 8 Channel Intelligent Power Sequencer' },
      specRows: [{ after: 'External Switch', rows: [['Dimensions', '482 × 166 × 44 mm (1U)'], ['Net weight', '2.85 kg']] }],
    },
    {
      slug: 'fs4d',
      set: { subtitle: '53 cm active Array (4 x 4") with Dante audio network' },
      replace: [['four 3.25’’ mid/high', 'four 4’’ mid/high'], ['(4 x 3,25” speakers)', '(4 x 4” speakers)']],
      specRows: [
        { row: 'Type', rows: [['Type', 'Vetro FS4D (4 × 4" column speaker)']] },
        { row: 'Driver Size', rows: [['Driver Size', '4 inch']] },
      ],
    },
  ],
});

// The two data sheets follow the pages (user, 14 Dec 2026): 1U and size / weight on FI-POW8, 4 × 4" drivers on FS4D.
FIXES.push({
  id: '2026-12-14-fi-pow8-fs4d-data-sheets',
  products: ['fi-pow8', 'fs4d'].map((slug) => ({
    slug, set: { files: [{ label: 'Data sheet', file: `uploads/documents/2026/12/${slug}-data-sheet.pdf` }] },
  })),
});

// Gabriel, 17 Dec 2026: the amplifier photos on FI-AMP300X2V / FI-AMP500X2V were blurry (the old 492 px web images;
// FI-AMP500X2V even showed the FI-AMP300X2V front). New photos are rendered from the vector drawings in their own
// data sheets. Both amplifiers have Phoenix inputs and outputs only: no XLR inputs, no Speakon outputs.
const AMP_X2V_CONNECTORS = [
  ['Two channel separate balanced line inputs by XLR Female', 'Two channel separate balanced line inputs on Phoenix connectors'],
  ['Two Speakon (4 contacts) and Two Phoenix output connectors', 'Two Phoenix output connectors'],
];
FIXES.push({
  id: '2026-12-17-amp-x2v-photos-connectors',
  products: [
    {
      slug: 'fi-amp300x2v',
      set: { images: ['uploads/products/2026/12/fi-amp300x2v-1-9ecec1.jpg', 'uploads/products/2026/12/fi-amp300x2v-2-f14242.jpg'] },
      replace: AMP_X2V_CONNECTORS,
    },
    {
      slug: 'fi-amp500x2v',
      set: { images: ['uploads/products/2026/12/fi-amp500x2v-1-7b80bb.jpg', 'uploads/products/2026/12/fi-amp500x2v-2-f14242.jpg'] },
      replace: AMP_X2V_CONNECTORS,
    },
  ],
});

// The same correction in both amplifiers' data sheets and user's guides (Phoenix connectors only). The PDFs are the
// factory files with only those lines changed (frogis-catalog-builder/datasheets/revise_amp_x2v*.py).
FIXES.push({
  id: '2026-12-17-amp-x2v-documents',
  products: ['fi-amp300x2v', 'fi-amp500x2v'].map((slug) => ({
    slug,
    set: {
      files: [
        { label: 'Data sheet', file: `uploads/documents/2026/12/${slug}-data-sheet.pdf` },
        { label: 'Manual', file: `uploads/documents/2026/12/${slug}-manual.pdf` },
      ],
    },
  })),
});

// FI-SMS4 (B/W) still had line breaks of the old site in the middle of sentences ("FI-SMS4<br>to be used",
// "two-<br>way"), "4»" / "1»" for the inch sign, a lower-case "type" row and "This ceiling speaker" for a surface
// mount speaker. Found while building its data sheet in the FI-CS3 layout (17 Dec 2026).
FIXES.push({
  id: '2026-12-17-fi-sms4-text-cleanup',
  products: [
    {
      slug: 'fi-sms4-b-w',
      replace: [
        ['FI-SMS4<br>to be used', 'FI-SMS4 to be used'],
        ['compact two-<br>way', 'compact two-way'],
        ['This ceiling speaker<br>is designed', 'This speaker is designed'],
        ['background music<br>(and/or paging)', 'background music (and/or paging)'],
        ['4» PP Woofer', '4\\" PP Woofer'],
        ['1» PEI', '1\\" PEI'],
        ['["type","FI-SMS4 (B/W)"]', '["Type","FI-SMS4 (B/W)"]'],
      ],
    },
  ],
});

// Data sheets in the FI-CS3 layout, the standard Gabriel and Tri agreed on 17 Dec 2026, for every sheet we had built
// ourselves, plus FI-SMS4 (B/W) and FI-CB10 which had none. Built from the website data by
// frogis-catalog-builder/datasheets/build_cs3_layout.py. New file names, because nginx lets browsers cache /uploads/
// for 30 days; the old files stay where they were.
const CS3_LAYOUT_SHEETS = ['fs4ip', 'fs8ip', 'fi-cb8', 'fi-cb10', 'fi-sub10u', 'fi-sms4-b-w', 'fi-sms8-b-w', 'fi-gs6dx',
  'fi-mdx8', 'fi-sub8cs', 'fi-amp2600', 'fa-2x12tp'];
FIXES.push({
  id: '2026-12-17-cs3-layout-data-sheets',
  products: CS3_LAYOUT_SHEETS.map((slug) => ({
    slug, set: { files: [{ label: 'Data sheet', file: `uploads/documents/2026/12/${slug}-datasheet.pdf` }] },
  })),
});

// Gabriel, 17 Dec 2026: blurry photos are not acceptable. These were old 492 px web images, shown 1.5-2x
// enlarged in the product gallery. Each is replaced by the same view at full size from the product's own data sheet
// or manual (embedded photo, or the vector drawing rendered at 6x for the FI-AMP300DP rear); FP-BRACKET1 now shows
// the data sheet's drawing, whose figures (0-30 deg, 370 mm) match its specs. The FA-3X10T rear photo is shared by
// FA-2X8A and FA-2X8TP. Mic photos are rotated where the old one lay horizontal. FI-MC100: its "Manual" was a large
// product photo, now used as its second photo.
FIXES.push({
  id: '2026-12-17-sharp-photos-from-pdfs',
  products: [
    { slug: 'fi-wp2v', set: { images: ["uploads/products/2026/10/fi-wp2v-1-0b504e.jpg", "uploads/products/2026/10/fi-wp2hl-2-73b24a.jpg", "uploads/2018/09/FI-WP2V-4.jpg", "uploads/products/2026/12/fi-wp2v-4-2cbe5e.jpg", "uploads/products/2026/12/fi-wp2v-5-e6ce2e.jpg", "uploads/products/2026/12/fi-wp2v-6-e1720a.jpg"] } },
    { slug: 'fi-wp2hl', set: { images: ["uploads/2024/05/FI-WP2HL.jpg", "uploads/products/2026/10/fi-wp2hl-2-73b24a.jpg", "uploads/products/2026/10/fi-wp2hl-4-2dd237.jpg", "uploads/products/2026/10/fi-wp2hl-5-155928.jpg", "uploads/products/2026/10/fi-wp2hl-6-dc1b77.jpg", "uploads/products/2026/12/fi-wp2v-6-e1720a.jpg"] } },
    { slug: 'fi-vox2', set: { images: ["uploads/products/2026/12/fi-vox2-1-896cab.jpg", "uploads/products/2026/12/fi-vox2-2-b0d7df.jpg", "uploads/2018/08/FI-VOX1-3.jpg", "uploads/2018/08/vox2_3.jpg", "uploads/2018/08/vox2_2.jpg"] } },
    { slug: 'fa-3x10t', set: { images: ["uploads/products/2026/10/fa-3x10t-2-8de26e.jpg", "uploads/products/2026/10/fa-3x10t-1-a9af80.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg", "uploads/2025/07/FA-3X10TP-3.jpg"] } },
    { slug: 'fa-2x8a', set: { images: ["uploads/products/2026/10/fa-2x8a-2-3f26c5.jpg", "uploads/products/2026/10/fa-2x8a-1-a85a0c.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg", "uploads/2025/07/FA-3X10TP-3.jpg", "uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg"] } },
    { slug: 'fa-2x8tp', set: { images: ["uploads/products/2026/10/fa-2x8tp-2-c5aab9.jpg", "uploads/products/2026/10/fa-2x8tp-1-e9256d.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg", "uploads/2025/07/FA-3X10TP-3.jpg", "uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg"] } },
    { slug: 'fp-bracket1', set: { images: ["uploads/products/2026/12/fp-bracket1-1-99941f.jpg"] } },
    { slug: 'sub6p', set: { images: ["uploads/products/2026/12/sub6p-1-23ad90.jpg", "uploads/products/2026/12/sub6p-2-edba50.jpg", "uploads/products/2026/12/sub6p-3-eb1653.jpg"] } },
    { slug: 'ttm-series', set: { images: ["uploads/products/2026/12/ttm-series-1-352553.jpg", "uploads/2023/09/TTM-Series-2.jpg", "uploads/products/2026/12/ttm-series-rear-2c95a3.jpg", "uploads/2023/09/TTM-Series-4.jpg"] } },
    { slug: 'fi-amp300dp', set: { images: ["uploads/products/2026/10/fi-amp300dp-1-be7390.jpg", "uploads/products/2026/12/fi-amp300dp-rear-542162.jpg"] } },
    { slug: 'fi-mc100', set: { images: ["uploads/2023/09/FI-MC100-3.jpg", "uploads/products/2026/12/fi-mc100-2-39177f.jpg", "uploads/2023/09/FI-MC100-2.jpg"] } },
  ],
});

// FI-MC100 gets its first data sheet, in the FI-CS3 layout (build_cs3_layout.py). Its "Manual" download was a product
// photo, not a manual (that photo is now its second picture), so it is replaced by the data sheet.
FIXES.push({
  id: '2026-12-17-fi-mc100-data-sheet',
  products: [
    {
      slug: 'fi-mc100',
      set: { files: [{ label: 'Data sheet', file: 'uploads/documents/2026/12/fi-mc100-datasheet.pdf' }] },
      replace: [['["multi-purpose room","Conference room"]', '["Multi-purpose rooms","Conference rooms"]']],
    },
  ],
});

// User, 17 Dec 2026: take off the blurry old photos that have no sharper source and whose side of the product is
// already shown by a sharp photo (angled front of FI-AMP8 and FI-P4X6K, TTM front with another screen and angled,
// FI-VOX2 angled, the FA-3X10TP angled rear on FA-3X10T / FA-2X8A / FA-2X8TP).
FIXES.push({
  id: '2026-12-17-drop-blurry-duplicate-photos',
  products: [
    { slug: 'fa-2x8a', set: { images: ["uploads/products/2026/10/fa-2x8a-2-3f26c5.jpg", "uploads/products/2026/10/fa-2x8a-1-a85a0c.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg", "uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg"] } },
    { slug: 'fa-2x8tp', set: { images: ["uploads/products/2026/10/fa-2x8tp-2-c5aab9.jpg", "uploads/products/2026/10/fa-2x8tp-1-e9256d.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg", "uploads/products/2026/12/fa-2x12tp-nogrille-4683a5.jpg"] } },
    { slug: 'fa-3x10t', set: { images: ["uploads/products/2026/10/fa-3x10t-2-8de26e.jpg", "uploads/products/2026/10/fa-3x10t-1-a9af80.jpg", "uploads/products/2026/12/fa-3x10tp-rear-5c4024.jpg"] } },
    { slug: 'fi-amp8', set: { images: ["uploads/products/2026/10/fi-amp8-1-2abc96.jpg", "uploads/products/2026/11/fi-amp8-2-2c2dde.jpg"] } },
    { slug: 'fi-p4x6k', set: { images: ["uploads/products/2026/10/fi-p4x6k-1-417afc.jpg", "uploads/products/2026/10/fi-p4x6k-2-d2905b.jpg", "uploads/2025/09/FI-P4X6K-3.jpg"] } },
    { slug: 'fi-vox2', set: { images: ["uploads/products/2026/12/fi-vox2-1-896cab.jpg", "uploads/products/2026/12/fi-vox2-2-b0d7df.jpg", "uploads/2018/08/vox2_3.jpg", "uploads/2018/08/vox2_2.jpg"] } },
    { slug: 'ttm-series', set: { images: ["uploads/products/2026/12/ttm-series-1-352553.jpg", "uploads/products/2026/12/ttm-series-rear-2c95a3.jpg"] } },
  ],
});

// Gabriel, WeChat 2026-12-19: the Portable line becomes Outdoor, for every IP65 waterproof speaker (his list
// "FROG-IS Waterproof Loudspeaker Range", issue 18 Dec 2026; FI-CT8IP and FI-CS2IP on it are not on the site). They leave
// Installation / Performance. FS12 and FS15, the only Portable products, go to Performance (the user's choice).
FIXES.push({
  id: '2026-12-19-outdoor-line',
  products: [
    { slug: 'fi-ct4ip', set: { product_line: 'outdoor' } },
    { slug: 'fi-ct6ip', set: { product_line: 'outdoor' } },
    { slug: 'fi-mdx8', set: { product_line: 'outdoor' } },
    { slug: 'fi-sms4-b-w', set: { product_line: 'outdoor' } },
    { slug: 'fi-sms6-b-w', set: { product_line: 'outdoor' } },
    { slug: 'fi-sms8-b-w', set: { product_line: 'outdoor' } },
    { slug: 'fi-sms6pro', set: { product_line: 'outdoor' } },
    { slug: 'fi-sms6eco', set: { product_line: 'outdoor' } },
    { slug: 'fi-gs6dx', set: { product_line: 'outdoor' } },
    { slug: 'fs4ip', set: { product_line: 'outdoor' } },
    { slug: 'fs8ip', set: { product_line: 'outdoor' } },
    { slug: 'fi-sub12ip', set: { product_line: 'outdoor' } },
    { slug: 'fs12', set: { product_line: 'performance' } },
    { slug: 'fs15', set: { product_line: 'performance' } },
  ],
});

// Tri, WeChat 2026-12-20 09:28-09:47 (Gabriel agreed): under "All" each family stays together (no Rana between two
// Bufo), in Point source, Slimline array and Ceiling (and the same for the other lists); FA-2X10S leaves the High performance arrays for the Subwoofers
// (Tri's idea to file it under Andria is still open, so it keeps its Golia family, after Andria). Families in display
// order, each from small to big; getProducts() also keeps a family together if a later product breaks the order.
const FAMILY_ORDER_2 = {
  'point-source-speakers': [
    'fi-ct5', 'fi-cb8', 'fi-cb10', 'fi-m50',                                   // Rana
    'fi-ct8', 'fi-ct8x2', 'fi-ct15p',                                          // Toro
    'fp8', 'fp8p', 'fp12', 'fp12p', 'fp15', 'fp15p',                           // Girino
    'fi-ct4ip', 'fi-ct6ip', 'fi-gs6dx',                                        // Bufo
    'fi-sms4-b-w', 'fi-sms6-b-w', 'fi-sms6eco', 'fi-sms6pro', 'fi-sms8-b-w',   // Triton
    'fi-cc4', 'fi-cc8'],                                                       // hidden
  'slimline-array-speaker-systems': [
    'fs2x3', 'fs4x3', 'fs4ip', 'fs8ip', 'fs12-array', 'fs15-array',            // Sala
    'fs4d',                                                                    // Vetro
    'fs12', 'fs15'],                                                           // Girino
  'high-performance-array-speaker-systems': ['fa-x4t', 'fa-2x6t', 'fa-2x8a', 'fa-2x8tp', 'fa-2x12tp', 'fa-3x10t'],
  'ceiling-speakers': [
    'fi-cs2w', 'fi-cs3', 'fi-cs4w', 'fi-cs5w', 'fi-cs6w', 'fi-cs6bt', 'fi-cs8w', 'fi-mdx8',   // Hyla
    'fi-cs6d', 'fi-cs8d',                                                      // Vetro
    'fi-hps5w-b', 'fi-hps6w-b'],                                               // Vola
  subwoofers: [
    'sub6p', 'fi-sub6a', 'fi-sub8cs', 'csub6p',                                // Pico
    'fi-sub10p', 'fi-sub10a', 'fi-sub12p', 'fi-sub12a',                        // Pipa Twin
    'fi-sub10u', 'fi-sub15u',                                                  // Pipa Slim
    'fi-sub12ip',                                                              // Bufo
    'fi-sub15a', 'fi-sub18a', 'fs-sub12', 'fs-sub12p', 'fs-sub15', 'fs-sub15p', 'fa-sub18x2p', 'fi-sub21p',   // Andria
    'fa-2x10s'],                                                               // Golia
  // not in Tri's list, but the same rule: Anura DSP sat before and after the plain Anura amps, Coro and Morfo were mixed
  'amplifier-mixer': [
    'fi-amp2', 'fi-amp4', 'fi-amp8', 'fi-amp4k', 'fi-amp300x2v', 'fi-amp500x2', 'fi-amp500x2v', 'fi-amp850x2',
    'fi-amp2600', 'fi-amp450x4',                                               // Anura
    'fi-amp4d', 'fi-amp300dp', 'fi-amp600dsp', 'fi-amp850dsp', 'fi-amp1200dsp', 'ttm-series',   // Anura DSP
    'fi-amp350ktv', 'fi-p4x6k', 'fi-mix6', 'fi-mix8', 'fi-mix8a', 'fi-mix16', 'fi-mix24',        // Coro
    'fi-p4x8-2', 'fi-dsp1616', 'fi-pow8', 'fi-v48v2', 'fi-dsp0808'],          // Morfo
};
FIXES.push({
  id: '2026-12-20-families-together',
  products: [
    { slug: 'fa-2x10s', collection: 'subwoofers' },
    ...Object.values(FAMILY_ORDER_2).flatMap((slugs) => slugs.map((slug, i) => ({ slug, set: { sort_order: i + 1 } }))),
  ],
});

// Tri, WeChat 2026-12-20 09:39-09:47: FA-X4T shows one cabinet like the other array modules (the top cabinet of the
// stacked front photo, cut at the joint; no single-cabinet photo exists in its data sheet or manual), and the two Hyla
// ceiling speakers without a logo (FI-CS5W, FI-CS6BT) get the green FROGIS print in the centre of the grille, at the
// size of the FI-CS6W print (about 7.5 % of the grille). Originals stay on disk.
FIXES.push({
  id: '2026-12-20-x4t-single-ceiling-logos',
  products: [
    { slug: 'fa-x4t', frontImage: 'uploads/products/2026/12/fa-x4t-single-7f39e2.jpg', addFront: true },
    { slug: 'fi-cs5w', set: { images: ['uploads/products/2026/12/fi-cs5w-logo-aaef00.jpg', 'uploads/products/2026/10/fi-cs5w-1-32527a.jpg',
      'uploads/products/2026/10/fi-cs5w-2-27862c.jpg', 'uploads/products/2026/10/fi-cs5w-4-17a8d1.jpg', 'uploads/products/2026/10/fi-cs5w-5-86f1e3.jpg'] } },
    { slug: 'fi-cs6bt', set: { images: ['uploads/products/2026/12/fi-cs6bt-logo-fe650a.jpg', 'uploads/products/2026/10/fi-cs6bt-2-278818.jpg',
      'uploads/products/2026/10/fi-cs6bt-3-9c194f.jpg'] } },
  ],
});

// Tri, WeChat 2026-12-22 15:46: FI-SUB12P and FI-SUB12A are 30-250 Hz (was 35-250 Hz), so they qualify as movie subs.
// Page 2 of both data sheets and the three FI-SUB12A lines in src/content/solutions.ts were changed with it. The data
// sheets get a new path because browsers keep the old one for 30 days; the old path serves the same new file.
FIXES.push({
  id: '2026-12-24-sub12-30hz',
  products: ['fi-sub12p', 'fi-sub12a'].map((slug) => ({
    slug,
    set: { files: [{ label: 'Data sheet', file: `uploads/2026/12/${slug.toUpperCase()}.pdf` }] },
    specRows: [{ row: 'Frequency response', match: '35 Hz', rows: [['Frequency response', '30 Hz – 250 Hz']] }],
  })),
});

// Gabriel, WeChat 2026-12-24 14:06-14:37: FI-SMS6(PRO) is IP65 (was "IPX56"), the FI-SUB18A DSP presets are FLAT / KICK /
// DEEP (the feature list said Music Club Speech), FS4D is rated 60 W at 8 ohm (was 120 W). The three data sheets say the
// same; they get a new path because browsers keep the old one for 30 days, and the old paths serve the corrected files.
FIXES.push({
  id: '2026-12-24-ip65-presets-fs4d-power',
  products: [
    {
      slug: 'fi-sms6pro',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-SMS6-PRO.pdf' }] },
      replace: [['Waterproof grade IPX56', 'Waterproof grade IP65']],
    },
    {
      slug: 'fi-sub18a',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-SUB18A.pdf' }] },
      replace: [['DSP presets: Music Club Speech', 'DSP presets: FLAT / KICK / DEEP']],
    },
    {
      slug: 'fs4d',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FS4D.pdf' }] },
      specRows: [{ row: 'Rated power', match: '120W', rows: [['Rated power', '60 W @ 8 Ohm']] }],
    },
  ],
});

// Gabriel, WeChat 2026-12-24 14:54: FA-SUB21P has a frequency range of 30-500 Hz ("20Hz - 120 KHz +/- 3dB" was wrong). The
// data sheet says the same; new path for the same reason as above.
FIXES.push({
  id: '2026-12-24-fa-sub21p-range',
  products: [{
    slug: 'fi-sub21p',
    set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FA-SUB21P.pdf' }] },
    specRows: [{ row: 'Frequency Response', match: '120 KHz', rows: [['Frequency Range', '30 Hz – 500 Hz']] }],
  }],
});

// Gabriel, WeChat 2026-12-25 13:14: FI-AMP2/4/8 give 250 W per channel at 4 ohm (240 W was wrong; 8 ohm and bridged power
// stay), FI-AMP4K has 4 volume controls, FI-AMP850DSP gives 850 W per channel at 8 ohm. The PDFs, including the volume
// controls of FI-AMP500X2 and FI-AMP850X2 (2, not 8), are corrected as well; new paths because /uploads is cached.
const AMP248_MANUAL = { label: 'Manual', file: 'uploads/2026/12/FI-AMP248-manual.pdf' };
FIXES.push({
  id: '2026-12-31-fi-amp-corrections',
  products: [
    {
      slug: 'fi-amp2',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP2.pdf' }, AMP248_MANUAL] },
      replace: [['240 Watts per channel at 4Ω', '250 Watts per channel at 4Ω'], ['2 x 240 W', '2 x 250 W']],
    },
    {
      slug: 'fi-amp4',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP4.pdf' }, AMP248_MANUAL] },
      replace: [['240 Watts per channel at 4Ω', '250 Watts per channel at 4Ω'], ['4 x 240 W', '4 x 250 W']],
    },
    {
      slug: 'fi-amp8',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2018/08/FI-AMP8-1.pdf' }, AMP248_MANUAL] },
      replace: [['240 Watts per channel at 4Ω', '250 Watts per channel at 4Ω'], ['8 x 240 W', '8 x 250 W']],
    },
    { slug: 'fi-amp500x2', set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP500X2.pdf' }] } },
    { slug: 'fi-amp850x2', set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP850X2.pdf' }] } },
    {
      slug: 'fi-amp4k',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP4K.pdf' }] },
      replace: [['8 x Volume Ctl.', '4 x Volume Ctl.']],
    },
    {
      slug: 'fi-amp850dsp',
      set: { files: [{ label: 'Data sheet', file: 'uploads/2026/12/FI-AMP850DSP.pdf' }] },
      replace: [['4 x 800 W', '4 x 850 W']],
    },
  ],
});

const JSON_COLUMNS = new Set(['images', 'files', 'features', 'applications', 'specs']);
const TEXT_COLUMNS = ['subtitle', 'description', 'features', 'applications', 'specs'];
const COLUMNS = new Set(['title', 'subtitle', 'description', 'sort_order', 'is_active', 'is_new', 'product_line', 'series', ...JSON_COLUMNS]);

const db = await connect();
await db.query(
  `CREATE TABLE IF NOT EXISTS content_fixes (
     id VARCHAR(100) NOT NULL PRIMARY KEY,
     applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
);
const [done] = await db.query('SELECT id FROM content_fixes');
const applied = new Set(done.map((row) => row.id));

let count = 0;
try {
  for (const fix of FIXES) {
    if (applied.has(fix.id)) continue;
    await db.beginTransaction();
    const notes = [];
    for (const [key, value] of Object.entries(fix.settings ?? {})) {   // a site setting (JSON), replaced whole
      await db.query(
        'INSERT INTO settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
        [key, JSON.stringify(value)],
      );
      notes.push(`setting ${key}`);
    }
    for (const { slug, published_at: when } of fix.postDates ?? []) {   // move a post's publication time
      await db.query('UPDATE posts SET published_at = ?, updated_at = NOW() WHERE slug = ?', [when, slug]);
      notes.push(`post ${slug} -> ${when}`);
    }
    for (const post of fix.posts ?? []) {   // a new News & projects post; left alone if the slug already exists
      const [[found]] = await db.query('SELECT id FROM posts WHERE slug = ?', [post.slug]);
      if (found) { notes.push(`post ${post.slug} exists, skipped`); continue; }
      await db.query(
        `INSERT INTO posts (slug, title, excerpt, content, featured_image, is_published, published_at, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 1, ?, NOW(), NOW())`,
        [post.slug, post.title, post.excerpt, post.content, post.featured_image, post.published_at],
      );
      notes.push(`post ${post.slug}`);
    }
    for (const { slug, newSlug, set = {}, replace = [], specRows = [], create, collection: moveTo, frontImage, addFront } of fix.products ?? []) {
      let [[row]] = await db.query('SELECT id, images FROM products WHERE slug = ?', [slug]);
      if (frontImage) {
        // Move one of the product's photos to the front (the card thumbnail). With addFront a new photo is added there;
        // otherwise the product is left alone if the photo is no longer among its own.
        const images = row ? JSON.parse(row.images || '[]') : [];
        if (!row || (!addFront && !images.includes(frontImage))) {
          notes.push(`${slug}: ${frontImage} not found, skipped`);
          continue;
        }
        const ordered = [frontImage, ...images.filter((image) => image !== frontImage)];
        await db.query('UPDATE products SET images = ?, updated_at = NOW() WHERE id = ?', [JSON.stringify(ordered), row.id]);
        notes.push(slug);
        continue;
      }
      if (create) {
        // A new product: left alone if it already exists (e.g. added in the admin meanwhile).
        if (row) {
          notes.push(`${slug} already exists, skipped`);
          continue;
        }
        const { collection, ...extra } = create;
        const [[coll]] = await db.query('SELECT id FROM collections WHERE slug = ?', [collection]);
        if (!coll) throw new Error(`${fix.id}: collection ${collection} not found`);
        const [result] = await db.query(
          `INSERT INTO products (collection_id, slug, title, subtitle, description, images, files, features, applications, specs,
             is_active, is_new, product_line, sort_order, created_at, updated_at)
           VALUES (?, ?, ?, '', '', '[]', '[]', '[]', '[]', '[]', 1, ?, ?, ?, NOW(), NOW())`,
          [coll.id, slug, set.title ?? slug, extra.is_new ?? 0, extra.product_line ?? null, extra.sort_order ?? 0],
        );
        row = { id: result.insertId };
        notes.push(`${slug} created`);
      } else if (!row) {
        notes.push(`${slug} not found, skipped`);
        continue;
      }
      if (newSlug) {
        const [[taken]] = await db.query('SELECT id FROM products WHERE slug = ?', [newSlug]);
        if (taken) throw new Error(`${fix.id}: cannot rename ${slug}, "${newSlug}" already exists`);
      }
      const entries = Object.entries(set);
      for (const [column] of entries) if (!COLUMNS.has(column)) throw new Error(`${fix.id}: unknown column ${column}`);
      const sets = entries.map(([column]) => `${column} = ?`);
      const values = entries.map(([column, value]) => (JSON_COLUMNS.has(column) ? JSON.stringify(value) : value));
      if (newSlug) {
        sets.push('slug = ?');
        values.push(newSlug);
      }
      if (moveTo) {   // move an existing product to another collection (by collection slug)
        const [[coll]] = await db.query('SELECT id FROM collections WHERE slug = ?', [moveTo]);
        if (!coll) throw new Error(`${fix.id}: collection ${moveTo} not found`);
        sets.push('collection_id = ?');
        values.push(coll.id);
      }
      // Text replacements (e.g. a model name mentioned in the copy) on the columns the fix does not set outright.
      for (const [from, to] of replace) {
        for (const column of TEXT_COLUMNS.filter((c) => !(c in set))) {
          sets.push(`${column} = REPLACE(${column}, ?, ?)`);
          values.push(from, to);
        }
      }
      sets.push('updated_at = NOW()');
      await db.query(`UPDATE products SET ${sets.join(', ')} WHERE id = ?`, [...values, row.id]);
      if (specRows.length) {
        // Single rows of the specification table, found by label (case and a trailing colon are ignored): `row` is
        // replaced by `rows`; `after` / `before` keep the row and add `rows` next to it. `match` (text in the value)
        // picks one of several rows with the same label.
        const [[{ specs }]] = await db.query('SELECT specs FROM products WHERE id = ?', [row.id]);
        const groups = JSON.parse(specs || '[]');
        const key = (label) => String(label).trim().replace(/:+$/, '').toLowerCase();
        for (const { row: target, after, before, match = '', rows } of specRows) {
          const label = target ?? after ?? before;
          const hits = groups.flatMap((group) => group.rows
            .map((entry, index) => ({ group, index, entry }))
            .filter(({ entry }) => key(entry[0]) === key(label) && String(entry[1]).includes(match)));
          if (hits.length === 0) {
            notes.push(`${slug}: spec row "${label}" not found, skipped`);
            continue;
          }
          if (hits.length > 1) notes.push(`${slug}: "${label}" found ${hits.length} times, first one used`);
          const { group, index } = hits[0];
          group.rows.splice(after ? index + 1 : index, target ? 1 : 0, ...rows);
        }
        await db.query('UPDATE products SET specs = ? WHERE id = ?', [JSON.stringify(groups), row.id]);
      }
      if (!create) notes.push(newSlug ? `${slug} -> ${newSlug}` : slug);
    }
    await db.query('INSERT INTO content_fixes (id) VALUES (?)', [fix.id]);
    await db.commit();
    count += 1;
    console.log(`Applied ${fix.id}: ${notes.join(', ')}`);
  }
} catch (error) {
  await db.rollback();
  await db.end();
  throw error;
}
await db.end();
if (count === 0) console.log('Content fixes: nothing new to apply.');
