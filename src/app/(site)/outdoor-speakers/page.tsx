import Link from 'next/link';
import CompareTable from '@/components/CompareTable';
import { copy } from '@/components/CopyText';
import Crumbs from '@/components/Crumbs';
import FaqList from '@/components/FaqList';
import JumpTrack from '@/components/JumpTrack';
import PageHero from '@/components/PageHero';
import PreviewBanner from '@/components/PreviewBanner';
import ProductCard from '@/components/ProductCard';
import { OUTDOOR } from '@/content/outdoor';
import { SOLUTIONS } from '@/content/solutions';
import { getCollections, getProducts } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { compareTable } from '@/lib/specs';

// Task 10, preview for the client: not linked from the site, not in the sitemap, noindex until approved.
export const metadata = pageMeta({
  title: OUTDOOR.title,
  description: OUTDOOR.description,
  path: '/outdoor-speakers/',
  image: OUTDOOR.hero.image,
  noindex: true,
});

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function OutdoorSpeakersPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const short = new Map(collections.map((c) => [c.slug, c.short]));
  const groups = OUTDOOR.groups.map((group) => ({ ...group, id: anchor(group.title), items: group.products.map((s) => bySlug.get(s)).filter((p) => p !== undefined) }));
  const all = groups.flatMap((group) => group.items);
  const table = compareTable('point-source-speakers', all);
  const solutions = OUTDOOR.solutions.map((s) => SOLUTIONS.find((item) => item.slug === s)).filter((s) => s !== undefined);
  const { hero } = OUTDOOR;

  return (
    <>
      <PreviewBanner />
      <Crumbs trail={[{ label: 'Products', href: '/products/' }, { label: OUTDOOR.h1 }]} />

      <PageHero
        eyebrow={hero.eyebrow}
        title={OUTDOOR.h1}
        lead={hero.lead}
        image={hero.image}
        actions={[
          { label: `See all ${all.length} models`, href: '#models', primary: true },
          { label: 'Plan an outdoor system', href: '/solutions/outdoor-landscape/' },
        ]}
      />

      <section className="section section--narrow choose" aria-labelledby="choose-title">
        <div className="choose__head">
          <h2 className="section__title" id="choose-title">
            Choosing an outdoor speaker
          </h2>
          <p className="copy">{copy(OUTDOOR.intro)}</p>
        </div>
        <div className="choose__cards">
          {OUTDOOR.choose.map((card) => (
            <article key={card.tag} className="choose__card">
              <span className="choose__tag">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <p className="choose__ex">
                <span>Models</span> {card.examples}
              </p>
            </article>
          ))}
        </div>
        <p className="choose__guide copy">{copy(OUTDOOR.guide)}</p>
      </section>

      <nav className="jump" id="models" aria-label="Outdoor speakers by use">
        <JumpTrack>
          {groups.map((group) =>
            group.items.length ? (
              <a key={group.id} href={`#${group.id}`}>
                {group.title} <span>{group.items.length}</span>
              </a>
            ) : null,
          )}
          {table && <a href="#compare-title">Compare</a>}
        </JumpTrack>
      </nav>

      {groups.map((group) =>
        group.items.length === 0 ? null : (
          <section key={group.id} id={group.id} className="section section--narrow sol">
            <div className="sol__grouphead">
              <h2 className="sol__h sol__h--lg">{group.title}</h2>
              <p className="copy">{group.text}</p>
            </div>
            <div className="pgrid pgrid--4">
              {group.items.map((product) => (
                <div key={product.slug} className="pgrid__cell">
                  <ProductCard product={product} label={short.get(product.collection ?? '')} compact />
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
