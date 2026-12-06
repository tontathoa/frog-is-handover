import Link from 'next/link';
import { COLLECTION_COPY } from '@/content/collections';
import { SOLUTIONS } from '@/content/solutions';
import { getCollections } from '@/lib/content';
import { pageMeta } from '@/lib/meta';

// The list of pages waiting for the client's approval. Not linked from the site, not in the sitemap, noindex.
export const metadata = pageMeta({ title: 'Pages for review', path: '/preview/', noindex: true });

export default async function PreviewIndex() {
  const collections = await getCollections();
  return (
    <>
      <div className="page-head">
        <h1 className="display">Pages for review</h1>
        <p className="page-head__lead">
          Drafts for approval. They are not linked from the site and search engines are asked not to index them; once approved they go into the menu
          and the sitemap.
        </p>
      </div>
      <section className="section section--narrow review">
        <div>
          <h2 className="sol__h">Collection pages with questions (FAQ)</h2>
          <ul className="review__list">
            {collections
              .filter((c) => COLLECTION_COPY[c.slug])
              .map((c) => (
                <li key={c.slug}>
                  <Link href={`/preview/collection/${c.slug}/`}>{COLLECTION_COPY[c.slug].h1}</Link>
                  <span>{COLLECTION_COPY[c.slug].faq.length} questions</span>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2 className="sol__h">Outdoor speakers</h2>
          <ul className="review__list">
            <li>
              <Link href="/outdoor-speakers/">Outdoor speakers</Link>
              <span>all weatherproof models by use</span>
            </li>
          </ul>
          <h2 className="sol__h">Solutions by venue</h2>
          <ul className="review__list">
            <li>
              <Link href="/solutions/">All solutions</Link>
              <span>index</span>
            </li>
            {SOLUTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}/`}>{s.name}</Link>
                <span>3 packages · layout · FAQ</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
