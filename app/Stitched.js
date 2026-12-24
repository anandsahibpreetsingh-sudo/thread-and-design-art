// Words drawn in chain-stitch yarn. The pictures are in public/images/stitch.
// `alt` carries the wording, so search engines and screen readers still get it.
const SIZES = {"brand": [1240, 675], "brand-line": [1501, 154], "logo": [802, 78], "rugs": [485, 190], "chain-stitch-rugs": [1552, 190], "namda-rugs": [1083, 190], "cushion-covers": [1730, 190], "wall-hangings": [1302, 190], "pashmina": [1154, 190], "suzani-jackets": [1320, 190], "shop-all": [737, 190], "our-story": [914, 190], "how-its-made": [1566, 190], "rug-guides": [999, 190], "pick-a-colour": [1492, 190], "find-your-piece": [1398, 190], "featured": [1435, 190], "stitch-by-stitch": [1389, 190], "made-by-hand": [1260, 190], "follow": [1868, 190], "hero-cushions": [1384, 560], "hero-walls": [1370, 560], "hero-jackets": [1103, 560], "hero-rugs": [689, 560]};

export default function Stitched({ name, alt = "", className = "", eager = false }) {
  const [w, h] = SIZES[name];
  return (
    <img
      className={`stitched ${className}`}
      src={`/images/stitch/${name}.webp`}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
    />
  );
}

// Coloured band at the top of a page, with its title in yarn.
export function PageBand({ tone, stitch, alt, eyebrow, title, children }) {
  return (
    <section className={`band page-band ${tone}`}>
      <p className="eyebrow">{eyebrow}</p>
      <Stitched name={stitch} alt={alt || ""} eager />
      <h1>{title}</h1>
      {children && <p className="lede">{children}</p>}
    </section>
  );
}
