import Link from 'next/link';
import type { Metadata } from 'next';
import CompareTable from './CompareTable';
import FaqList from './FaqList';
import JsonLd from './JsonLd';
import PreviewBanner from './PreviewBanner';
import ProductListing from './ProductListing';
import { site } from '@/config/site';
import { COLLECTION_COPY } from '@/content/collections';
import { SOLUTIONS } from '@/content/solutions';
import { copyPlain } from './CopyText';
import { getCollection, getCollections, getProducts } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { productName } from '@/lib/series';
import { compareTable } from '@/lib/specs';
import type { Collection } from '@/lib/types';

/** Title and description of /collection/<slug>/; the preview copy is the same page with noindex. */
export function collectionMeta(collection: Collection, preview = false): Metadata {
  const text = COLLECTION_COPY[collection.slug];
  return pageMeta({
    title: text?.title ?? collection.name,
    description: text?.description ?? `Frog-is ${collection.name}: ${collection.productCount} products.`,
    path: preview ? `/preview/collection/${collection.slug}/` : `/collection/${collection.slug}/`,
    noindex: preview,
  });
}

/**
 * A collection page: products, the opening copy, the model comparison and CollectionPage / ItemList data.
 * The preview adds what is waiting for approval: the questions (FAQPage) and links to the solution pages.
 */
export default async function CollectionView({ slug, preview = false }: { slug: string; preview?: boolean }) {
  const [collections, collection] = await Promise.all([getCollections(), getCollection(slug)]);
  if (!collection) return null;
  const products = await getProducts(collection.slug);
  const text = COLLECTION_COPY[collection.slug];
  const table = compareTable(collection.slug, products);
  const solutions = preview ? (text?.solutions ?? []).map((s) => SOLUTIONS.find((item) => item.slug === s)).filter((s) => s !== undefined) : [];
  const url = `${site.origin}/collection/${collection.slug}/`;

  return (
    <>
      {preview && <PreviewBanner live={`/collection/${collection.slug}/`} />}
      <ProductListing current={collection} collections={collections} products={products} heading={text?.h1} intro={text?.intro}>
        {table && <CompareTable table={table} title={`Compare ${(text?.h1 ?? collection.name).toLowerCase()}`} />}
        {preview && text && <FaqList items={text.faq} />}
        {solutions.length > 0 && (
          <section className="section section--narrow related" aria-labelledby="related-title">
            <h2 className="section__title" id="related-title">
              Where they are used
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
      </ProductListing>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': url,
          url,
          name: text?.h1 ?? collection.name,
          description: text ? copyPlain(text.intro[0] ?? text.description) : undefined,
          isPartOf: { '@type': 'WebSite', name: site.name, url: `${site.origin}/` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: products.length,
            itemListElement: products.map((product, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: productName(product),
              url: `${site.origin}/product/${encodeURIComponent(product.slug)}/`,
            })),
          },
        }}
      />
    </>
  );
}
