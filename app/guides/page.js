import Link from "next/link";
import { PageBand } from "../Stitched";
import { GUIDES } from "../../data/guides";

export const metadata = {
  title: "Rug Guides: Buying, Sizes & Care",
  description: "Simple guides to choosing, sizing and caring for handmade Kashmiri rugs, from a family that has exported chain stitch since 1998.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <>
      <PageBand tone="green" stitch="rug-guides" eyebrow="Guides" title="Rug buying and care guides">
        {metadata.description}
      </PageBand>
      <section className="wrap section">
        <div className="tiles two">
          {Object.entries(GUIDES).map(([slug, g]) => (
            <Link key={slug} href={`/guides/${slug}`} className="tile text">
              <span>{g.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
