import Scene, { Sprite } from "./Scene.jsx";

const JET = [
  "..tt............",
  "..tt......cc....",
  ".ttbbbbbbbbbbbb.",
  "bbbbbbbbbbbbbbbn",
  ".ddbbbbwwwbbbbb.",
  ".....wwww.......",
  "....ww..........",
];
const blue = { b: "#2f6df6", d: "#1b3f9a", t: "#1f4fcc", c: "#c8f0ff", n: "#e8eef9", w: "#5b8dff" };
const red = { b: "#e5383b", d: "#8c1c1f", t: "#b1262a", c: "#ffd6d6", n: "#e8eef9", w: "#ff6b6e" };

// Pixel-art dogfight over the sea, in the same style as the game.
export default function Storm({ slice }) {
  const P = 3;
  return (
    <Scene name="storm" title="Two pixel-art jets dogfighting over islands and the sea" bg={[[0, "#3b8cff"], [1, "#b5e6ff"]]} slice={slice}>
      <g fill="#fff" shapeRendering="crispEdges">
        <rect x="18" y="20" width="30" height="6" /><rect x="24" y="14" width="18" height="6" />
        <rect x="170" y="30" width="36" height="6" /><rect x="178" y="24" width="20" height="6" />
      </g>
      {/* sea */}
      <g shapeRendering="crispEdges">
        <rect x="-20" y="96" width="280" height="40" fill="#1d5fd1" />
        <rect x="-20" y="108" width="280" height="30" fill="#174aa8" />
        <g fill="#6aa5ff"><rect x="20" y="102" width="12" height="3" /><rect x="90" y="112" width="14" height="3" /><rect x="170" y="104" width="12" height="3" /><rect x="214" y="116" width="12" height="3" /></g>
        {/* island */}
        <rect x="104" y="90" width="42" height="6" fill="#2f9e44" />
        <rect x="110" y="84" width="30" height="6" fill="#37b24d" />
        <rect x="118" y="78" width="14" height="6" fill="#2f9e44" />
        <rect x="100" y="96" width="50" height="6" fill="#c9a26b" />
        <rect x="124" y="70" width="3" height="8" fill="#7a5230" />
        <rect x="118" y="66" width="15" height="6" fill="#40c057" />
      </g>
      {/* contrail + bullets */}
      <g fill="#fff" shapeRendering="crispEdges" opacity=".85">
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={6 + i * 6} y={50 + (i % 2) * 3} width="4" height="3" opacity={0.3 + i * 0.12} />)}
      </g>
      <g fill="#ffe14d" shapeRendering="crispEdges">
        <rect x="104" y="56" width="8" height="3" /><rect x="120" y="56" width="8" height="3" /><rect x="136" y="56" width="8" height="3" />
      </g>
      <Sprite map={JET} palette={blue} x={50} y={44} px={P} />
      <Sprite map={JET} palette={red} x={150} y={52} px={P} flip />
      {/* hit burst */}
      <g shapeRendering="crispEdges">
        <rect x="190" y="46" width="9" height="9" fill="#ff922b" />
        <rect x="193" y="40" width="3" height="21" fill="#ffd43b" />
        <rect x="184" y="49" width="21" height="3" fill="#ffd43b" />
        <rect x="193" y="49" width="3" height="3" fill="#fff" />
      </g>
    </Scene>
  );
}
