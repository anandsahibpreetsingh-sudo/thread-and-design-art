import { notFound } from "next/navigation";
import CollectionView, { PAGES, collectionMetadata } from "../collection";

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return collectionMetadata(params.slug, 1);
}

export default function Collection({ params }) {
  if (!PAGES[params.slug]) notFound();
  return <CollectionView slug={params.slug} n={1} />;
}
