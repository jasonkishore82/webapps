import Scene from "./Scene.jsx";

// A winding stage with a rally car, and a "52" calendar for a new stage every week.
export default function Rally52({ slice }) {
  return (
    <Scene name="rally52" title="A rally car on a winding road beside a calendar showing 52" bg={[[0, "#ffc971"], [1, "#ff7b3d"]]} slice={slice}>
      <circle cx="196" cy="34" r="17" fill="#fff3b0" />
      <path d="M-10,88 L40,56 L74,80 L120,44 L168,82 L206,58 L250,86 L250,140 L-10,140Z" fill="#e6562a" />
      <path d="M120,44 L168,82 L140,82Z M40,56 L74,80 L52,80Z" fill="#c94420" />
      <path d="M-14,128 C50,118 52,92 112,92 S172,70 252,64" fill="none" stroke="#5b3b2e" strokeWidth="36" strokeLinecap="round" />
      <path d="M-14,128 C50,118 52,92 112,92 S172,70 252,64" fill="none" stroke="#ffe6bd" strokeWidth="2.5" strokeDasharray="9 8" />
      {/* car */}
      <g transform="translate(120 90) rotate(-8)">
        <rect x="-14" y="-9" width="6" height="4" rx="1" fill="#1b1b1b" />
        <rect x="8" y="-9" width="6" height="4" rx="1" fill="#1b1b1b" />
        <rect x="-14" y="6" width="6" height="4" rx="1" fill="#1b1b1b" />
        <rect x="8" y="6" width="6" height="4" rx="1" fill="#1b1b1b" />
        <rect x="-17" y="-7" width="34" height="14" rx="5" fill="#e63946" />
        <rect x="-5" y="-5" width="13" height="10" rx="2.5" fill="#1d3557" />
        <rect x="-2" y="-7" width="4" height="14" fill="#fff" opacity=".85" />
        <rect x="-19" y="-6" width="3" height="12" rx="1" fill="#1b1b1b" />
        <circle cx="16" cy="-4" r="1.5" fill="#fff6b0" />
        <circle cx="16" cy="4" r="1.5" fill="#fff6b0" />
      </g>
      <circle cx="96" cy="100" r="5" fill="#e9c9a0" opacity=".7" />
      <circle cx="88" cy="97" r="3.5" fill="#e9c9a0" opacity=".5" />
      {/* calendar */}
      <rect x="12" y="10" width="62" height="54" rx="9" fill="#fff" />
      <path d="M12,19 a9,9 0 0 1 9,-9 h44 a9,9 0 0 1 9,9 v7 h-62z" fill="#e63946" />
      <rect x="24" y="5" width="5" height="11" rx="2.5" fill="#5b3b2e" />
      <rect x="57" y="5" width="5" height="11" rx="2.5" fill="#5b3b2e" />
      <text x="43" y="54" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="25" fill="#2a2a35">52</text>
      {/* chequered flag */}
      <rect x="216" y="52" width="2.5" height="22" fill="#4a3226" />
      <g>
        {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={218.5 + c * 5} y={52 + r * 4.5} width="5" height="4.5" fill={(r + c) % 2 ? "#fff" : "#1b1b1b"} />
        )))}
      </g>
    </Scene>
  );
}
