import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionView, { collectionMeta } from '@/components/CollectionView';
import { getCollection, getCollections } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

// Preview for the client (task 9): the collection page with its questions and solution links. Not in the sitemap, noindex.
export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getCollection((await params).slug);
  return collection ? collectionMeta(collection, true) : {};
}

export default async function CollectionPreviewPage({ params }: Props) {
  const collection = await getCollection((await params).slug);
  if (!collection) notFound();
  return <CollectionView slug={collection.slug} preview />;
}
