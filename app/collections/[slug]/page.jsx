import { notFound } from 'next/navigation';
import { productCollections } from '../../catalogue';
import CollectionListing from '../../CollectionListing';

export const dynamicParams = false;

export function generateStaticParams() {
  return productCollections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const collection = productCollections.find(item => item.slug === slug);
  if (!collection) notFound();
  return { title: `${collection.name} | Siraj Makeup` };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const collection = productCollections.find(item => item.slug === slug);
  if (!collection) notFound();
  return <CollectionListing title={collection.name} mode={slug==='just-landed' ? 'arrival' : slug} activeCategory={collection.isCategory ? slug : undefined} />;
}
