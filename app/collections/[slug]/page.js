import { notFound } from "next/navigation";
import CollectionView, { PAGES, collectionMetadata } from "../collection";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  return collectionMetadata(params.slug, 1);
}

export default async function Collection(props) {
  const params = await props.params;
  if (!PAGES[params.slug]) notFound();
  return <CollectionView slug={params.slug} n={1} />;
}
