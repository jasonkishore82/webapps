import Scene from "./Scene.jsx";

const Bar = ({ x, color, pct }) => (
  <g>
    <rect x={x} y="10" width="80" height="9" rx="4.5" fill="#0e0830" />
    <rect x={x + 1.5} y="11.5" width={77 * pct} height="6" rx="3" fill={color} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + 6 + i * 12} cy="29" r="3.6" fill={i < 4 ? "#ffd166" : "#3a2c7a"} />)}
  </g>
);

// Two original creatures trading real-time attacks across a deformed arena floor.
export default function PokeArena2D({ slice }) {
  return (
    <Scene name="arena" title="Two creatures battling in a 2D arena, one dodging a fireball" bg={[[0, "#241562"], [1, "#4b2fa6"]]} slice={slice}>
      <Bar x={12} color="#4cd964" pct={0.78} />
      <Bar x={148} color="#ffb703" pct={0.45} />
      {/* arena */}
      <ellipse cx="120" cy="108" rx="112" ry="24" fill="#6a4cc9" />
      <ellipse cx="120" cy="108" rx="112" ry="24" fill="none" stroke="#9c85ee" strokeWidth="2" />
      <ellipse cx="120" cy="108" rx="64" ry="13" fill="none" stroke="#8a70e0" strokeWidth="1.5" strokeDasharray="5 5" />
      <ellipse cx="120" cy="112" rx="22" ry="6" fill="#3b2a85" />
      <g fill="#8a70e0"><rect x="100" y="106" width="6" height="4" rx="1" /><rect x="136" y="110" width="5" height="3" rx="1" /></g>
      {/* left creature: fox-like */}
      <g transform="translate(62 82)">
        <ellipse cx="0" cy="22" rx="20" ry="5" fill="#2a1a6e" opacity=".6" />
        <path d="M-16,4 q-18,-8 -14,-26 q10,6 12,14 q-8,-2 -6,6 q4,2 8,6Z" fill="#ffd43b" />
        <path d="M-24,-4 q-10,-6 -4,-16 q6,4 7,10Z" fill="#ff8c1a" />
        <ellipse cx="0" cy="6" rx="17" ry="15" fill="#ff8a3d" />
        <ellipse cx="2" cy="12" rx="9" ry="8" fill="#ffe2b8" />
        <path d="M-12,-8 L-14,-26 L-2,-14Z M12,-8 L14,-26 L2,-14Z" fill="#ff8a3d" />
        <path d="M-11,-10 L-12,-21 L-5,-14Z M11,-10 L12,-21 L5,-14Z" fill="#7a2d12" />
        <circle cx="-6" cy="2" r="3" fill="#2a1a2e" /><circle cx="6" cy="2" r="3" fill="#2a1a2e" />
        <circle cx="-5" cy="1" r="1" fill="#fff" /><circle cx="7" cy="1" r="1" fill="#fff" />
        <ellipse cx="0" cy="8" rx="2.4" ry="1.6" fill="#2a1a2e" />
        <rect x="-10" y="18" width="7" height="6" rx="3" fill="#e8651b" /><rect x="3" y="18" width="7" height="6" rx="3" fill="#e8651b" />
      </g>
      {/* fireball */}
      <g>
        <path d="M92,70 Q104,66 112,70 Q104,74 92,70Z" fill="#ff8a3d" opacity=".6" />
        <circle cx="120" cy="70" r="9" fill="#ff6b1a" />
        <circle cx="121" cy="70" r="5" fill="#ffd43b" />
        <circle cx="122" cy="70" r="2.2" fill="#fff" />
      </g>
      {/* right creature: water slime, hopping to dodge */}
      <g transform="translate(176 66)">
        <ellipse cx="0" cy="40" rx="18" ry="4.5" fill="#2a1a6e" opacity=".6" />
        <path d="M-14,-6 L-20,-22 L-8,-12Z M14,-6 L20,-22 L8,-12Z" fill="#1698c9" />
        <path d="M0,-18 Q-24,-16 -22,6 Q-20,26 0,26 Q20,26 22,6 Q24,-16 0,-18Z" fill="#3ac8f0" />
        <ellipse cx="0" cy="12" rx="13" ry="10" fill="#c4f1ff" />
        <circle cx="-8" cy="-2" r="3.4" fill="#12324a" /><circle cx="8" cy="-2" r="3.4" fill="#12324a" />
        <circle cx="-7" cy="-3" r="1.1" fill="#fff" /><circle cx="9" cy="-3" r="1.1" fill="#fff" />
        <path d="M-5,6 q5,4 10,0" stroke="#12324a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
      <path d="M146,98 Q138,76 148,54" fill="none" stroke="#ffd166" strokeWidth="2" strokeDasharray="3 4" strokeLinecap="round" />
      <path d="M148,46 l-5,9 l10,-1Z" fill="#ffd166" />
    </Scene>
  );
}
