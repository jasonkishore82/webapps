import Scene from "./Scene.jsx";

const TRACK = "M40,92 C20,62 52,32 92,38 C122,42 124,62 152,54 C192,42 224,72 192,100 C172,118 122,110 102,100 C80,90 62,116 40,92Z";

// A circuit with kerbs, a car on track, a rev gauge and rain.
export default function LibreCorsa({ slice }) {
  return (
    <Scene name="corsa" title="A race track with a single-seater, a rev gauge and rain" bg={[[0, "#3da36b"], [1, "#1f7a4d"]]} slice={slice}>
      <path d={TRACK} fill="#2f8a58" stroke="#fff" strokeWidth="19" strokeLinejoin="round" />
      <path d={TRACK} fill="none" stroke="#e63946" strokeWidth="19" strokeLinejoin="round" strokeDasharray="7 7" />
      <path d={TRACK} fill="none" stroke="#2f3541" strokeWidth="14" strokeLinejoin="round" />
      <path d={TRACK} fill="none" stroke="#fff" strokeWidth="1.2" strokeDasharray="6 7" opacity=".65" />
      {/* start line */}
      <g transform="translate(152 54) rotate(-20)">
        {[0, 1, 2, 3].map((i) => <rect key={i} x="-2" y={-7 + i * 3.5} width="2.5" height="3.5" fill={i % 2 ? "#fff" : "#111"} />)}
        {[0, 1, 2, 3].map((i) => <rect key={i} x="0.5" y={-7 + i * 3.5} width="2.5" height="3.5" fill={i % 2 ? "#111" : "#fff"} />)}
      </g>
      {/* car */}
      <g transform="translate(122 58) rotate(14)">
        <rect x="-12" y="-6.5" width="5" height="4" fill="#111" /><rect x="-12" y="2.5" width="5" height="4" fill="#111" />
        <rect x="5" y="-6.5" width="5" height="4" fill="#111" /><rect x="5" y="2.5" width="5" height="4" fill="#111" />
        <rect x="-14" y="-7" width="3" height="14" fill="#ffd166" />
        <rect x="9" y="-5" width="6" height="10" fill="#ffd166" />
        <path d="M-11,-2.2 L9,-1.2 L12,0 L9,1.2 L-11,2.2Z" fill="#ff5d8f" />
        <ellipse cx="-3" cy="0" rx="3" ry="2.4" fill="#fff" />
      </g>
      {/* gauge */}
      <g transform="translate(34 28)">
        <circle r="19" fill="#10151f" />
        <path d="M-14,10 A17,17 0 1 1 14,10" fill="none" stroke="#3a4560" strokeWidth="4" strokeLinecap="round" />
        <path d="M-14,10 A17,17 0 0 1 8,-14.5" fill="none" stroke="#3dff8b" strokeWidth="4" strokeLinecap="round" />
        <path d="M8,-14.5 A17,17 0 0 1 14,-9" fill="none" stroke="#ffd166" strokeWidth="4" strokeLinecap="round" />
        <path d="M0,0 L9,-9" stroke="#ff5d5d" strokeWidth="2.2" strokeLinecap="round" />
        <circle r="2.8" fill="#fff" />
      </g>
      {/* rain */}
      <g stroke="#cdeeff" strokeWidth="1.6" strokeLinecap="round" opacity=".9">
        {[[190, 10], [202, 20], [214, 8], [226, 22], [198, 32], [220, 36]].map(([x, y], i) => <path key={i} d={`M${x},${y} l-3,8`} />)}
      </g>
    </Scene>
  );
}
