import Scene from "./Scene.jsx";

// A snowboarder riding a marked run down a mountain on a 3D globe.
export default function GeoPeaks({ slice }) {
  return (
    <Scene name="peaks" title="A snowboarder riding a marked run down a snowy mountain" bg={[[0, "#1747c9"], [0.7, "#7fc2ff"], [1, "#d7efff"]]} slice={slice}>
      <circle cx="40" cy="30" r="11" fill="#fff6b8" />
      <g fill="#fff" opacity=".85"><ellipse cx="200" cy="26" rx="20" ry="6" /><ellipse cx="212" cy="21" rx="11" ry="6" /></g>
      {/* back range */}
      <polygon points="-10,100 50,48 96,100" fill="#8fb4e8" />
      <polygon points="50,48 96,100 62,100" fill="#6e96d4" />
      <polygon points="50,48 38,62 50,58 58,66 62,58" fill="#fff" />
      <polygon points="140,100 196,40 252,100" fill="#a3c3ee" />
      <polygon points="196,40 252,100 210,100" fill="#7ba3dc" />
      <polygon points="196,40 182,58 194,54 202,64 210,54" fill="#fff" />
      {/* main peak */}
      <polygon points="40,134 118,24 200,134" fill="#e9f4ff" />
      <polygon points="118,24 200,134 128,134" fill="#b9d6f5" />
      <polygon points="118,24 96,56 110,50 120,62 130,48 142,56" fill="#fff" />
      <polygon points="118,24 142,56 130,48 128,134 124,70" fill="#a8c9ef" opacity=".6" />
      {/* run */}
      <path d="M116,44 C100,60 134,70 108,86 C90,98 126,104 106,122" fill="none" stroke="#ff3b6b" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="1 6" />
      {[[116, 44], [112, 66], [112, 84], [110, 104], [106, 122]].map(([x, y], i) => (
        <g key={i}><rect x={x - 0.6} y={y - 9} width="1.4" height="9" fill="#33415c" /><path d={`M${x + 0.8},${y - 9} l7,2.5 l-7,2.5Z`} fill="#19d3ff" /></g>
      ))}
      {/* snowboarder mid-air */}
      <g transform="translate(150 74) rotate(-18)">
        <ellipse cx="0" cy="13" rx="14" ry="2.4" fill="#ff7a00" />
        <ellipse cx="0" cy="13" rx="14" ry="2.4" fill="none" stroke="#7a3a00" strokeWidth=".8" />
        <rect x="-4" y="0" width="3.6" height="12" rx="1.6" fill="#243b6b" />
        <rect x="1.5" y="0" width="3.6" height="12" rx="1.6" fill="#243b6b" />
        <rect x="-6" y="-12" width="12" height="14" rx="4" fill="#ff3b6b" />
        <path d="M-6,-8 L-14,-2" stroke="#ff3b6b" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M6,-8 L13,-14" stroke="#ff3b6b" strokeWidth="3.6" strokeLinecap="round" />
        <circle cx="0" cy="-17" r="5.5" fill="#ffd2a6" />
        <path d="M-5.6,-18 a5.6,5.6 0 0 1 11.2,0 z" fill="#19d3ff" />
        <rect x="-1" y="-19" width="7" height="3" rx="1.5" fill="#1d2430" />
      </g>
      <path d="M142,92 q-14,6 -30,4" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" fill="none" strokeDasharray="3 4" />
    </Scene>
  );
}
