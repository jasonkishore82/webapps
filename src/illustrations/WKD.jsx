import Scene, { Cube } from "./Scene.jsx";

const slime = new Set(["0,1", "1,3", "2,0", "2,2", "3,1", "4,3", "3,4", "1,0"]);

// Minecraft tools: voxel blocks, a slime-chunk map, a slime and an HDR toggle.
export default function WKD({ slice }) {
  return (
    <Scene name="wkd" title="Voxel blocks, a slime chunk map, a slime cube and an HDR switch" bg={[[0, "#26324d"], [1, "#121a2e"]]} slice={slice}>
      {/* voxel blocks */}
      <Cube cx={44} cy={78} s={18} top="#5fd068" left="#8b5a2b" right="#6f4521" />
      <Cube cx={80} cy={96} s={18} top="#5fd068" left="#8b5a2b" right="#6f4521" />
      <Cube cx={44} cy={56} s={18} top="#7be3f5" left="#3aa7c4" right="#2b8aa6" />
      {/* chunk map */}
      <g transform="translate(100 18)">
        <rect width="74" height="74" rx="8" fill="#0b1224" />
        {[0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3, 4].map((c) => (
          <rect key={`${r}${c}`} x={5 + c * 13} y={5 + r * 13} width="11" height="11" rx="2" fill={slime.has(`${r},${c}`) ? "#7cff6b" : "#2c3a5e"} />
        )))}
      </g>
      {/* slime */}
      <g transform="translate(205 90)">
        <ellipse cx="0" cy="18" rx="20" ry="4" fill="#000" opacity=".25" />
        <rect x="-18" y="-18" width="36" height="36" rx="8" fill="#6cdc54" opacity=".95" />
        <rect x="-10" y="-10" width="20" height="20" rx="4" fill="#3fa534" opacity=".55" />
        <rect x="-12" y="-6" width="7" height="7" fill="#143d12" />
        <rect x="5" y="-6" width="7" height="7" fill="#143d12" />
        <rect x="-3" y="6" width="6" height="3" fill="#143d12" />
      </g>
      {/* HDR toggle */}
      <g transform="translate(184 18)">
        <rect width="46" height="22" rx="11" fill="#ffb703" />
        <circle cx="35" cy="11" r="8" fill="#fff" />
        <text x="12" y="15" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="10" fill="#5a3a00">HDR</text>
      </g>
      <g fill="#ffe66d"><path d="M32,24 l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2Z" /></g>
    </Scene>
  );
}
