import Scene from "./Scene.jsx";

// Low-poly rally scene: faceted mountains, a gravel stage and a car in a slide.
export default function Dirtbound({ slice }) {
  return (
    <Scene name="dirt" title="A low-poly rally car sliding along a gravel road between faceted mountains" bg={[[0, "#ffb88c"], [0.6, "#ffd9a8"], [1, "#ffe7c4"]]} slice={slice}>
      <circle cx="120" cy="64" r="22" fill="#fff0c2" opacity=".8" />
      {/* mountains */}
      <polygon points="-10,84 34,36 40,84" fill="#a58bb5" />
      <polygon points="34,36 40,84 86,84" fill="#76608f" />
      <polygon points="150,84 198,28 204,84" fill="#b497c2" />
      <polygon points="198,28 204,84 252,84" fill="#76608f" />
      <polygon points="70,84 116,52 150,84" fill="#8d77a3" />
      <polygon points="116,52 150,84 120,84" fill="#6c5886" />
      {/* ground */}
      <polygon points="-10,84 120,80 40,132 -10,132" fill="#5e8c4a" />
      <polygon points="-10,84 60,82 -10,108" fill="#6fa359" />
      <polygon points="120,80 250,84 250,132 200,132" fill="#4d7a3d" />
      <polygon points="250,84 190,82 250,108" fill="#5f9150" />
      {/* road */}
      <polygon points="114,80 126,80 204,132 36,132" fill="#7c614f" />
      <polygon points="114,80 120,80 120,132 36,132" fill="#8a6e59" />
      <path d="M120,82 V132" stroke="#ffe08a" strokeWidth="2" strokeDasharray="5 6" />
      {/* trees */}
      {[[22, 98, 1], [48, 90, 0.8], [186, 96, 1], [212, 90, 0.8], [160, 86, 0.6]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <polygon points="0,-18 -9,2 9,2" fill="#2f6b3d" />
          <polygon points="0,-18 9,2 0,2" fill="#245830" />
          <rect x="-1.5" y="2" width="3" height="5" fill="#6b4a2f" />
        </g>
      ))}
      {/* dust */}
      <g fill="#f3dfc3">
        <circle cx="92" cy="116" r="9" opacity=".85" /><circle cx="82" cy="110" r="6" opacity=".7" /><circle cx="76" cy="118" r="5" opacity=".6" />
        <circle cx="150" cy="118" r="9" opacity=".85" /><circle cx="160" cy="112" r="6" opacity=".7" />
      </g>
      {/* car, rear three-quarter */}
      <g transform="translate(120 106) rotate(-9)">
        <rect x="-24" y="-3" width="9" height="13" rx="2" fill="#1c1c22" />
        <rect x="15" y="-3" width="9" height="13" rx="2" fill="#1c1c22" />
        <polygon points="-18,-14 18,-14 15,-22 -15,-22" fill="#1d3557" />
        <polygon points="-22,10 22,10 20,-14 -20,-14" fill="#e63946" />
        <polygon points="-22,10 22,10 21,2 -21,2" fill="#b3202d" />
        <rect x="-26" y="-18" width="52" height="4" rx="1" fill="#1c1c22" />
        <rect x="-18" y="-4" width="9" height="4" rx="1" fill="#ffd166" />
        <rect x="9" y="-4" width="9" height="4" rx="1" fill="#ffd166" />
        <rect x="-8" y="4" width="16" height="3" rx="1" fill="#fff" />
      </g>
    </Scene>
  );
}
