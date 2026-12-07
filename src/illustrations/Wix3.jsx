import Scene from "./Scene.jsx";

const TILES = [
  ["#ffd166", "circle"], ["#ff5d8f", "tri"], ["#7c5cff", "sq"], ["#ff9f1c", "circle"], ["#2ec4b6", "tri"],
  ["#4cc9f0", "sq"], ["#f72585", "circle"], ["#80ed99", "tri"], ["#ffbe0b", "sq"], ["#9b5de5", "circle"],
];
const Glyph = ({ kind, x, y }) =>
  kind === "circle" ? <circle cx={x + 13} cy={y + 13} r="6" fill="#fff" opacity=".9" />
  : kind === "tri" ? <path d={`M${x + 13},${y + 6} l7,13 h-14Z`} fill="#fff" opacity=".9" />
  : <rect x={x + 7} y={y + 7} width="12" height="12" rx="2" fill="#fff" opacity=".9" />;

// A wall of game thumbnails behind a gamepad.
export default function Wix3({ slice }) {
  return (
    <Scene name="wix3" title="A wall of game thumbnails behind a game controller" bg={[[0, "#06c4a0"], [1, "#1175c4"]]} slice={slice}>
      {TILES.map(([c, k], i) => {
        const x = 8 + (i % 5) * 46, y = i < 5 ? 8 : 96;
        return (
          <g key={i}>
            <rect x={x} y={y} width="38" height="28" rx="6" fill={c} opacity=".95" />
            <Glyph kind={k} x={x} y={y} />
          </g>
        );
      })}
      {/* gamepad */}
      <path d="M62,46 Q72,34 92,36 L148,36 Q168,34 178,46 L198,88 Q203,106 188,104 Q176,102 170,90 L160,80 L80,80 L70,90 Q64,102 52,104 Q37,106 42,88Z" fill="#1c2340" transform="translate(0 3)" opacity=".35" />
      <path d="M62,46 Q72,34 92,36 L148,36 Q168,34 178,46 L198,88 Q203,106 188,104 Q176,102 170,90 L160,80 L80,80 L70,90 Q64,102 52,104 Q37,106 42,88Z" fill="#f8f9ff" />
      <path d="M62,46 Q72,34 92,36 L148,36 Q168,34 178,46" fill="none" stroke="#d9def2" strokeWidth="2" />
      {/* d-pad */}
      <path d="M84,52 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8Z" fill="#2b3563" />
      {/* sticks */}
      <circle cx="112" cy="70" r="7" fill="#d9def2" /><circle cx="112" cy="70" r="4.5" fill="#2b3563" />
      <circle cx="128" cy="70" r="7" fill="#d9def2" /><circle cx="128" cy="70" r="4.5" fill="#2b3563" />
      {/* buttons */}
      <circle cx="158" cy="52" r="5.5" fill="#ffd166" /><circle cx="170" cy="60" r="5.5" fill="#ff5d8f" />
      <circle cx="158" cy="68" r="5.5" fill="#4cd9a6" /><circle cx="146" cy="60" r="5.5" fill="#4cc9f0" />
    </Scene>
  );
}
