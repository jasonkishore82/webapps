import Scene from "./Scene.jsx";

const Tile = ({ x, bg, children }) => (
  <g>
    <rect x={x} y="20" width="50" height="68" rx="9" fill={bg} />
    <g clipPath={`url(#mana-clip-${x})`}>{children}</g>
  </g>
);

// A shelf of four indie game tiles: sand, ocean, tornado, motel horror.
export default function Mana({ slice }) {
  const xs = [10, 66, 122, 178];
  return (
    <Scene
      name="mana"
      title="Four indie game tiles: a desert, an ocean wave, a tornado and a haunted motel"
      bg={[[0, "#35207a"], [1, "#15123c"]]}
      slice={slice}
      defs={xs.map((x) => (
        <clipPath id={`mana-clip-${x}`} key={x}><rect x={x} y="20" width="50" height="68" rx="9" /></clipPath>
      ))}
    >
      {/* sand */}
      <Tile x={10} bg="#ffb866">
        <circle cx="46" cy="38" r="8" fill="#fff0a8" />
        <path d="M10,76 Q26,56 40,70 Q50,60 60,66 V88 H10Z" fill="#e8893a" />
        <path d="M10,84 Q30,70 60,82 V88 H10Z" fill="#c76a24" />
        <g fill="#fff6d6"><circle cx="22" cy="58" r="1.6" /><circle cx="30" cy="52" r="1.6" /><circle cx="38" cy="60" r="1.6" /><circle cx="27" cy="63" r="1.6" /></g>
      </Tile>
      {/* ocean */}
      <Tile x={66} bg="#22c1c3">
        <circle cx="82" cy="36" r="6" fill="#fff6b0" />
        <path d="M66,52 Q76,44 86,52 T106,52 T126,52 V88 H66Z" fill="#1b8fd8" />
        <path d="M66,64 Q76,56 86,64 T106,64 T126,64 V88 H66Z" fill="#146cc0" />
        <path d="M66,76 Q76,68 86,76 T106,76 T126,76 V88 H66Z" fill="#0f4fa0" />
        <path d="M66,52 Q76,44 86,52 T106,52" stroke="#fff" strokeWidth="2" fill="none" />
      </Tile>
      {/* tornado */}
      <Tile x={122} bg="#5b6b94">
        <path d="M122,34 q25,-8 50,0 v6 q-25,6 -50,0Z" fill="#c9d3ea" />
        <path d="M128,44 q19,-6 38,0 l-4,10 q-15,5 -30,0Z" fill="#e1e8f6" />
        <path d="M134,56 q13,-5 26,0 l-5,10 q-8,3 -16,0Z" fill="#c9d3ea" />
        <path d="M141,68 q6,-3 12,0 l-4,12 q-2,1 -4,0Z" fill="#e1e8f6" />
        <path d="M156,24 l-7,14 h6 l-5,12 l11,-16 h-7l6,-10Z" fill="#ffe14d" />
        <g fill="#2e3a5c"><circle cx="130" cy="78" r="1.8" /><circle cx="166" cy="72" r="1.8" /><circle cx="160" cy="82" r="1.8" /></g>
      </Tile>
      {/* motel */}
      <Tile x={178} bg="#3b0f3a">
        <rect x="186" y="30" width="34" height="14" rx="3" fill="none" stroke="#ff5ecb" strokeWidth="2.2" />
        <text x="203" y="41" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="9" fill="#ff8ae0">MOTEL</text>
        <path d="M190,86 V66 Q190,52 203,52 Q216,52 216,66 V86 L211,81 L207,86 L203,81 L199,86 L195,81Z" fill="#f2f0ff" />
        <circle cx="198" cy="64" r="2.4" fill="#2a1030" />
        <circle cx="208" cy="64" r="2.4" fill="#2a1030" />
        <ellipse cx="203" cy="72" rx="2.6" ry="3.4" fill="#2a1030" />
      </Tile>
      {/* 1-4 players */}
      <g>{[0, 1, 2, 3].map((i) => <circle key={i} cx={96 + i * 16} cy="108" r="5" fill={["#ff7a7a", "#ffd166", "#4cd9a6", "#6db3ff"][i]} />)}</g>
    </Scene>
  );
}
