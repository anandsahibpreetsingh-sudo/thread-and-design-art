// Brand mark: a fringed rug with a stitched border and flower medallion.
export default function RugMark({ width = 56, ink = "#1c1a17", brass = "#9a7b4f", bg = "#faf8f4", className }) {
  return (
    <svg
      className={className}
      width={width}
      height={Math.round((width * 90) / 140)}
      viewBox="0 0 140 90"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g stroke={brass} strokeWidth="1.6">
      <line x1="4" y1="16" x2="15" y2="16"/>
      <line x1="125" y1="16" x2="136" y2="16"/>
      <line x1="4" y1="22" x2="15" y2="22"/>
      <line x1="125" y1="22" x2="136" y2="22"/>
      <line x1="4" y1="28" x2="15" y2="28"/>
      <line x1="125" y1="28" x2="136" y2="28"/>
      <line x1="4" y1="34" x2="15" y2="34"/>
      <line x1="125" y1="34" x2="136" y2="34"/>
      <line x1="4" y1="40" x2="15" y2="40"/>
      <line x1="125" y1="40" x2="136" y2="40"/>
      <line x1="4" y1="46" x2="15" y2="46"/>
      <line x1="125" y1="46" x2="136" y2="46"/>
      <line x1="4" y1="52" x2="15" y2="52"/>
      <line x1="125" y1="52" x2="136" y2="52"/>
      <line x1="4" y1="58" x2="15" y2="58"/>
      <line x1="125" y1="58" x2="136" y2="58"/>
      <line x1="4" y1="64" x2="15" y2="64"/>
      <line x1="125" y1="64" x2="136" y2="64"/>
      <line x1="4" y1="70" x2="15" y2="70"/>
      <line x1="125" y1="70" x2="136" y2="70"/>
      </g>
      <rect x="15" y="9" width="110" height="72" rx="2" fill={bg} stroke={ink} strokeWidth="2.6"/>
      <rect x="23" y="16" width="94" height="58" stroke={brass} strokeWidth="1.6" strokeDasharray="3.2 2.4"/>
      <g stroke={ink} strokeWidth="1.4">
      <path d="M30 22 l8 0 M30 22 l0 8"/>
      <path d="M110 22 l-8 0 M110 22 l0 8"/>
      <path d="M30 68 l8 0 M30 68 l0 -8"/>
      <path d="M110 68 l-8 0 M110 68 l0 -8"/>
      </g>
      <g stroke={brass} strokeWidth="1.7">
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(0 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(45 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(90 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(135 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(180 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(225 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(270 70 45)"/>
      <ellipse cx="70" cy="33" rx="5" ry="10.5" transform="rotate(315 70 45)"/>
      </g>
      <circle cx="70" cy="45" r="3.2" fill={ink}/>
    </svg>
  );
}
