import Scene, { Sparkle } from "./Scene.jsx";

// A generated presentation slide, with sparkles for the AI part.
export default function Gamma({ slice }) {
  return (
    <Scene name="gamma" title="A presentation slide with a chart and sparkles" bg={[[0, "#ff7ab6"], [1, "#6f4bff"]]} slice={slice}>
      <rect x="64" y="20" width="132" height="88" rx="9" fill="#fff" opacity=".4" transform="rotate(7 130 64)" />
      <rect x="44" y="20" width="150" height="94" rx="10" fill="#fff" transform="rotate(-3 120 67)" />
      <g transform="rotate(-3 120 67)">
        <rect x="58" y="33" width="64" height="10" rx="5" fill="#6f4bff" />
        <rect x="58" y="50" width="52" height="5" rx="2.5" fill="#d3d6ef" />
        <rect x="58" y="60" width="58" height="5" rx="2.5" fill="#d3d6ef" />
        <rect x="58" y="70" width="42" height="5" rx="2.5" fill="#d3d6ef" />
        <rect x="58" y="86" width="26" height="14" rx="4" fill="#ff7ab6" />
        <rect x="132" y="80" width="12" height="22" rx="2" fill="#2ec4b6" />
        <rect x="148" y="66" width="12" height="36" rx="2" fill="#ffb703" />
        <rect x="164" y="50" width="12" height="52" rx="2" fill="#6f4bff" />
        <path d="M130,100 H180" stroke="#b9bde0" strokeWidth="2" />
      </g>
      <Sparkle x={28} y={34} s={1.5} fill="#ffe66d" />
      <Sparkle x={212} y={30} s={1.1} fill="#fff" />
      <Sparkle x={204} y={108} s={1.7} fill="#ffe66d" />
      <Sparkle x={24} y={100} s={0.9} fill="#fff" />
    </Scene>
  );
}
