export { SOLUTIONS } from './solutions';

/** Videos (slugs from the Applications page) shown with a solution's projects. */
export const SOLUTION_VIDEOS: Record<string, string[]> = {
  'restaurant-cafe': ['pizza-4ps'],
  'bar-lounge': ['mmp-shisha-lounge', 'frog-is-4'],
  'hotel-resort': ['frog-is-4'],
  'outdoor-landscape': ['frog-is-4'],
  'events-rental': ['frog-is-5'],
};

/**
 * Hero photo of each solution page, from Unsplash (free licence, hot-linked through next/image).
 * Project photos of real Frog-is installations stay in the Projects section further down.
 */
export const SOLUTION_HERO: Record<string, { image?: string; caption?: string; post?: string; video?: string; products?: string[] }> = {
  'restaurant-cafe': { image: 'https://images.unsplash.com/photo-1729394405518-eaf2a0203aa7?w=2400&q=80' },
  'bar-lounge': { image: 'https://images.unsplash.com/photo-1765021097046-425f29e30412?w=2400&q=80' },
  'retail-store': { image: 'https://images.unsplash.com/photo-1764795850238-7a024db5e3ee?w=2400&q=80' },
  'hotel-resort': { image: 'https://images.unsplash.com/photo-1785910723802-99967d4fa265?w=2400&q=80' },
  'gym': { image: 'https://images.unsplash.com/photo-1689877020200-403d8542d95d?w=2400&q=80' },
  'conference-office': { image: 'https://images.unsplash.com/photo-1777264935754-aa53096c2d68?w=2400&q=80' },
  'outdoor-landscape': { image: 'https://images.unsplash.com/photo-1786295176034-0ff5a5d30977?w=2400&q=80' },
  'events-rental': { image: 'https://images.unsplash.com/photo-1787677357294-291c94813bb4?w=2400&q=80' },
  'auditorium-worship': { image: 'https://images.unsplash.com/photo-1773828755374-0ee802d9f44b?w=2400&q=80' },
  'school': { image: 'https://images.unsplash.com/photo-1776982298331-ca6e61e0da40?w=2400&q=80' },
};

/** Heading of the overview of each solution page, written out: "What a {name} needs" does not read for every venue name. */
export const SOLUTION_OVERVIEW_TITLE: Record<string, string> = {
  'restaurant-cafe': 'What a restaurant or cafe needs',
  'bar-lounge': 'What a bar or lounge needs',
  'retail-store': 'What a retail store needs',
  'hotel-resort': 'What a hotel or resort needs',
  gym: 'What a gym needs',
  'conference-office': 'What a meeting room or office needs',
  'outdoor-landscape': 'What an outdoor space needs',
  'events-rental': 'What an event sound system needs',
  'auditorium-worship': 'What an auditorium or house of worship needs',
  school: 'What a school needs',
};

/** Photo beside the FAQ of each solution page (Unsplash, a different shot from the hero). */
export const SOLUTION_FAQ_IMAGE: Record<string, string> = {
  'restaurant-cafe': 'https://images.unsplash.com/photo-1570560258879-af7f8e1447ac?w=1200&q=80',
  'bar-lounge': 'https://images.unsplash.com/photo-1779591212480-27db281468f5?w=1200&q=80',
  'retail-store': 'https://images.unsplash.com/photo-1771033834141-023d630b3965?w=1200&q=80',
  'hotel-resort': 'https://images.unsplash.com/photo-1621293954908-907159247fc8?w=1200&q=80',
  gym: 'https://images.unsplash.com/photo-1757924284732-4189190321cf?w=1200&q=80',
  'conference-office': 'https://images.unsplash.com/photo-1764810815228-b7f9432eec5c?w=1200&q=80',
  'outdoor-landscape': 'https://images.unsplash.com/photo-1776363497229-616cc7a541fe?w=1200&q=80',
  'events-rental': 'https://images.unsplash.com/photo-1577042816206-2e85c23f2392?w=1200&q=80',
  'auditorium-worship': 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&q=80',
  school: 'https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?w=1200&q=80',
};
