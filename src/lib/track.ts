/**
 * Conversion events for Google Tag Manager (dataLayer) and the Meta Pixel.
 *
 * dataLayer events (GTM forwards them to GA4 as key events):
 *   generate_lead   contact form sent            { form, product }
 *   sign_up         newsletter sign-up           { method: 'newsletter' }
 *   contact_click   email or phone link clicked  { method: 'email' | 'phone', link_url }
 *   file_download   catalog / data sheet opened  { file_name, file_extension, link_text, link_url, download_type }
 *
 * Meta Pixel: Lead (contact form), Contact (email / phone click), NewsletterSignup (custom).
 * Safe to call when GTM or the pixel is not loaded (noindex copies): the push is then a no-op.
 */
type Params = Record<string, string | undefined>;

type TrackWindow = Window & {
  dataLayer?: unknown[];
  fbq?: (...args: unknown[]) => void;
};

export function track(event: string, params: Params = {}, pixel?: { name: string; custom?: boolean; params?: Params }) {
  if (typeof window === 'undefined') return;
  const w = window as TrackWindow;
  const clean = Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== ''));
  (w.dataLayer ??= []).push({ event, ...clean });
  if (pixel && typeof w.fbq === 'function') {
    w.fbq(pixel.custom ? 'trackCustom' : 'track', pixel.name, pixel.params ?? {});
  }
}

const FILE = /\.(pdf|zip|rar|7z|docx?|xlsx?|pptx?|exe|dmg|msi)$/i;

/** The event for a clicked link, or null when the link is not one we count. */
export function linkEvent(anchor: HTMLAnchorElement): { event: string; params: Params; pixel?: { name: string } } | null {
  const href = anchor.getAttribute('href') ?? '';
  if (/^mailto:/i.test(href)) {
    return { event: 'contact_click', params: { method: 'email', link_url: href.slice(7).split('?')[0] }, pixel: { name: 'Contact' } };
  }
  if (/^tel:/i.test(href)) {
    return { event: 'contact_click', params: { method: 'phone', link_url: href.slice(4) }, pixel: { name: 'Contact' } };
  }
  let path: string;
  try {
    path = new URL(anchor.href, window.location.href).pathname;
  } catch {
    return null;
  }
  const match = FILE.exec(path);
  if (!match) return null;
  // Product pages link data sheets and manuals (the Downloads list and the "Data sheet" button); /brochure/ lists the catalog.
  const type = anchor.closest('.dgrid') ? 'catalog' : window.location.pathname.startsWith('/product/') ? 'product_document' : 'other';
  return {
    event: 'file_download',
    params: {
      file_name: decodeURIComponent(path.split('/').pop() ?? ''),
      file_extension: match[1].toLowerCase(),
      link_text: (anchor.querySelector('.dl__name, .dcard__title')?.textContent ?? anchor.textContent ?? '').trim().slice(0, 100),
      link_url: anchor.href,
      download_type: type,
    },
  };
}
