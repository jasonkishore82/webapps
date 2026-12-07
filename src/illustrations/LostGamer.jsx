import Scene, { Sprite } from "./Scene.jsx";

const TREE = [
  "..gg..",
  ".gggg.",
  "gggggg",
  ".gggg.",
  "..tt..",
  "..tt..",
];
const Pin = ({ x, y, color }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0,0 C-7,-9 -7,-16 0,-16 C7,-16 7,-9 0,0Z" fill={color} stroke="#fff" strokeWidth="1.2" transform="scale(1.1)" />
    <circle cy="-11" r="2.4" fill="#fff" />
  </g>
);

// A blocky game world with a map in the corner showing a guess against the real spot.
export default function LostGamer({ slice }) {
  return (
    <Scene name="lost" title="A blocky video-game world with a map showing a guess pin and the true location" bg={[[0, "#76d7f5"], [1, "#d7f3ff"]]} slice={slice}>
      <g shapeRendering="crispEdges">
        <rect x="190" y="14" width="18" height="18" fill="#fff3a0" />
        <rect x="14" y="26" width="28" height="6" fill="#fff" /><rect x="20" y="20" width="16" height="6" fill="#fff" />
        {/* stepped mountains */}
        <path d="M0,88 V70 h18 v-12 h18 v-12 h18 v12 h18 v12 h18 v12 h18 v-10 h12 v-12 h12 V88Z" fill="#7f8cc4" />
        <path d="M0,88 V80 h30 v-8 h24 v8 h30 v-6 h30 v6 h30 V88Z" fill="#6573b3" />
        <rect x="-10" y="88" width="270" height="50" fill="#4ec266" />
        <rect x="-10" y="88" width="270" height="6" fill="#6ee07f" />
        <rect x="-10" y="112" width="270" height="30" fill="#8a5a33" />
        <rect x="-10" y="112" width="270" height="4" fill="#a8723f" />
      </g>
      <Sprite map={TREE} palette={{ g: "#2e9e4d", t: "#7a4a22" }} x={18} y={72} px={4} />
      <Sprite map={TREE} palette={{ g: "#27883f", t: "#7a4a22" }} x={64} y={78} px={3} />
      {/* score */}
      <g transform="translate(28 112)">
        <rect x="-18" y="-12" width="62" height="20" rx="10" fill="#1d2430" opacity=".9" />
        <path d="M-6,-4 l2,4 l4.5,.6 l-3.3,3 l.8,4.4 l-4,-2.2 l-4,2.2 l.8,-4.4 l-3.3,-3 l4.5,-.6Z" fill="#ffd166" transform="translate(2 -3)" />
        <text x="26" y="3" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#fff">4,870</text>
      </g>
      {/* map card */}
      <g transform="translate(126 14)">
        <rect x="0" y="0" width="102" height="86" rx="10" fill="#fff" />
        <rect x="5" y="5" width="92" height="76" rx="6" fill="#bfe6ff" />
        <path d="M12,24 Q26,12 44,20 Q54,30 40,40 Q26,44 14,38Z" fill="#7bd88f" />
        <path d="M58,50 Q72,38 90,46 Q96,62 84,72 Q66,76 56,64Z" fill="#7bd88f" />
        <path d="M30,62 Q40,56 48,64 Q42,72 32,70Z" fill="#7bd88f" />
        <path d="M32,34 Q54,46 74,56" stroke="#ff5d8f" strokeWidth="2" strokeDasharray="4 4" fill="none" />
        <Pin x={32} y={36} color="#ff9f1c" />
        <Pin x={74} y={58} color="#2fbf71" />
      </g>
    </Scene>
  );
}
