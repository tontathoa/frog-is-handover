import type { Solution } from './types';

/**
 * The ten /solutions/<slug>/ pages, one per venue type. Every product slug exists in the live catalog and
 * every number quoted is taken from that product's spec rows. Packages are drafts sized with common rules
 * of thumb (ceiling speaker spacing about 2 x (ceiling height - ear height); 70V/100V taps on a channel
 * kept at or below ~80% of the amplifier's rated power) and must be confirmed by Frog-is engineers.
 */
export const SOLUTIONS: Solution[] = [
  // 1 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'restaurant-cafe',
    name: 'Restaurant & cafe',
    title: 'Restaurant Sound Systems: Speakers & Amplifiers',
    description:
      'Restaurant and cafe sound systems from Frog-is: ceiling speakers, compact subwoofers and 70V/100V amplifiers, in packages for small to large dining rooms.',
    h1: 'Sound systems for restaurants and cafes',
    intro: [
      'A restaurant or cafe needs evenly spaced two-way ceiling speakers, a compact subwoofer for warmth at low volume, and an amplifier that splits the room into zones, and Frog-is supplies all three as one matched system. For most dining rooms we start from the [FI-CS6W ceiling speaker](/product/fi-cs6w/), which runs on 70V/100V lines with 30/15/7.5/3.75 W taps, so one amplifier channel can drive a whole room over long cable runs. Small cafes can use the [FI-AMP4D](/product/fi-amp4d/), a compact four-channel amplifier with Bluetooth and a USB player built in.',
      'The aim is background music that sounds the same at every table, never loud in one corner and thin in another, with room to turn it up for evening service. Separate zones for the dining room, bar and terrace let staff set each level independently. Browse the full range of [ceiling speakers](/collection/ceiling-speakers/) or use the packages below as a starting point; Frog-is engineers confirm every layout against your floor plan and ceiling height.',
    ],
    needs: [
      'Even coverage at low listening levels, so no table sits under a loud speaker',
      'Clear announcements from staff without raising the music',
      'Separate zones for the dining room, bar and terrace',
      '70V/100V distribution for long cable runs and easy expansion',
      'Discreet ceiling or surface speakers that suit the interior',
      'Low-end warmth from a compact subwoofer, kept below conversation level',
    ],
    products: [
      {
        role: 'Ceiling speakers',
        slugs: ['fi-cs6w', 'fi-cs5w', 'fi-mdx8'],
        why: 'The FI-CS6W pairs a 6-inch woofer with a 1-inch silk tweeter and 70V/100V taps from 6 to 30 W; the FI-MDX8 adds dual passive radiators for a 45 Hz to 20 kHz response in premium rooms.',
      },
      {
        role: 'Surface speakers',
        slugs: ['fi-sms6-b-w', 'fi-sms4-b-w'],
        why: 'Black or white surface-mount speakers with 70V/100V taps (up to 60 W on the FI-SMS6) for bar counters, terraces and rooms where the ceiling cannot be cut.',
      },
      {
        role: 'Subwoofer',
        slugs: ['sub6p', 'fi-sub10a', 'fi-sub8cs'],
        why: 'The FI-SUB6P reaches 40 Hz from a 20 cm stainless steel IP54 enclosure; the FI-SUB10A has its own 200 W amplifier with level, low-pass and phase controls.',
      },
      {
        role: 'Amplifiers',
        slugs: ['fi-amp4d', 'fi-amp300x2v', 'fi-amp500x2v'],
        why: 'The FI-AMP4D (4 x 50 W at 4 Ω) suits small cafes; the FI-AMP300X2V and FI-AMP500X2V deliver 300 W or 500 W per channel directly on 70V/100V lines, one channel per zone.',
      },
      {
        role: 'Sources and zone control',
        slugs: ['fi-mix6', 'fi-dsp1616'],
        why: 'The FI-MIX6 mixes a music player and a microphone with +48 V phantom power; the FI-DSP1616 matrix routes several sources and a paging microphone to several zones.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 80 m²',
        summary: 'A cafe, bakery or small dining room with one music zone and music from a phone or USB stick.',
        items: [
          { product: 'fi-cs5w', qty: 4, role: 'Ceiling speakers, 8 Ω mode, two per amplifier channel' },
          { product: 'sub6p', qty: 1, role: 'Compact subwoofer on amplifier channels 3 and 4' },
          { product: 'fi-amp4d', qty: 1, role: 'Amplifier with Bluetooth and USB player' },
        ],
        layout: { width: 10, depth: 8, speakers: [{ kind: 'ceiling', count: 4 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Medium',
        area: '80–200 m²',
        summary: 'A full-service restaurant with a dining room and a bar area run as two zones.',
        items: [
          { product: 'fi-cs6w', qty: 10, role: 'Ceiling speakers, dining room and bar, 15 W tap' },
          { product: 'fi-sub10a', qty: 1, role: 'Active subwoofer, dining room' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, one channel per zone' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for music source and microphone' },
        ],
        layout: { width: 14, depth: 12, speakers: [{ kind: 'ceiling', count: 10 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Large',
        area: '200–400 m²',
        summary: 'A large restaurant or food hall with dining and bar zones and paging from the host stand.',
        items: [
          { product: 'fi-cs6w', qty: 16, role: 'Ceiling speakers, dining room, 15 W tap' },
          { product: 'fi-sms6-b-w', qty: 4, role: 'Surface speakers, bar, 15 W tap' },
          { product: 'fi-sub10a', qty: 2, role: 'Active subwoofers' },
          { product: 'fi-amp500x2v', qty: 1, role: 'Amplifier, 100V line, dining and bar channels' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for sources, zones and paging' },
          { product: 'fi-mc100', qty: 1, role: 'Paging microphone at the host stand' },
        ],
        layout: {
          width: 20,
          depth: 16,
          speakers: [
            { kind: 'ceiling', count: 16 },
            { kind: 'wall', count: 4 },
            { kind: 'sub', count: 2 },
          ],
        },
      },
    ],
    layoutNotes: [
      'Under a 3 m ceiling, space ceiling speakers about 3.5 m apart: twice the ceiling height minus seated ear height (about 1.2 m).',
      'Start the grid half a spacing from the walls so tables along the edges are covered.',
      'Put the subwoofer under a banquette or in a corner of the main dining area, not beside a table.',
      'Wire each zone to its own amplifier channel so the bar can play louder than the dining room.',
      'On a 70V/100V line, keep the sum of the speaker taps at least 20% below the rated power of the amplifier channel.',
    ],
    projects: ['el-tiki-tapas-cocktail-bar-esotico', 'italo-gastro-lounge-in-shanghai'],
    faq: [
      {
        q: 'How many speakers do I need for a 100 m² restaurant?',
        a: 'Under a ceiling of about 3 m, plan one 6-inch ceiling speaker for every 15–20 m² of dining room, so five to seven FI-CS6W for 100 m². Our Medium package uses ten speakers for up to 200 m². Lower ceilings or louder music need closer spacing.',
      },
      {
        q: 'Do I need a subwoofer in a restaurant?',
        a: 'Not always, but a compact subwoofer makes background music sound full at low volume, when small ceiling speakers lose bass. The FI-SUB6P reaches 40 Hz from a 20 cm enclosure, and the active FI-SUB10A has its own 200 W amplifier. Keep the level low so it adds warmth without carrying into conversation.',
      },
      {
        q: 'Can I play different music in the dining room and the bar?',
        a: 'Yes. Each zone runs on its own amplifier channel: the FI-AMP300X2V and FI-AMP500X2V have two channels with separate volume controls. For three or more zones or several sources, the FI-DSP1616 matrix routes each source to any zone.',
      },
      {
        q: 'What is a 70V/100V system and do I need one?',
        a: 'A 70V/100V (constant-voltage) system connects many speakers in parallel on one amplifier channel and runs long cables with little loss. You set the power of each speaker with its tap, for example 15 W on an FI-CS6W. It is the usual choice above about six speakers or when the system will grow.',
      },
      {
        q: 'Can I play music from my phone?',
        a: 'Yes. The FI-AMP4D has Bluetooth and a USB player built in, so a small cafe needs no separate source. In larger systems, a phone or streamer connects to a line input on the FI-MIX6 or the FI-DSP1616.',
      },
    ],
    keywords: [
      'restaurant speakers',
      'restaurant sound system',
      'cafe sound system',
      'ceiling speakers for restaurant',
      'restaurant background music system',
    ],
  },

  // 2 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'bar-lounge',
    name: 'Bar & lounge',
    title: 'Bar & Lounge Sound Systems: Speakers, Subs, Amps',
    description:
      'Bar and lounge sound systems from Frog-is: coaxial speakers, subwoofers, DSP amplifiers, mixers and wireless mics, sized for cocktail bars up to large lounges.',
    h1: 'Sound systems for bars and lounges',
    intro: [
      'A bar or lounge needs full-range speakers that stay clean at foreground levels, one or two subwoofers for real bass, a DSP amplifier to drive and tune them, and a small mixer for DJs and announcements. Frog-is builds these systems around compact coaxial cabinets such as the [FI-CB8](/product/fi-cb8/), an 8-inch two-way speaker rated at 300 W (AES) with 80° x 80° coverage, and the [FI-CB10](/product/fi-cb10/) for larger rooms.',
      'A bar changes character through the night: quiet background music at opening, louder music and a DJ later. The system needs headroom for those peaks, zones so the lounge can stay calmer than the dance floor, and amplifier settings that keep every speaker within its rating at closing time. Add [subwoofers](/collection/subwoofers/) sized to the room and a wireless microphone for events. The packages below are a starting point; Frog-is engineers adjust them to your floor plan and music style.',
    ],
    needs: [
      'Headroom for foreground music and DJ sets without distortion',
      'Tight, controlled bass that does not flood the seating areas',
      'Separate levels for the bar, lounge and dance floor',
      'Inputs for a DJ, a music player and a wireless microphone',
      'Compact cabinets that mount on walls or ceilings out of the way',
    ],
    products: [
      {
        role: 'Full-range speakers',
        slugs: ['fi-cb8', 'fi-cb10', 'fi-sms6-b-w'],
        why: 'The FI-CB8 (300 W AES, 116 dB continuous) and FI-CB10 (350 W, 127 dB peak) are coaxial, so the tone stays consistent off-axis in a crowded room.',
      },
      {
        role: 'Subwoofers',
        slugs: ['fi-sub12a', 'fi-sub18a', 'fi-sub10a'],
        why: 'The FI-SUB12A reaches 35 Hz with a built-in 350 W amplifier; the FI-SUB18A adds 1,200 W and 127 dB maximum SPL for dance floors.',
      },
      {
        role: 'Amplifiers',
        slugs: ['fi-amp4', 'fi-amp600dsp', 'fi-amp850dsp'],
        why: 'Four-channel 1U amplifiers from 4 x 240 W to 4 x 1,200 W at 4 Ω, enough to drive two speakers per channel with separate volume controls per zone.',
      },
      {
        role: 'Mixer and microphones',
        slugs: ['fi-mix6', 'fi-mix8', 'fi-mix16', 'fi-wp2v'],
        why: 'Mixers from 6 to 16 channels with built-in effects, and the FI-WP2V dual-channel UHF handheld set with a 60–80 m working range.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 80 m²',
        summary: 'A cocktail bar or small lounge with one music zone and a DJ or playlist.',
        items: [
          { product: 'fi-cb8', qty: 4, role: 'Full-range speakers, wall-mounted, one per amplifier channel' },
          { product: 'fi-sub10a', qty: 1, role: 'Active subwoofer under the banquette' },
          { product: 'fi-amp4', qty: 1, role: 'Amplifier, 4 x 160 W at 8 Ω' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for music player, DJ and microphone' },
        ],
        layout: { width: 10, depth: 8, speakers: [{ kind: 'wall', count: 4 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Medium',
        area: '80–200 m²',
        summary: 'A bar with a lounge area and a DJ corner, run as two zones.',
        items: [
          { product: 'fi-cb8', qty: 6, role: 'Full-range speakers, bar and lounge, two per amplifier channel' },
          { product: 'fi-sub12a', qty: 2, role: 'Active subwoofers' },
          { product: 'fi-amp600dsp', qty: 1, role: '4-channel DSP amplifier, 600 W per channel at 4 Ω' },
          { product: 'fi-mix8', qty: 1, role: '8-channel mixer with effects and USB' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
        ],
        layout: { width: 14, depth: 12, speakers: [{ kind: 'wall', count: 6 }, { kind: 'sub', count: 2 }] },
      },
      {
        name: 'Large',
        area: '200–400 m²',
        summary: 'A large lounge or club bar with a dance floor, a bar and seating zones.',
        items: [
          { product: 'fi-cb10', qty: 4, role: 'Main speakers around the dance floor, two per amplifier channel' },
          { product: 'fi-cb8', qty: 4, role: 'Fill speakers for the bar and seating, two per amplifier channel' },
          { product: 'fi-sub18a', qty: 2, role: 'Active 18-inch subwoofers, dance floor' },
          { product: 'fi-amp850dsp', qty: 1, role: '4-channel DSP amplifier, 1,200 W per channel at 4 Ω' },
          { product: 'fi-mix16', qty: 1, role: '16-channel mixer for DJs and live acts' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
        ],
        layout: {
          width: 20,
          depth: 16,
          speakers: [
            { kind: 'main', count: 4 },
            { kind: 'wall', count: 4 },
            { kind: 'sub', count: 2 },
          ],
        },
      },
    ],
    layoutNotes: [
      'Mount full-range speakers at about 2.5–3 m, above head height, tilted down toward the seating and dance floor.',
      'Place subwoofers on the floor against a wall or in a corner for more output, away from the busiest tables.',
      'Give the bar and lounge their own amplifier channels so they can run quieter than the dance floor.',
      'Keep the DJ booth and microphones behind or beside the main speakers to avoid feedback.',
      'Set amplifier gains and DSP to the speaker ratings during commissioning.',
    ],
    projects: ['el-tiki-tapas-cocktail-bar-esotico', 'italo-gastro-lounge-in-shanghai'],
    faq: [
      {
        q: 'How loud should a bar sound system be?',
        a: 'Many bars run background music at 70–80 dB and peak at 95–100 dB during DJ sets, so size the system for the peak. An FI-CB8 reaches 116 dB continuous at 1 m, which lets four to six of them cover a room of up to 200 m² with headroom.',
      },
      {
        q: 'Do I need a subwoofer in a bar?',
        a: 'Yes, if people dance or the music is bass-heavy. Compact full-range speakers stop around 90 Hz (the FI-CB8 is rated from 91 Hz at -10 dB), so a subwoofer such as the FI-SUB12A, which reaches 35 Hz, carries the bass. One or two subwoofers suit rooms up to 200 m².',
      },
      {
        q: 'Can the lounge be quieter than the bar?',
        a: 'Yes. Put each area on its own amplifier channel: the four-channel FI-AMP600DSP has a front-panel volume control per channel, so the bar, the lounge and the dance floor run at different levels from one 1U amplifier.',
      },
      {
        q: 'Active or passive speakers for a bar?',
        a: 'Passive speakers with a rack amplifier keep electronics out of sight and are easier to service, which suits permanent installations. Active subwoofers such as the FI-SUB12A simplify wiring because they need only power and a line signal.',
      },
      {
        q: 'Can a DJ plug straight into the system?',
        a: 'Yes. The DJ mixer connects to a line input on the house mixer (FI-MIX6, FI-Mix8 or FI-Mix16), so the venue keeps control of the master level. A wireless microphone such as the FI-WP2V goes into the same mixer for announcements.',
      },
    ],
    keywords: ['bar sound system', 'lounge speakers', 'bar speakers and subwoofer', 'cocktail bar audio system', 'club lounge sound system'],
  },

  // 3 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'retail-store',
    name: 'Retail store',
    title: 'Retail Store Sound Systems: Background Music & Paging',
    description:
      'Retail sound systems from Frog-is: ceiling and pendant speakers, in-ceiling subwoofers and 70V/100V amplifiers for even background music and clear paging.',
    h1: 'Sound systems for retail stores',
    intro: [
      'A retail store needs a grid of ceiling speakers on a 70V/100V line, pendant speakers where the ceiling is open, and an amplifier with enough channels to separate the sales floor from fitting rooms and the back of house. Frog-is supplies the whole chain, from the [FI-CS6W](/product/fi-cs6w/) ceiling speaker to the [FI-HPS6 pendant speaker](/product/fi-hps6w-b/) for exposed ceilings, and the 70V/100V amplifiers that drive them.',
      'Music in a store should be heard evenly in every aisle and sound the same at the entrance as at the till, while announcements cut through clearly. An [in-ceiling subwoofer](/product/fi-sub8cs/) adds body for fashion and lifestyle brands without a visible cabinet. The packages below cover a boutique, a mid-size store and a flagship; Frog-is engineers confirm speaker positions against your ceiling plan and shelving.',
    ],
    needs: [
      'Even background music across aisles, shelving and fitting rooms',
      'Intelligible paging and announcements over the music',
      'Separate zones for the sales floor, fitting rooms and back of house',
      'Speakers that suit suspended, plasterboard or open ceilings',
      '70V/100V wiring that is easy to extend when the layout changes',
    ],
    products: [
      {
        role: 'Ceiling speakers',
        slugs: ['fi-cs6w', 'fi-cs5w', 'fi-cs4w'],
        why: 'Two-way models with 70V/100V transformers and taps from 2.5 W (FI-CS4W) to 30 W (FI-CS6W), so one line can feed busy and quiet areas.',
      },
      {
        role: 'Pendant speakers',
        slugs: ['fi-hps6w-b', 'fi-hps5w-b'],
        why: 'For open or high ceilings: 167° dispersion, IP65 and taps of 60/30/15/7.5 W (FI-HPS6) or 20/10/5/2.5 W (FI-HPS5), in white or black.',
      },
      {
        role: 'In-ceiling subwoofer',
        slugs: ['fi-sub8cs'],
        why: 'An 8-inch, 150 W subwoofer reaching 40 Hz, with a front-mounted terminal for easy commissioning.',
      },
      {
        role: 'Amplifiers',
        slugs: ['fi-amp4d', 'fi-amp300x2v', 'fi-amp500x2v', 'fi-amp2'],
        why: 'The FI-AMP4D suits a boutique; the FI-AMP300X2V and FI-AMP500X2V feed 70V/100V lines; the FI-Amp2 (2 x 160 W at 8 Ω) drives low-impedance subwoofers.',
      },
      {
        role: 'Paging and zoning',
        slugs: ['fi-dsp1616', 'fi-mc100'],
        why: 'The FI-DSP1616 matrix routes music and paging to each zone; the FI-MC100 gooseneck microphone has a supercardioid pattern and a mute switch.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 80 m²',
        summary: 'A boutique or small shop with one music zone and music from a phone or USB stick.',
        items: [
          { product: 'fi-cs5w', qty: 4, role: 'Ceiling speakers, 8 Ω mode, one per amplifier channel' },
          { product: 'fi-amp4d', qty: 1, role: 'Amplifier with Bluetooth and USB player' },
        ],
        layout: { width: 10, depth: 8, speakers: [{ kind: 'ceiling', count: 4 }] },
      },
      {
        name: 'Medium',
        area: '80–200 m²',
        summary: 'A mid-size store with the sales floor and the fitting rooms on separate zones.',
        items: [
          { product: 'fi-cs6w', qty: 10, role: 'Ceiling speakers, sales floor, 15 W tap' },
          { product: 'fi-cs4w', qty: 3, role: 'Ceiling speakers, fitting rooms and till, 5 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, one channel per zone' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for music source and announcement microphone' },
        ],
        layout: { width: 15, depth: 12, speakers: [{ kind: 'ceiling', count: 13 }] },
      },
      {
        name: 'Large',
        area: '200–400 m²',
        summary: 'A flagship or department-store floor with a high open-ceiling area, a sales floor and paging.',
        items: [
          { product: 'fi-cs6w', qty: 16, role: 'Ceiling speakers, sales floor, 15 W tap' },
          { product: 'fi-hps6w-b', qty: 6, role: 'Pendant speakers, open-ceiling area, 30 W tap' },
          { product: 'fi-sub8cs', qty: 2, role: 'In-ceiling subwoofers' },
          { product: 'fi-amp500x2v', qty: 1, role: 'Amplifier, 100V line, ceiling and pendant zones' },
          { product: 'fi-amp2', qty: 1, role: 'Amplifier for the two subwoofers, 8 Ω' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for music, paging and zones' },
          { product: 'fi-mc100', qty: 1, role: 'Paging microphone at the service desk' },
        ],
        layout: { width: 20, depth: 18, speakers: [{ kind: 'ceiling', count: 22 }, { kind: 'sub', count: 2 }] },
      },
    ],
    layoutNotes: [
      'Under a 3 m ceiling, space ceiling speakers about 3.5–4 m apart for background music, and about 3 m where every announcement must be clear.',
      'Hang pendant speakers 3–4 m above the floor where the ceiling is open or higher than about 5 m.',
      'Put a speaker near the entrance and one over the till: these are the places customers notice the sound.',
      'Keep speakers at least 2 m from the paging microphone to avoid feedback.',
      'Give fitting rooms their own channel or a lower tap so the music stays gentle in a small space.',
    ],
    projects: [],
    faq: [
      {
        q: 'How many ceiling speakers does a store need?',
        a: 'For background music under a 3 m ceiling, plan one 6-inch ceiling speaker per 15–20 m². A 150 m² sales floor takes eight to ten FI-CS6W; add one or two smaller speakers for the fitting rooms and the till.',
      },
      {
        q: 'Should store music come from ceiling or wall speakers?',
        a: 'Ceiling speakers give the most even coverage because every customer is roughly the same distance from one. Pendant or wall speakers suit open, exposed or very high ceilings where cutting holes is not practical.',
      },
      {
        q: 'Can I make announcements over the music?',
        a: 'Yes. A paging microphone such as the FI-MC100 connects to the FI-DSP1616 matrix, which routes the announcement to the zones you choose. In a small store, a mixer with a microphone input such as the FI-MIX6 does the same job for one zone.',
      },
      {
        q: 'Do I need a subwoofer in a shop?',
        a: 'Most stores do not. Fashion, lifestyle and sports brands that play music with more bass add an in-ceiling subwoofer such as the FI-SUB8CS, which reaches 40 Hz and sits behind a grille flush with the ceiling.',
      },
      {
        q: 'Can I add speakers later?',
        a: 'On a 70V/100V line you can add speakers until the sum of their taps reaches about 80% of the amplifier channel. The FI-AMP300X2V gives 300 W per channel, enough for 16 FI-CS6W at 15 W on one channel.',
      },
    ],
    keywords: ['retail store speakers', 'retail sound system', 'shop background music system', 'store ceiling speakers', 'in-store audio system'],
  },

  // 4 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'hotel-resort',
    name: 'Hotel & resort',
    title: 'Hotel & Resort Sound Systems: Lobby to Pool Deck',
    description:
      'Hotel and resort sound systems from Frog-is: ceiling speakers for lobbies, weatherproof speakers for pools and gardens, and multi-zone 70V/100V amplifiers.',
    h1: 'Sound systems for hotels and resorts',
    intro: [
      'A hotel or resort needs a multi-zone 70V/100V system: ceiling speakers in the lobby, lounge and restaurant, weatherproof speakers around the pool and gardens, and amplifiers and a matrix that give each area its own music and level. Frog-is covers indoor areas with ceiling speakers such as the [FI-CS6W](/product/fi-cs6w/), and outdoor areas with the [FI-GS6DX landscape speaker](/product/fi-gs6dx/), which radiates 360° from a planting bed and takes 70V or 100V taps.',
      'Each space has its own mood: quiet and even in the lobby, livelier at the pool bar, and switched off in some areas at night. Central zoning, a paging microphone at the front desk and weatherproof hardware keep operation simple for staff. For guest rooms and spa cabins, the [FI-CS6BT](/product/fi-cs6bt/) is a ceiling speaker with Bluetooth and its own amplifier that needs only power. The packages below are drafts that Frog-is engineers adapt to your property.',
    ],
    needs: [
      'Separate zones for the lobby, lounge, restaurant, pool and gardens',
      'Even, low-level background music suited to each space',
      'IP-rated speakers for pools, terraces and landscaping',
      '70V/100V distribution across long cable runs between buildings',
      'Paging from the front desk to selected zones',
      'Simple controls for staff, with no visible equipment in guest areas',
    ],
    products: [
      {
        role: 'Ceiling speakers',
        slugs: ['fi-cs6w', 'fi-cs8w', 'fi-mdx8'],
        why: 'The FI-CS6W covers most public areas on 70V/100V; the FI-CS8W (94 dB sensitivity, 60 W tap) suits high lobby ceilings; the FI-MDX8 adds passive radiators for premium lounges.',
      },
      {
        role: 'Outdoor and landscape speakers',
        slugs: ['fi-gs6dx', 'fi-ct6ip', 'fi-hps6w-b'],
        why: 'The FI-GS6DX radiates 360° with 60/30/15 W taps at 100 V; the FI-CT6IP is IP65 with a UV-resistant enclosure for walls and eaves; the FI-HPS6 pendant is IP65 for covered terraces.',
      },
      {
        role: 'Outdoor subwoofer',
        slugs: ['fi-sub12ip'],
        why: 'A 12-inch IP55 subwoofer reaching 36 Hz, with a 200 W 70V tap so pool-deck bass runs on a constant-voltage line.',
      },
      {
        role: 'Guest rooms and spa',
        slugs: ['fi-cs6bt'],
        why: 'A ceiling speaker with a built-in 50 W RMS amplifier and Bluetooth 5.0 with a 30 m range; it needs only power.',
      },
      {
        role: 'Amplifiers and zoning',
        slugs: ['fi-amp500x2v', 'fi-amp300x2v', 'fi-dsp1616', 'fi-mc100'],
        why: 'Two-channel 70V/100V amplifiers (300 or 500 W per channel), the FI-DSP1616 matrix for zone routing, and the FI-MC100 gooseneck microphone for front-desk paging.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 120 m²',
        summary: 'A boutique hotel lobby with a lounge corner, run as two zones.',
        items: [
          { product: 'fi-cs6w', qty: 8, role: 'Ceiling speakers, lobby and lounge, 15 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, lobby and lounge channels' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for music source and microphone' },
        ],
        layout: { width: 12, depth: 10, speakers: [{ kind: 'ceiling', count: 8 }] },
      },
      {
        name: 'Medium',
        area: '120–300 m²',
        summary: 'A lobby with an adjoining pool terrace or garden, run as two zones.',
        items: [
          { product: 'fi-cs6w', qty: 10, role: 'Ceiling speakers, lobby, 15 W tap' },
          { product: 'fi-gs6dx', qty: 4, role: 'Landscape speakers, pool terrace, 30 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, lobby and terrace channels' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for music source and microphone' },
        ],
        layout: { width: 20, depth: 15, speakers: [{ kind: 'ceiling', count: 10 }, { kind: 'outdoor', count: 4 }] },
      },
      {
        name: 'Large',
        area: '300–600 m²',
        summary: 'The public areas of a resort, with lobby, restaurant and pool deck zones and paging from the front desk.',
        items: [
          { product: 'fi-cs6w', qty: 22, role: 'Ceiling speakers, lobby (12) and restaurant (10), 15 W tap' },
          { product: 'fi-gs6dx', qty: 6, role: 'Landscape speakers, pool deck, 30 W tap' },
          { product: 'fi-sub12ip', qty: 1, role: 'Outdoor subwoofer, pool deck, 200 W tap on its own channel' },
          { product: 'fi-amp500x2v', qty: 2, role: 'Amplifiers: lobby, restaurant, pool and subwoofer channels' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for sources, zones and paging' },
          { product: 'fi-mc100', qty: 1, role: 'Paging microphone at the front desk' },
        ],
        layout: {
          width: 30,
          depth: 20,
          speakers: [
            { kind: 'ceiling', count: 22 },
            { kind: 'outdoor', count: 6 },
            { kind: 'sub', count: 1 },
          ],
        },
      },
    ],
    layoutNotes: [
      'In lobbies with ceilings above 4 m, use the higher-output FI-CS8W and widen the spacing in line with the ceiling height.',
      'Around the pool, place landscape speakers 6–8 m apart in planting beds, aimed at the loungers.',
      'Aim outdoor speakers away from guest-room windows, and turn the pool zone down in the evening.',
      'Install amplifiers and the matrix in a ventilated back-of-house rack with a cable route to every zone.',
    ],
    projects: [],
    faq: [
      {
        q: 'How do hotels play different music in different areas?',
        a: 'Each area is a zone on its own amplifier channel, and an audio matrix such as the FI-DSP1616 sends the chosen source to each zone. Our Large package runs the lobby, restaurant, pool and subwoofer on four channels from two FI-AMP500X2V amplifiers.',
      },
      {
        q: 'Which speakers can be used around a swimming pool?',
        a: 'Use speakers built for outdoor use: the FI-CT6IP is IP65 with a UV-resistant enclosure, and the FI-GS6DX landscape speaker sits in planting beds and radiates 360°. Both connect to 70V/100V lines, so they run from the same amplifier rack as the indoor zones.',
      },
      {
        q: 'How many speakers does a hotel lobby need?',
        a: 'Under a 3–4 m ceiling, plan one 6-inch ceiling speaker per 15–20 m², so eight to ten for a 150 m² lobby. Higher ceilings call for higher-output speakers such as the FI-CS8W, with 94 dB sensitivity and a 60 W tap.',
      },
      {
        q: 'Can guests play their own music in their rooms?',
        a: 'Yes, with the FI-CS6BT. It is a ceiling speaker with a built-in amplifier and Bluetooth 5.0, so it needs only power and no amplifier rack.',
      },
      {
        q: 'Can the front desk make announcements?',
        a: 'Yes. An FI-MC100 gooseneck microphone at the front desk feeds the FI-DSP1616 matrix, which sends the announcement only to the zones you select, for example the pool and lobby but not the restaurant.',
      },
    ],
    keywords: ['hotel sound system', 'hotel background music system', 'resort audio system', 'hotel pool speakers', 'hotel lobby speakers'],
  },

  // 5 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'gym',
    name: 'Gym & fitness',
    title: 'Gym Sound Systems: Speakers, Subwoofers & Mics',
    description:
      'Gym and fitness sound systems from Frog-is: high-output ceiling and active speakers, subwoofers and wireless headset mics for workout floors and class studios.',
    h1: 'Sound systems for gyms and fitness studios',
    intro: [
      'A gym needs high-sensitivity speakers that keep music clear at high levels on the workout floor, active speakers and a subwoofer in class studios, and a wireless headset microphone so instructors are heard over the music. Frog-is uses the [FI-CS8W ceiling speaker](/product/fi-cs8w/), with 94 dB sensitivity and a 60 W tap, for open workout areas, and self-powered [FP12](/product/fp12/) speakers with mic and line inputs for studios.',
      'Fitness spaces are hard on audio: high ceilings, hard floors, loud music for long hours and vibration from equipment. The system should keep the workout floor, studios and changing rooms on separate zones, cover every machine evenly, and let instructors talk without shouting. The [FI-WP2HL](/product/fi-wp2hl/) headset or lapel set runs more than eight hours on two AA batteries. The packages below cover a boutique studio, a club and a large fitness centre.',
    ],
    needs: [
      'High output with low distortion for long hours of music',
      'A clear instructor voice over the music, with headset microphones',
      'Even coverage across the workout floor and between machines',
      'Separate zones for the workout floor, studios, reception and changing rooms',
      'Solid bass in class studios without spilling into other areas',
    ],
    products: [
      {
        role: 'Ceiling speakers',
        slugs: ['fi-cs8w', 'fi-cs6w', 'fi-cs5w'],
        why: 'The FI-CS8W combines 94 dB sensitivity with a 60 W tap for loud, even coverage; smaller models handle reception and changing rooms.',
      },
      {
        role: 'Studio speakers',
        slugs: ['fp12', 'fp8', 'fi-sms8-b-w'],
        why: 'The FP12 is self-powered (350 W + 50 W) with 125 dB peak output and mic and line inputs; the FI-SMS8 is an IP65 surface speaker for humid areas.',
      },
      {
        role: 'Subwoofers',
        slugs: ['fi-sub12a', 'fi-sub18a'],
        why: 'The FI-SUB12A reaches 35 Hz with its own 350 W amplifier; the FI-SUB18A delivers 1,200 W and 127 dB for spin and dance studios.',
      },
      {
        role: 'Instructor microphones',
        slugs: ['fi-wp2hl'],
        why: 'A dual-channel UHF bodypack set with headset or lapel microphones, a 60–80 m working range and more than 8 hours on two AA batteries.',
      },
      {
        role: 'Amplifiers and mixing',
        slugs: ['fi-amp300x2v', 'fi-amp500x2v', 'fi-mix6', 'fi-dsp1616'],
        why: '70V/100V amplifiers with 300 or 500 W per channel for the ceiling zones, an FI-MIX6 for each studio and the FI-DSP1616 matrix to route music between zones.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 80 m²',
        summary: 'A boutique studio for group classes, yoga or personal training.',
        items: [
          { product: 'fp8', qty: 4, role: 'Self-powered speakers, wall-mounted in the corners' },
          { product: 'fi-sub12a', qty: 1, role: 'Active subwoofer' },
          { product: 'fi-mix6', qty: 1, role: 'Studio mixer for music and microphones' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset microphones, two channels' },
        ],
        layout: { width: 10, depth: 8, speakers: [{ kind: 'wall', count: 4 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Medium',
        area: '80–200 m²',
        summary: 'A club with a workout floor, one class studio, reception and changing rooms.',
        items: [
          { product: 'fi-cs8w', qty: 8, role: 'Ceiling speakers, workout floor, 30 W tap' },
          { product: 'fi-cs5w', qty: 4, role: 'Ceiling speakers, reception and changing rooms, 8 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, workout floor and reception channels' },
          { product: 'fp12', qty: 2, role: 'Self-powered speakers, class studio' },
          { product: 'fi-sub12a', qty: 1, role: 'Active subwoofer, class studio' },
          { product: 'fi-mix6', qty: 1, role: 'Studio mixer' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset microphones, class studio' },
        ],
        layout: {
          width: 16,
          depth: 12,
          speakers: [
            { kind: 'ceiling', count: 12 },
            { kind: 'wall', count: 2 },
            { kind: 'sub', count: 1 },
          ],
        },
      },
      {
        name: 'Large',
        area: '200–400 m²',
        summary: 'A fitness centre with a large workout floor, two class studios, reception and changing rooms.',
        items: [
          { product: 'fi-cs8w', qty: 12, role: 'Ceiling speakers, workout floor, 30 W tap' },
          { product: 'fi-cs5w', qty: 6, role: 'Ceiling speakers, reception and changing rooms, 8 W tap' },
          { product: 'fi-amp500x2v', qty: 1, role: 'Amplifier, 100V line, workout floor and reception channels' },
          { product: 'fp12', qty: 4, role: 'Self-powered speakers, two per class studio' },
          { product: 'fi-sub12a', qty: 2, role: 'Active subwoofers, one per studio' },
          { product: 'fi-mix6', qty: 2, role: 'Studio mixers' },
          { product: 'fi-wp2hl', qty: 2, role: 'Wireless headset microphones, one set per studio' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for sources and zones' },
        ],
        layout: {
          width: 22,
          depth: 18,
          speakers: [
            { kind: 'ceiling', count: 18 },
            { kind: 'wall', count: 4 },
            { kind: 'sub', count: 2 },
          ],
        },
      },
    ],
    layoutNotes: [
      'On the workout floor, space ceiling speakers about 4 m apart and keep them clear of racks and cable machines.',
      'In studios, mount speakers in the front corners at 2.5–3 m, angled toward the centre of the room.',
      'Place the studio subwoofer on the floor at the front wall, on isolation pads if there are rooms below.',
      'Keep instructors in front of the studio speakers to avoid feedback from headset microphones.',
      'Run changing rooms on a lower tap and a separate channel from the workout floor.',
    ],
    projects: [],
    faq: [
      {
        q: 'How many speakers does a gym need?',
        a: 'On a workout floor with a 3–4 m ceiling, plan one 8-inch ceiling speaker per 15–20 m², so about eight FI-CS8W for 150 m². Class studios use two to four wall-mounted speakers plus a subwoofer.',
      },
      {
        q: 'Do gym instructors need a headset microphone?',
        a: 'Yes, for classes with music above conversation level. The FI-WP2HL is a two-channel UHF set with headset or lapel microphones, so two instructors can work at the same time, and it runs more than 8 hours on two AA batteries.',
      },
      {
        q: 'Should a gym use ceiling speakers or box speakers?',
        a: 'Both. Ceiling speakers give even coverage on the workout floor and stay clear of equipment; box speakers such as the FP12 plus a subwoofer give studios the level and punch that classes need.',
      },
      {
        q: 'Can the studios play different music from the main floor?',
        a: 'Yes. Each studio has its own mixer and speakers, and the workout floor and changing rooms run on separate amplifier channels. An FI-DSP1616 matrix can route a shared source to several zones when needed.',
      },
    ],
    keywords: ['gym sound system', 'gym speakers', 'fitness studio sound system', 'gym ceiling speakers', 'fitness instructor headset microphone'],
  },

  // 6 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'conference-office',
    name: 'Conference room & office',
    title: 'Conference Room Audio: Speakers, Mics & DSP',
    description:
      'Conference room and office audio from Frog-is: ceiling speakers, gooseneck and wireless mics, a DSP matrix with echo cancelling, and Dante options for any room.',
    h1: 'Audio systems for conference rooms and offices',
    intro: [
      'A conference room needs ceiling speakers spaced for clear speech at every seat, microphones close to the people talking, and a DSP matrix that mixes them with laptop and video-call audio. Frog-is covers meeting rooms with ceiling speakers such as the [FI-CS5W](/product/fi-cs5w/), table microphones such as the [FI-MC100 gooseneck](/product/fi-mc100/), and the [FI-DSP1616](/product/fi-dsp1616/) matrix, which adds echo cancellation for video calls, feedback cancellation and automatic mixing.',
      'Speech intelligibility matters more than volume. Each seat should be close to a speaker, microphones should sit near the talkers, and loudspeakers should stay out of the pickup pattern of the microphones. Larger rooms add column speakers at the front so the voice of the presenter comes from the right direction. For networked buildings, the Dante ceiling speakers FI-CS6D and FI-CS8D take audio and PoE power over one network cable. The packages below cover a meeting room, a boardroom and a conference hall.',
    ],
    needs: [
      'Clear speech at every seat, at a moderate level',
      'Microphones close to each talker, with low background noise',
      'Mixing of room microphones, laptops and video-call audio',
      'Speakers and microphones placed to avoid feedback and echo',
      'Simple, consistent operation for every user',
      'Optional Dante networking for buildings with many rooms',
    ],
    products: [
      {
        role: 'Ceiling speakers',
        slugs: ['fi-cs5w', 'fi-cs4w', 'fi-cs6w'],
        why: 'Two-way ceiling speakers with 70V/100V taps and an 8 Ω mode; the FI-CS5W covers 50 Hz to 20 kHz with 90 dB sensitivity.',
      },
      {
        role: 'Network (Dante) speakers',
        slugs: ['fi-cs6d', 'fi-cs8d', 'fs4d'],
        why: 'Ceiling and column speakers with a built-in Dante module and PoE power input, so each speaker needs only one network cable.',
      },
      {
        role: 'Column speakers',
        slugs: ['fs12-array', 'fs4x3'],
        why: 'Slim passive columns with 10° (FS12-Array) or 15° (FS4X3) vertical coverage that keeps speech off the ceiling in larger rooms.',
      },
      {
        role: 'Microphones',
        slugs: ['fi-mc100', 'fi-wp2v', 'fi-wp2hl'],
        why: 'The FI-MC100 gooseneck has a supercardioid pattern and a mute switch; the wireless FI-WP2V handhelds and FI-WP2HL headsets free presenters from the lectern.',
      },
      {
        role: 'Processing and amplification',
        slugs: ['fi-dsp1616', 'fi-amp4d', 'fi-amp300x2v', 'fi-amp2600'],
        why: 'The FI-DSP1616 has 16 mic/line inputs with +48 V phantom power, AEC, AFC, ANC, AGC and auto-mixing, with under 3 ms latency; the amplifiers are sized to each room.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 40 m²',
        summary: 'A meeting room for 6–10 people with laptop audio and a pair of wireless microphones.',
        items: [
          { product: 'fi-cs4w', qty: 4, role: 'Ceiling speakers, 8 Ω mode, one per amplifier channel' },
          { product: 'fi-amp4d', qty: 1, role: 'Amplifier with two mic/line inputs, DSP and Bluetooth' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
        ],
        layout: { width: 7, depth: 5, speakers: [{ kind: 'ceiling', count: 4 }] },
      },
      {
        name: 'Medium',
        area: '40–120 m²',
        summary: 'A boardroom or training room with table microphones, a presenter and video calls.',
        items: [
          { product: 'fi-cs5w', qty: 8, role: 'Ceiling speakers, 100V line, 8 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line' },
          { product: 'fi-dsp1616', qty: 1, role: 'DSP matrix for microphones, laptop and video-call audio' },
          { product: 'fi-mc100', qty: 4, role: 'Gooseneck microphones on the table' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones for presenters' },
        ],
        layout: { width: 12, depth: 9, speakers: [{ kind: 'ceiling', count: 8 }] },
      },
      {
        name: 'Large',
        area: '120–300 m²',
        summary: 'A conference hall or auditorium-style training room for up to about 200 people.',
        items: [
          { product: 'fs12-array', qty: 2, role: 'Column speakers either side of the screen' },
          { product: 'fi-amp2600', qty: 1, role: 'Amplifier for the columns, 2 x 450 W at 8 Ω' },
          { product: 'fi-cs6w', qty: 12, role: 'Ceiling speakers for the rear seats, 15 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, ceiling speakers' },
          { product: 'fi-p4x8-2', qty: 1, role: 'Speaker processor for EQ and delay of the ceiling zone' },
          { product: 'fi-dsp1616', qty: 1, role: 'DSP matrix for microphones, sources and zones' },
          { product: 'fi-mc100', qty: 6, role: 'Gooseneck microphones, head table and lectern' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones for audience questions' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones for presenters' },
        ],
        layout: { width: 18, depth: 14, speakers: [{ kind: 'column', count: 2 }, { kind: 'ceiling', count: 12 }] },
      },
    ],
    layoutNotes: [
      'Under a 2.7 m ceiling, space ceiling speakers about 3 m apart, with none directly above a microphone.',
      'Keep gooseneck microphones within about 30–50 cm of each talker.',
      'Mount column speakers either side of the screen, aimed at the rear rows rather than the ceiling.',
      'In large rooms, use the ceiling speakers for the rear half and delay them so the sound appears to come from the front.',
    ],
    projects: [],
    faq: [
      {
        q: 'How many ceiling speakers does a meeting room need?',
        a: 'Under a 2.7 m ceiling, one speaker covers about 9–12 m² for clear speech, so a 35 m² meeting room takes four. A room of about 100 m² takes eight to ten, as in our Medium package.',
      },
      {
        q: 'Which microphones are best for a boardroom?',
        a: 'Gooseneck microphones on the table, such as the FI-MC100, pick up each talker from close range, and the supercardioid pattern rejects sound from the sides and rear. Add a wireless headset such as the FI-WP2HL for presenters who move around.',
      },
      {
        q: 'Do I need a DSP for a conference room?',
        a: 'Yes, once you have more than one microphone or video calls. The FI-DSP1616 auto-mixes the microphones, cancels echo for the far end of the call, reduces noise and feedback, and sends the result to the speakers and the call.',
      },
      {
        q: 'What is Dante and do I need it?',
        a: 'Dante carries audio over a standard network. The FI-CS6D, FI-CS8D and FS4D speakers take audio and PoE power on one cable, which saves amplifier racks and long speaker runs in buildings with many rooms. For a single room, analogue speakers with a small amplifier are simpler.',
      },
      {
        q: 'How do I avoid feedback?',
        a: 'Keep speakers out of the pickup pattern of the microphones, keep microphones close to the talkers and do not run the room louder than needed. In larger rooms, column speakers at the front aimed at the audience keep sound off the microphones, and the FI-DSP1616 adds feedback cancellation.',
      },
    ],
    keywords: [
      'conference room audio system',
      'conference room speakers',
      'meeting room microphone system',
      'boardroom audio system',
      'office background music system',
    ],
  },

  // 7 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'outdoor-landscape',
    name: 'Outdoor & landscape',
    title: 'Outdoor Sound Systems: Landscape & Garden Speakers',
    description:
      'Outdoor and landscape sound systems from Frog-is: IP65 speakers, all-weather landscape speakers and an IP55 subwoofer on 70V/100V lines, from terraces to parks.',
    h1: 'Outdoor and landscape sound systems',
    intro: [
      'An outdoor space needs weatherproof speakers spread evenly across the area, a 70V/100V amplifier to drive long cable runs and, for music, a weatherproof subwoofer. Frog-is supplies the [FI-GS6DX landscape speaker](/product/fi-gs6dx/), which sits in planting beds and radiates 360°, the IP65 [FI-CT6IP](/product/fi-ct6ip/) for walls, eaves and poles, and the IP55 [FI-SUB12IP](/product/fi-sub12ip/) subwoofer with a 200 W 70V tap.',
      'Outdoors there are no walls to reflect sound, so coverage comes from more speakers at a moderate level rather than a few loud ones. That keeps music even across terraces, gardens and plazas and stops it carrying to the neighbours. Every speaker must cope with rain, sun and temperature swings: the FI-CT6IP is UV-resistant to MIL-STD-810G and rated from -30°C to +70°C. The packages below cover a terrace, a pool area or courtyard, and a park or plaza.',
    ],
    needs: [
      'IP-rated, UV-resistant speakers for rain, sun and heat',
      'Many speakers at a moderate level for even coverage and less noise for neighbours',
      '70V/100V distribution for long cable runs',
      'Zoning so areas can be turned down or switched off at night',
      'Discreet speakers that blend into planting, walls and eaves',
    ],
    products: [
      {
        role: 'Landscape speakers',
        slugs: ['fi-gs6dx'],
        why: '360° coverage from a 6.5-inch woofer and a 1-inch tweeter, with 60/30/15 W taps at 100 V and 60/30/15/7.4 W at 70 V, installed above or below ground level.',
      },
      {
        role: 'Weatherproof wall speakers',
        slugs: ['fi-ct6ip', 'fi-ct4ip', 'fi-sms6eco'],
        why: 'IP65 enclosures; the FI-CT6IP and FI-CT4IP are UV-resistant to MIL-STD-810G, work from -30°C to +70°C and mount on tilting wall, pole or ceiling brackets.',
      },
      {
        role: 'Pendant speakers for covered areas',
        slugs: ['fi-hps6w-b', 'fi-hps5w-b'],
        why: 'IP65 pendants with 167° dispersion and taps of 60/30/15/7.5 W (FI-HPS6) or 20/10/5/2.5 W (FI-HPS5) for pergolas, canopies and covered walkways.',
      },
      {
        role: 'Outdoor subwoofers',
        slugs: ['fi-sub12ip', 'sub6p'],
        why: 'The FI-SUB12IP reaches 36 Hz in 4 Ω or 70V mode; the FI-SUB6P is a compact IP54 stainless steel unit for smaller terraces.',
      },
      {
        role: 'Amplifiers and zoning',
        slugs: ['fi-amp300x2v', 'fi-amp500x2v', 'fi-dsp1616'],
        why: 'Two-channel amplifiers with direct 70V/100V outputs at 300 or 500 W per channel, and the FI-DSP1616 matrix to route sources to each zone.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 150 m²',
        summary: 'A restaurant terrace, rooftop or private garden with one music zone.',
        items: [
          { product: 'fi-ct6ip', qty: 4, role: 'Weatherproof speakers on walls or eaves, 100V line' },
          { product: 'fi-gs6dx', qty: 2, role: 'Landscape speakers in planting beds, 30 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line' },
        ],
        layout: { width: 15, depth: 10, speakers: [{ kind: 'outdoor', count: 6 }] },
      },
      {
        name: 'Medium',
        area: '150–500 m²',
        summary: 'A hotel pool area, courtyard or large garden with one music zone and a subwoofer.',
        items: [
          { product: 'fi-gs6dx', qty: 8, role: 'Landscape speakers, gardens, 30 W tap' },
          { product: 'fi-ct6ip', qty: 4, role: 'Weatherproof speakers, terrace walls, 100V line' },
          { product: 'fi-sub12ip', qty: 1, role: 'Outdoor subwoofer, 200 W 70V tap on its own channel' },
          { product: 'fi-amp500x2v', qty: 1, role: 'Amplifier: speaker channel and subwoofer channel' },
        ],
        layout: { width: 25, depth: 20, speakers: [{ kind: 'outdoor', count: 12 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Large',
        area: '500–1,200 m²',
        summary: 'A park, plaza or resort garden split into several zones, with music and announcements.',
        items: [
          { product: 'fi-gs6dx', qty: 16, role: 'Landscape speakers, two garden zones, 30 W tap' },
          { product: 'fi-ct6ip', qty: 8, role: 'Weatherproof speakers, plaza and walkways, 100V line' },
          { product: 'fi-sub12ip', qty: 2, role: 'Outdoor subwoofers, 200 W 70V tap, on their own channel' },
          { product: 'fi-amp500x2v', qty: 2, role: 'Amplifiers: two garden zones, plaza and subwoofers' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for sources, zones and announcements' },
        ],
        layout: { width: 40, depth: 30, speakers: [{ kind: 'outdoor', count: 24 }, { kind: 'sub', count: 2 }] },
      },
    ],
    layoutNotes: [
      'Space landscape speakers about 6–8 m apart for background music, closer where people sit for longer.',
      'Mount wall speakers under eaves where possible, at 2.5–3.5 m, tilted down toward the listening area.',
      'Aim every speaker into the space and away from neighbours; several quiet speakers carry less than a few loud ones.',
      'Place subwoofers near a wall or in planting close to the main seating, and keep their level modest.',
      'Use outdoor-rated cable and sealed junction boxes for every connection.',
    ],
    projects: [
      'hk-island-school-has-adopted-frogis-brand-waterproof-speakers-and-audio-systems-for-high-quality-outdoor-sound-amplification',
    ],
    faq: [
      {
        q: 'How many outdoor speakers do I need?',
        a: 'The FI-CT6IP and FI-CT4IP cover up to 46 m² per pair, so a 150 m² terrace needs about six speakers. For larger gardens, landscape speakers such as the FI-GS6DX spaced 6–8 m apart give even coverage at a moderate level.',
      },
      {
        q: 'Are the speakers waterproof?',
        a: 'The FI-CT6IP, FI-CT4IP, FI-SMS6(ECO) and FI-HPS6 pendant are rated IP65, the FI-SUB12IP subwoofer IP55 and the FI-SUB6P IP54. The FI-GS6DX is an all-weather landscape speaker for installation above or below ground level.',
      },
      {
        q: 'Why use a 70V/100V system outdoors?',
        a: 'Outdoor speakers are often far from the amplifier. A 70V/100V line loses little power over long cable runs and lets you connect many speakers to one channel, setting each with its tap. The FI-AMP500X2V delivers 500 W per channel directly on 70V/100V.',
      },
      {
        q: 'Can I have bass outdoors?',
        a: 'Yes, with a weatherproof subwoofer. The FI-SUB12IP reaches 36 Hz and runs either at 4 Ω or on a 70V line with a 200 W tap, so it fits into a distributed system. Keep it close to the seating to limit noise for the neighbours.',
      },
      {
        q: 'How do I avoid disturbing the neighbours?',
        a: 'Use more speakers at a lower level, aim them into the space and away from property lines, and put each area on its own zone so it can be turned down or off at set times.',
      },
    ],
    keywords: ['outdoor speakers', 'landscape speakers', 'garden sound system', 'outdoor commercial sound system', 'waterproof outdoor speakers'],
  },

  // 8 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'events-rental',
    name: 'Events & rental',
    title: 'Event Sound Systems: Portable PA & Line Arrays',
    description:
      'Event and rental sound systems from Frog-is: portable column PA, active speakers and subwoofers, line arrays, mixers and wireless mics for 50 to 1,000 guests.',
    h1: 'Sound systems for events and rental companies',
    intro: [
      'An event system needs portable speakers that set up quickly, enough subwoofer for the music, a mixer with inputs for every microphone and player, and wireless microphones that work reliably in a crowded room. Frog-is builds event systems from the [FS12 portable line array PA](/product/fs12/), a column on a 12-inch subwoofer with 600 W + 240 W of built-in amplification, up to the passive [FA-2X8TP line array](/product/fa-2x8tp/) for larger audiences.',
      'Rental stock has to survive constant transport and set up the same way every time. Self-powered speakers keep the cable list short, columns with a narrow 10° vertical pattern throw speech to the back of a ballroom without exciting the ceiling, and dual-channel UHF sets cover two presenters per receiver. The packages below are sized by audience; for concert-scale shows see our [High Performance array systems](/collection/high-performance-array-speaker-systems/).',
    ],
    needs: [
      'Fast setup and teardown with few cables',
      'Rugged cabinets with handles and stand mounts for daily transport',
      'Enough output and bass for music, with clear speech for speeches and MCs',
      'Reliable wireless microphones for several presenters',
      'A mixer with inputs for microphones, players and live acts',
      'Scalable stock: the same products for small and large events',
    ],
    products: [
      {
        role: 'Portable column PA',
        slugs: ['fs12', 'fs15'],
        why: 'Column-and-subwoofer systems with built-in DSP and amplification (600 W + 240 W), 90° x 10° coverage and two inputs with mic preamps.',
      },
      {
        role: 'Active speakers and subwoofers',
        slugs: ['fp12', 'fp15', 'fs-sub15', 'fi-sub18a'],
        why: 'Self-powered 12- and 15-inch tops with stand mounts, and active subwoofers reaching 38 Hz (FS-SUB15A) or 127 dB maximum SPL (FI-SUB18A).',
      },
      {
        role: 'Line arrays',
        slugs: ['fa-2x8tp', 'fa-2x12tp', 'fa-3x10t'],
        why: 'Passive line array elements with 100° x 10° coverage and 0–10° splay adjustment, for audiences that outgrow column systems.',
      },
      {
        role: 'Amplifiers and processing',
        slugs: ['ttm-series', 'fi-amp4k', 'fi-p4x8-2'],
        why: 'The FI-AMP8K4D is a 4-channel DSP touring amplifier with Dante/AES67; the FI-P4X8 sets EQ, delay (up to 1,000 ms) and limiting on up to eight outputs.',
      },
      {
        role: 'Mixers and microphones',
        slugs: ['fi-mix16', 'fi-mix24', 'fi-wp2v', 'fi-wp2hl'],
        why: 'Mixers with 10 or 18 mic channels, +48 V phantom power and Bluetooth, and dual-channel UHF wireless sets with a 60–80 m working range.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 150 guests',
        summary: 'Speeches, background music and a DJ at a wedding, product launch or corporate dinner.',
        items: [
          { product: 'fs12', qty: 2, role: 'Portable column PA systems, left and right' },
          { product: 'fi-mix6', qty: 1, role: 'Mixer for microphones and music player' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
        ],
        layout: { width: 15, depth: 10, speakers: [{ kind: 'main', count: 2 }] },
      },
      {
        name: 'Medium',
        area: '150–400 guests',
        summary: 'A ballroom gala, a conference with entertainment or a live band.',
        items: [
          { product: 'fs15', qty: 2, role: 'Portable column PA systems, left and right' },
          { product: 'fs-sub15', qty: 2, role: 'Additional active subwoofers for music' },
          { product: 'fp12', qty: 2, role: 'Self-powered stage monitors' },
          { product: 'fi-mix16', qty: 1, role: '16-channel mixer' },
          { product: 'fi-wp2v', qty: 2, role: 'Dual wireless handheld microphones (four channels)' },
          { product: 'fi-wp2hl', qty: 1, role: 'Dual wireless headset or lapel microphones' },
        ],
        layout: { width: 25, depth: 18, speakers: [{ kind: 'main', count: 2 }, { kind: 'sub', count: 2 }] },
      },
      {
        name: 'Large',
        area: '400–1,000 guests',
        summary: 'A concert, festival stage or large ballroom with a flown line array.',
        items: [
          { product: 'fa-2x8tp', qty: 8, role: 'Line array elements, four per side' },
          { product: 'fi-ang3', qty: 2, role: 'Rigging mounts, one per hang' },
          { product: 'fi-sub18a', qty: 4, role: 'Active 18-inch subwoofers, two per side' },
          { product: 'ttm-series', qty: 1, role: 'DSP amplifier for the line arrays, LF and HF per side' },
          { product: 'fi-p4x8-2', qty: 1, role: 'Speaker management processor' },
          { product: 'fp12', qty: 4, role: 'Self-powered stage monitors' },
          { product: 'fi-mix24', qty: 1, role: '24-channel mixer' },
          { product: 'fi-wp2v', qty: 2, role: 'Dual wireless handheld microphones (four channels)' },
          { product: 'fi-wp2hl', qty: 1, role: 'Dual wireless headset or lapel microphones' },
          { product: 'fi-sp', qty: 1, role: 'Antenna splitter for the wireless receivers' },
          { product: 'fi-ak', qty: 2, role: 'Directional antennas' },
        ],
        layout: { width: 40, depth: 25, speakers: [{ kind: 'main', count: 8 }, { kind: 'sub', count: 4 }] },
      },
    ],
    layoutNotes: [
      'Place the main speakers just in front of the stage line, left and right, so the microphones stay behind them.',
      'Fly line arrays so the bottom element aims at the front rows and the top element at the back rows.',
      'Keep subwoofers in pairs at each side or in a centre cluster so the bass stays even across the room.',
      'Put the mixing position in the audience area, about two-thirds of the way back.',
      'Stage monitors are not drawn on the plan; allow one per singer or presenter position.',
    ],
    projects: [
      'frog-is-support-mas-ter-mic-concert-2023-produced-by-steven-ma',
      'event-venue-keep-improving',
      'frog-is-technology-provide-an-artistic-immersive-experience-in-immersion-shui-ting-men-drama-performance',
    ],
    faq: [
      {
        q: 'What PA system do I need for 100 guests?',
        a: 'For speeches and background music for up to about 150 guests, two FS12 portable column systems are enough: each combines a 12-inch subwoofer with an eight-driver column and reaches 118 dB continuous. Add a small mixer and a dual wireless microphone set.',
      },
      {
        q: 'Active or passive speakers for a rental company?',
        a: 'Active speakers and columns such as the FS12, FS15 and FP12 set up faster and need no amplifier rack, which suits small and medium events. Passive line arrays with rack amplifiers, such as the FA-2X8TP, scale better for large shows.',
      },
      {
        q: 'How many wireless microphones can I use at once?',
        a: 'Each FI-WP2V or FI-WP2HL receiver handles two microphones and offers 160 selectable channels. With more than two receivers, an FI-SP antenna splitter and FI-AK directional antennas keep reception reliable across a large room.',
      },
      {
        q: 'When should I move from columns to a line array?',
        a: 'Column systems cover most rooms up to about 400 guests. Above that, or outdoors, a flown line array such as the FA-2X8TP, with 100° x 10° elements, throws sound further and more evenly to the back of the audience.',
      },
      {
        q: 'Do I need extra subwoofers?',
        a: 'For speeches, the subwoofer built into the FS12 or FS15 is enough. For dance music or a live band above about 150 guests, add active subwoofers such as the FS-SUB15A, which reaches 38 Hz and 127 dB continuous.',
      },
    ],
    keywords: ['event sound system', 'portable PA system', 'sound system rental', 'line array for events', 'wedding PA system'],
  },

  // 9 ──────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'auditorium-worship',
    name: 'Auditorium & house of worship',
    title: 'Auditorium & Church Sound Systems: Column Arrays',
    description:
      'Auditorium and house of worship sound systems from Frog-is: column arrays, subwoofers, DSP, lectern and wireless mics for clear speech in reverberant halls.',
    h1: 'Sound systems for auditoriums and houses of worship',
    intro: [
      'An auditorium or house of worship needs column array speakers that focus sound on the seating and away from reflective walls and ceilings, delay speakers for the rear seats, lectern and wireless microphones, and a processor to time-align them. Frog-is builds these systems on slim columns such as the [FS15-Array](/product/fs15-array/), with twelve 3.25-inch drivers and a 10° vertical pattern, and the [FS12-Array](/product/fs12-array/) for smaller rooms and delay positions.',
      'Most halls, churches, temples and mosques are reverberant, and speech suffers when sound hits hard surfaces before it reaches the listener. Narrow vertical coverage, careful aiming and short distances to each listener keep the spoken word clear while leaving range for music and choirs. A [subwoofer](/collection/subwoofers/) adds weight for music and film. Frog-is has delivered systems for monasteries, temples and performance venues; the packages below are drafts for our engineers to adapt to your room.',
    ],
    needs: [
      'Speech intelligibility in reverberant spaces',
      'Narrow vertical coverage that keeps sound off walls and ceilings',
      'Even level from the front row to the back, with delay speakers where needed',
      'Lectern, headset and handheld microphones without feedback',
      'Range for music, choirs and recorded media',
      'Discreet speakers that respect the architecture',
    ],
    products: [
      {
        role: 'Column array speakers',
        slugs: ['fs15-array', 'fs12-array', 'fs8ip', 'fs4ip'],
        why: 'The FS15-Array and FS12-Array have 90° x 10° coverage; the IP65 aluminium FS8IP and FS4IP spread 140° horizontally for wide rooms.',
      },
      {
        role: 'Point-source and stage speakers',
        slugs: ['fi-ct15p', 'fi-cb10', 'fi-ct8'],
        why: 'The FI-CT15P (105 dB sensitivity, 900 W AES) suits theatres and multi-function halls; the FI-CT8 serves as a fill or foldback monitor.',
      },
      {
        role: 'Subwoofers',
        slugs: ['fs-sub15p', 'fs-sub15'],
        why: 'The FS-SUB15P reaches 38 Hz and 124 dB continuous from one amplifier channel; the FS-SUB15A is the self-powered version.',
      },
      {
        role: 'Processing and amplification',
        slugs: ['fi-p4x8-2', 'fi-dsp1616', 'fi-amp600dsp', 'fi-amp2600'],
        why: 'The FI-P4X8 sets delay (up to 1,000 ms), EQ and limiting for each speaker group; the FI-DSP1616 adds feedback cancellation and auto-mixing for many microphones.',
      },
      {
        role: 'Microphones',
        slugs: ['fi-mc100', 'fi-wp2hl', 'fi-wp2v', 'fi-vox2'],
        why: 'A supercardioid gooseneck for the lectern, UHF headset and handheld sets, and the FI-VOX2 dynamic microphone for choirs and vocals.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 150 m²',
        summary: 'A chapel, small temple hall or lecture room for about 100 seats.',
        items: [
          { product: 'fs12-array', qty: 2, role: 'Column speakers, left and right of the altar or stage' },
          { product: 'fi-amp2600', qty: 1, role: 'Amplifier, 2 x 450 W at 8 Ω' },
          { product: 'fi-mix6', qty: 1, role: '6-channel mixer with +48 V phantom power' },
          { product: 'fi-mc100', qty: 2, role: 'Gooseneck microphones, lectern and altar' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones' },
        ],
        layout: { width: 15, depth: 10, speakers: [{ kind: 'column', count: 2 }] },
      },
      {
        name: 'Medium',
        area: '150–400 m²',
        summary: 'A church, temple or school auditorium for about 150–300 seats, with delay speakers for the rear.',
        items: [
          { product: 'fs15-array', qty: 2, role: 'Main column speakers, left and right' },
          { product: 'fs12-array', qty: 2, role: 'Delay column speakers for the rear seats' },
          { product: 'fs-sub15p', qty: 1, role: 'Subwoofer for music' },
          { product: 'fi-amp600dsp', qty: 1, role: '4-channel amplifier: mains, delays and subwoofer' },
          { product: 'fi-p4x8-2', qty: 1, role: 'Speaker processor for delay and EQ' },
          { product: 'fi-mix16', qty: 1, role: '16-channel mixer' },
          { product: 'fi-mc100', qty: 2, role: 'Gooseneck microphones, lectern and altar' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones' },
          { product: 'fi-wp2v', qty: 1, role: 'Wireless handheld microphones' },
        ],
        layout: { width: 24, depth: 16, speakers: [{ kind: 'column', count: 4 }, { kind: 'sub', count: 1 }] },
      },
      {
        name: 'Large',
        area: '400–1,000 m²',
        summary: 'A large church, temple hall or auditorium for about 300–800 seats.',
        items: [
          { product: 'fs15-array', qty: 4, role: 'Main column speakers, two per side' },
          { product: 'fs12-array', qty: 4, role: 'Delay column speakers on the side walls' },
          { product: 'fs-sub15p', qty: 2, role: 'Subwoofers' },
          { product: 'fi-amp600dsp', qty: 2, role: '4-channel amplifiers: mains, delays and subwoofers' },
          { product: 'fi-p4x8-2', qty: 1, role: 'Speaker processor for delay, EQ and limiting' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix with feedback cancellation and auto-mixing' },
          { product: 'fi-mix24', qty: 1, role: '24-channel mixer for services and events' },
          { product: 'fi-mc100', qty: 4, role: 'Gooseneck microphones' },
          { product: 'fi-wp2hl', qty: 2, role: 'Wireless headset or lapel microphones (four channels)' },
          { product: 'fi-wp2v', qty: 1, role: 'Wireless handheld microphones' },
        ],
        layout: { width: 36, depth: 25, speakers: [{ kind: 'column', count: 8 }, { kind: 'sub', count: 2 }] },
      },
    ],
    layoutNotes: [
      'Mount the main columns either side of the altar or stage, high enough to clear the front rows and aimed so the pattern ends at the last row.',
      'Add delay columns where listeners are more than about 15–20 m from the main speakers, delayed so the sound appears to come from the front.',
      'Keep lectern and altar microphones behind the line of the main speakers.',
      'Place subwoofers at the front, under the stage or in a front corner, rather than along the side walls.',
      'Match the column colour and mounting to the walls; the columns are only 9 cm wide.',
    ],
    projects: [
      'zhejiang-buddhist-academy-mahavira-hall',
      'frog-is-has-been-awarded-for-audio-system-updated-for-hong-kong-dharma-drum-mountain-monastery',
      'frog-is-technology-provide-an-artistic-immersive-experience-in-immersion-shui-ting-men-drama-performance',
    ],
    faq: [
      {
        q: 'Why are column speakers used in churches and temples?',
        a: 'A column array concentrates sound in a narrow vertical pattern, 10° for the FS15-Array and FS12-Array, so more of it reaches the seats and less of it excites the ceiling and walls. In reverberant rooms that is what makes speech clear.',
      },
      {
        q: 'How many speakers does a 300-seat hall need?',
        a: 'Typically a pair of main columns at the front and a pair of delay columns for the rear half, plus one subwoofer for music. That is our Medium package: two FS15-Array, two FS12-Array and one FS-SUB15P.',
      },
      {
        q: 'How do I stop feedback from the lectern microphone?',
        a: 'Keep the microphone behind the main speakers, use a directional model such as the supercardioid FI-MC100, and keep it close to the mouth of the person speaking. In larger systems, the FI-DSP1616 adds automatic feedback cancellation.',
      },
      {
        q: 'Does a house of worship need a subwoofer?',
        a: 'For speech only, no. For music, choirs, worship bands or film, one or two subwoofers such as the FS-SUB15P, which reaches 38 Hz, give a full sound without pushing the columns.',
      },
      {
        q: 'Can the same system serve both services and concerts?',
        a: 'Yes. Size the columns and amplifiers for music peaks, store separate speech and music settings in the FI-P4X8, which holds 30 user programs, and add a mixer with enough channels for a choir or band, such as the FI-Mix16 or FI-Mix24.',
      },
    ],
    keywords: [
      'church sound system',
      'auditorium sound system',
      'house of worship audio system',
      'column array speakers for church',
      'temple sound system',
    ],
  },

  // 10 ─────────────────────────────────────────────────────────────────────────────────────────────
  {
    slug: 'school',
    name: 'School',
    title: 'School Sound Systems: Classroom, Hall & Outdoor PA',
    description:
      'School sound systems from Frog-is: classroom ceiling speakers, hall column arrays, outdoor IP65 speakers, paging and wireless mics for teachers and assemblies.',
    h1: 'Sound systems for schools',
    intro: [
      'A school needs three kinds of sound system: ceiling speakers and a teacher microphone in classrooms, column speakers and wireless microphones in the hall, and weatherproof 70V/100V speakers for playgrounds and sports areas, all tied to one paging system. Frog-is supplies each part, from the [FI-CS5W](/product/fi-cs5w/) ceiling speaker to the [FS12-Array](/product/fs12-array/) column and the IP65 [FI-CT6IP](/product/fi-ct6ip/) for outdoor areas.',
      'Clear speech is the priority: students need to hear the teacher at the back of a classroom and the principal across an assembly hall or playground. The system should also handle music for performances and sports days, and send announcements to every zone or just one. The packages below cover a classroom or music room, an assembly hall, and a campus with a hall, corridors and a playground; Frog-is outdoor speakers are already in use at HK Island School.',
    ],
    needs: [
      'Clear speech in classrooms, halls and outdoor areas',
      'Wireless microphones for teachers and presenters',
      'Announcements to all zones or to selected zones',
      'Weatherproof speakers for playgrounds and sports areas',
      'Robust installation and simple controls for staff',
      '70V/100V wiring across large campuses',
    ],
    products: [
      {
        role: 'Classroom ceiling speakers',
        slugs: ['fi-cs5w', 'fi-cs4w', 'fi-cs6w'],
        why: 'Two-way ceiling speakers with 70V/100V taps for campus-wide paging and an 8 Ω mode for a single classroom amplifier.',
      },
      {
        role: 'Hall column speakers',
        slugs: ['fs12-array', 'fs15-array', 'fs4d'],
        why: 'A narrow 10° vertical pattern keeps speech clear in reverberant halls; the FS4D adds Dante and PoE power for networked campuses.',
      },
      {
        role: 'Outdoor speakers',
        slugs: ['fi-ct6ip', 'fi-sms6eco', 'fs8ip'],
        why: 'IP65 speakers for playgrounds and sports areas; the FS8IP aluminium column reaches 120 dB continuous for long throws.',
      },
      {
        role: 'Microphones',
        slugs: ['fi-wp2hl', 'fi-wp2v', 'fi-mc100'],
        why: 'Headset or lapel sets for teachers, handhelds for assemblies and a gooseneck microphone for the paging desk.',
      },
      {
        role: 'Amplifiers and paging',
        slugs: ['fi-amp4d', 'fi-amp300x2v', 'fi-amp2600', 'fi-dsp1616'],
        why: 'From the compact FI-AMP4D for one classroom to 70V/100V amplifiers and the FI-DSP1616 matrix for announcements to every zone.',
      },
    ],
    packages: [
      {
        name: 'Small',
        area: 'up to 80 m²',
        summary: 'A classroom, music room or small lecture room with a teacher microphone.',
        items: [
          { product: 'fi-cs5w', qty: 4, role: 'Ceiling speakers, 8 Ω mode, one per amplifier channel' },
          { product: 'fi-amp4d', qty: 1, role: 'Amplifier with mic/line inputs, Bluetooth and USB player' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones for the teacher' },
        ],
        layout: { width: 9, depth: 8, speakers: [{ kind: 'ceiling', count: 4 }] },
      },
      {
        name: 'Medium',
        area: '80–400 m²',
        summary: 'An assembly hall, gym or multi-purpose room for about 300 students.',
        items: [
          { product: 'fs12-array', qty: 2, role: 'Column speakers either side of the stage' },
          { product: 'fi-amp2600', qty: 1, role: 'Amplifier, 2 x 450 W at 8 Ω' },
          { product: 'fi-mix16', qty: 1, role: 'Hall mixer with +48 V phantom power and Bluetooth' },
          { product: 'fi-mc100', qty: 1, role: 'Gooseneck microphone on the lectern' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones' },
        ],
        layout: { width: 24, depth: 15, speakers: [{ kind: 'column', count: 2 }] },
      },
      {
        name: 'Large',
        area: '400–1,200 m²',
        summary: 'A campus zone with an assembly hall, corridors and an outdoor playground on one paging system.',
        items: [
          { product: 'fs15-array', qty: 2, role: 'Hall column speakers' },
          { product: 'fi-amp2600', qty: 1, role: 'Amplifier for the hall columns' },
          { product: 'fi-ct6ip', qty: 8, role: 'Outdoor speakers, playground, 100V line' },
          { product: 'fi-cs5w', qty: 8, role: 'Ceiling speakers, corridors, 8 W tap' },
          { product: 'fi-amp300x2v', qty: 1, role: 'Amplifier, 100V line, playground and corridor channels' },
          { product: 'fi-dsp1616', qty: 1, role: 'Audio matrix for announcements and music to each zone' },
          { product: 'fi-mc100', qty: 1, role: 'Paging microphone in the school office' },
          { product: 'fi-mix16', qty: 1, role: 'Hall mixer' },
          { product: 'fi-wp2v', qty: 1, role: 'Dual wireless handheld microphones' },
          { product: 'fi-wp2hl', qty: 1, role: 'Wireless headset or lapel microphones' },
        ],
        layout: {
          width: 40,
          depth: 30,
          speakers: [
            { kind: 'column', count: 2 },
            { kind: 'outdoor', count: 8 },
            { kind: 'ceiling', count: 8 },
          ],
        },
      },
    ],
    layoutNotes: [
      'In classrooms, place four ceiling speakers in a square over the seating, not directly over the teacher.',
      'In the hall, mount columns either side of the stage, aimed at the back row.',
      'Outdoors, mount speakers on building walls at 3–4 m, aimed into the playground and away from neighbouring housing.',
      'Put classrooms, corridors, the hall and outdoor areas on separate zones so announcements can target one area.',
    ],
    projects: [
      'hk-island-school-has-adopted-frogis-brand-waterproof-speakers-and-audio-systems-for-high-quality-outdoor-sound-amplification',
    ],
    faq: [
      {
        q: 'What sound system does a classroom need?',
        a: 'Four ceiling speakers, a small amplifier and a wireless headset microphone for the teacher cover a classroom of up to 80 m². Our Small package uses four FI-CS5W, the FI-AMP4D with Bluetooth and USB player, and an FI-WP2HL dual-channel set.',
      },
      {
        q: 'How do schools make announcements to every area?',
        a: 'Each area, such as classrooms, corridors, the hall and the playground, is a zone on a 70V/100V amplifier channel. A paging microphone such as the FI-MC100 feeds the FI-DSP1616 matrix, which sends the announcement to all zones or only the ones selected.',
      },
      {
        q: 'Which speakers work outdoors in a playground?',
        a: 'Use IP65 speakers such as the FI-CT6IP, which is UV-resistant and rated from -30°C to +70°C, or the FS8IP aluminium column for long throws across sports areas.',
      },
      {
        q: 'Do teachers need microphones?',
        a: 'In larger classrooms, music rooms and halls, yes: a headset microphone lets teachers speak at a normal level all day. The FI-WP2HL runs more than 8 hours on two AA batteries, enough for a school day.',
      },
    ],
    keywords: ['school sound system', 'classroom speakers', 'school PA system', 'school hall sound system', 'outdoor PA system for schools'],
  },
];
