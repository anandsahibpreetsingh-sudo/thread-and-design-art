import { notFound, permanentRedirect } from "next/navigation";
import CollectionView, { PAGES, collectionParams, collectionMetadata, pageCount, pagePath } from "../../../collection";

export const dynamicParams = false;

export function generateStaticParams() {
  return collectionParams();
}

export function generateMetadata({ params }) {
  return collectionMetadata(params.slug, Number(params.n));
}

export default function CollectionPage({ params }) {
  const n = Number(params.n);
  if (!PAGES[params.slug] || !Number.isInteger(n) || n > pageCount(params.slug)) notFound();
  if (n === 1) permanentRedirect(pagePath(params.slug, 1));
  return <CollectionView slug={params.slug} n={n} />;
}
