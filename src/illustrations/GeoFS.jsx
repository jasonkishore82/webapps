import Scene from "./Scene.jsx";

// An airliner climbing over the curve of the Earth.
export default function GeoFS({ slice }) {
  return (
    <Scene
      name="geofs"
      title="An airliner flying above the curved Earth"
      bg={[[0, "#1f7aff"], [0.65, "#8fd8ff"], [1, "#dff6ff"]]}
      slice={slice}
      defs={
        <linearGradient id="geofs-trail" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".9" />
        </linearGradient>
      }
    >
      <circle cx="204" cy="26" r="20" fill="#fff4b0" opacity=".45" />
      <circle cx="204" cy="26" r="12" fill="#ffe066" />
      <g fill="#fff" opacity=".9">
        <ellipse cx="38" cy="30" rx="20" ry="7" />
        <ellipse cx="52" cy="25" rx="14" ry="7" />
        <ellipse cx="180" cy="62" rx="18" ry="6" />
        <ellipse cx="192" cy="58" rx="11" ry="6" />
      </g>
      {/* planet */}
      <circle cx="120" cy="330" r="236" fill="#1b9aaa" />
      <path d="M-60,110 Q20,92 70,100 Q110,86 150,98 Q210,86 300,106 L300,140 L-60,140Z" fill="#59c27a" />
      <path d="M20,120 Q60,108 90,120 Q60,130 20,124Z M150,112 Q190,102 224,114 Q190,124 150,120Z" fill="#2f9e63" />
      <path d="M96,100 Q108,112 100,130" stroke="#6fd3ff" strokeWidth="3" fill="none" />
      {/* plane */}
      <g transform="translate(120 52) rotate(-9)">
        <rect x="-150" y="-2.5" width="106" height="5" fill="url(#geofs-trail)" />
        <path d="M-2,-5 L14,-5 L4,-17 L-8,-17Z" fill="#c3cfe0" />
        <path d="M-40,-3 L-50,-23 L-36,-23 L-22,-5Z" fill="#e63946" />
        <path d="M-42,0 Q-42,-7 -32,-7 L32,-7 Q46,-6 52,0 Q46,6 32,7 L-32,7 Q-42,7 -42,0Z" fill="#fff" />
        <path d="M-42,2 H52 L48,4.5 Q40,7 32,7 L-32,7 Q-40,7 -42,2Z" fill="#dfe7f2" />
        <path d="M38,-6 Q46,-6 49,-1 L38,-1Z" fill="#1f7aff" />
        <g fill="#1f7aff">{[-26, -19, -12, -5, 2, 9, 16, 23].map((x) => <circle key={x} cx={x} cy="-2" r="1.5" />)}</g>
        <path d="M-6,4 L16,4 L-16,28 L-30,28Z" fill="#e7eef8" />
        <ellipse cx="-4" cy="16" rx="7" ry="4" fill="#6b7a99" />
        <path d="M-30,28 L-16,28 L-18,30 L-32,30Z" fill="#e63946" />
      </g>
    </Scene>
  );
}
