// Brand seal: T&D monogram in a stitched ring. `full` adds the ring lettering.
export default function Seal({ size = 40, full = false, ink = "#1c1a17", brass = "#9a7b4f", bg = "#faf8f4", label = false, className }) {
  const id = full ? `seal-ring-${size}` : undefined;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      {...(label ? { role: "img", "aria-label": "Thread and Design Art seal" } : { "aria-hidden": "true" })}
    >
      <circle cx="100" cy="100" r="96" fill={bg} stroke={brass} strokeWidth={full ? 2 : 5} />
      <circle cx="100" cy="100" r={full ? 66 : 78} fill="none" stroke={brass} strokeWidth={full ? 1 : 3} strokeDasharray={full ? "3 3" : "8 6"} />
      {full && (
        <>
          <defs>
            <path id={id} d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0" />
          </defs>
          <text fontFamily="var(--font-jost), Jost, sans-serif" fontSize="12.5" letterSpacing="4.2" fill={ink}>
            <textPath href={`#${id}`}>THREAD &amp; DESIGN ART · HANDMADE IN KASHMIR ·</textPath>
          </text>
        </>
      )}
      <text
        x="100"
        y={full ? 118 : 122}
        textAnchor="middle"
        fontFamily="var(--font-serif), 'Cormorant Garamond', Georgia, serif"
        fontSize={full ? 58 : 68}
        fontWeight="500"
        fill={ink}
      >
        T<tspan fill={brass} fontStyle="italic">&amp;</tspan>D
      </text>
    </svg>
  );
}
