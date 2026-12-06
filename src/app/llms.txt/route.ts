import { site } from '@/config/site';
import { COLLECTION_COPY } from '@/content/collections';
import { copyPlain } from '@/components/CopyText';
import { getCollections, getContactInfo, getPosts, getProducts } from '@/lib/content';
import { excerpt } from '@/lib/format';
import { PRODUCT_LINES, lineHref } from '@/lib/lines';
import { productName } from '@/lib/series';

/**
 * /llms.txt (llmstxt.org): a plain map of the site for AI assistants: what Frog-is is, the lines, every collection
 * with its opening answer, every product and the key pages. Only published pages; the previews are left out.
 */
export async function GET() {
  const [collections, products, posts, contact] = await Promise.all([getCollections(), getProducts(), getPosts(), getContactInfo()]);
  const url = (path: string) => `${site.origin}${path}`;
  const out: string[] = [];

  out.push(`# ${site.name}`, '', `> ${site.description}`, '');
  out.push(
    `${site.name} ("${site.tagline}") designs loudspeakers, subwoofers, amplifiers, mixers and microphones for permanent installation, live sound and portable use. ` +
      'R&D is in Florence, Italy; the sales and project office is in Hong Kong. Products are sold through integrators and partners; enquiries go through the contact page.',
    '',
  );

  out.push('## Product lines', '');
  for (const line of PRODUCT_LINES) out.push(`- [${line.label}](${url(lineHref(line.value))}): ${line.text}`);
  out.push('');

  out.push('## Collections', '');
  for (const collection of collections) {
    const text = COLLECTION_COPY[collection.slug];
    const summary = text ? copyPlain(text.intro[0] ?? text.description) : `${collection.productCount} products.`;
    out.push(`- [${text?.h1 ?? collection.name}](${url(`/collection/${collection.slug}/`)}): ${summary}`);
  }
  out.push('');

  out.push('## Products', '');
  const byCollection = new Map(collections.map((c) => [c.slug, c.name]));
  for (const collection of collections) {
    const items = products.filter((p) => p.collection === collection.slug);
    if (items.length === 0) continue;
    out.push(`### ${byCollection.get(collection.slug)}`, '');
    for (const product of items) {
      const about = product.subtitle || excerpt(product.description, 120);
      out.push(`- [${productName(product)}](${url(`/product/${encodeURIComponent(product.slug)}/`)})${about ? `: ${about}` : ''}`);
    }
    out.push('');
  }

  out.push('## Projects and news', '');
  for (const post of posts.slice(0, 30)) out.push(`- [${post.title}](${url(`/${encodeURIComponent(post.slug)}/`)})`);
  out.push('');

  out.push('## Company', '');
  out.push(`- [About us](${url('/about-us/')})`);
  out.push(`- [Applications and case studies](${url('/applications/')})`);
  out.push(`- [Catalog and brochures](${url('/brochure/')})`);
  out.push(`- [Contact](${url('/contact/')})${contact.emails[0] ? `: ${contact.emails[0].email}` : ''}`);
  out.push('');

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
