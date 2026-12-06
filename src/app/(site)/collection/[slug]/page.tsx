import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionView, { collectionMeta } from '@/components/CollectionView';
import { getCollection, getCollections } from '@/lib/content';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getCollections()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getCollection((await params).slug);
  return collection ? collectionMeta(collection) : {};
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getCollection((await params).slug);
  if (!collection) notFound();
  return <CollectionView slug={collection.slug} />;
}
