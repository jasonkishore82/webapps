import Scene from "./Scene.jsx";

// A fighter jet banking over an aircraft carrier at sunset, with a HUD lock-on.
export default function Viper11({ slice }) {
  return (
    <Scene name="viper" title="A fighter jet banking over an aircraft carrier at sunset" bg={[[0, "#0a1647"], [0.55, "#2a55d6"], [0.85, "#ff9e5e"], [1, "#ffd08a"]]} slice={slice}>
      <g fill="#fff" opacity=".55">
        <ellipse cx="40" cy="88" rx="30" ry="5" />
        <ellipse cx="200" cy="82" rx="34" ry="5" />
      </g>
      <rect x="-20" y="98" width="280" height="40" fill="#0e2a6e" />
      <path d="M-20,104 H260" stroke="#ff9e5e" strokeWidth="1.5" opacity=".6" />
      {/* carrier */}
      <path d="M8,104 H196 L206,110 L188,118 H22Z" fill="#4a5568" />
      <rect x="14" y="100" width="184" height="5" fill="#2d3748" />
      <path d="M26,102.5 H186" stroke="#fff" strokeWidth="1" strokeDasharray="6 5" />
      <rect x="150" y="90" width="18" height="11" fill="#718096" />
      <rect x="156" y="84" width="4" height="7" fill="#a0aec0" />
      <path d="M18,119 H186 L180,124 H26Z" fill="#2d3748" />
      {/* HUD lock-on */}
      <g stroke="#3dff8b" strokeWidth="1.5" fill="none">
        <circle cx="178" cy="40" r="14" />
        <path d="M178,22 v6 M178,52 v6 M160,40 h6 M190,40 h6" />
        <circle cx="178" cy="40" r="2" fill="#3dff8b" />
      </g>
      <path d="M96,62 L166,43" stroke="#fff" strokeWidth="2" strokeDasharray="3 4" opacity=".8" />
      {/* jet */}
      <g transform="translate(88 64) rotate(62)">
        <path d="M0,-34 L4,-14 L28,10 L28,17 L7,11 L6,24 L14,30 L14,33 L0,30 L-14,33 L-14,30 L-6,24 L-7,11 L-28,17 L-28,10 L-4,-14Z" fill="#d8e2f2" stroke="#8ea4c8" strokeWidth="1" />
        <path d="M0,-34 L4,-14 L-4,-14Z" fill="#ff5d5d" />
        <ellipse cx="0" cy="-8" rx="3.4" ry="7" fill="#1f5fbf" />
        <path d="M-28,10 L-4,-14 L-7,11Z M28,10 L4,-14 L7,11Z" fill="#b6c5e0" />
        <circle cx="-5" cy="32" r="2.4" fill="#ffb347" />
        <circle cx="5" cy="32" r="2.4" fill="#ffb347" />
      </g>
    </Scene>
  );
}
