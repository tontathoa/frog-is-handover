import Link from 'next/link';
import CompareTable from '@/components/CompareTable';
import CopyText, { copy } from '@/components/CopyText';
import Crumbs from '@/components/Crumbs';
import FaqList from '@/components/FaqList';
import PreviewBanner from '@/components/PreviewBanner';
import ProductCard from '@/components/ProductCard';
import { OUTDOOR } from '@/content/outdoor';
import { SOLUTIONS } from '@/content/solutions';
import { getCollections, getProducts } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { compareTable } from '@/lib/specs';

// Task 10, preview for the client: not linked from the site, not in the sitemap, noindex until approved.
export const metadata = pageMeta({ title: OUTDOOR.title, description: OUTDOOR.description, path: '/outdoor-speakers/', noindex: true });

export default async function OutdoorSpeakersPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const short = new Map(collections.map((c) => [c.slug, c.short]));
  const groups = OUTDOOR.groups.map((group) => ({ ...group, items: group.products.map((slug) => bySlug.get(slug)).filter((p) => p !== undefined) }));
  const all = groups.flatMap((group) => group.items);
  const table = compareTable('point-source-speakers', all);
  const solutions = OUTDOOR.solutions.map((slug) => SOLUTIONS.find((s) => s.slug === slug)).filter((s) => s !== undefined);
  const [lead, ...more] = OUTDOOR.intro;

  return (
    <>
      <PreviewBanner />
      <Crumbs trail={[{ label: 'Products', href: '/products/' }, { label: OUTDOOR.h1 }]} />
      <div className="page-head">
        <h1 className="display">{OUTDOOR.h1}</h1>
        <p className="page-head__lead page-head__lead--copy">{copy(lead)}</p>
      </div>
      {more.length > 0 && (
        <section className="section section--narrow">
          <CopyText className="prose prose--article copy" paragraphs={more} />
        </section>
      )}

      {groups.map((group) =>
        group.items.length === 0 ? null : (
          <section key={group.title} className="section section--narrow">
            <div className="section__head">
              <div>
                <h2 className="section__title">{group.title}</h2>
                <p className="copy">{group.text}</p>
              </div>
            </div>
            <div className="pgrid">
              {group.items.map((product) => (
                <div key={product.slug} className="pgrid__cell">
                  <ProductCard product={product} label={short.get(product.collection ?? '')} />
                </div>
              ))}
            </div>
          </section>
        ),
      )}

      {table && <CompareTable table={table} title="Compare outdoor models" />}
      <FaqList items={OUTDOOR.faq} />

      {solutions.length > 0 && (
        <section className="section section--narrow related" aria-labelledby="related-title">
          <h2 className="section__title" id="related-title">
            Outdoor projects by venue
          </h2>
          <ul className="related__list">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link href={`/solutions/${solution.slug}/`}>{solution.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
