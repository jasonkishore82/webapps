import Scene from "./Scene.jsx";

// Blueprint-style robot car with an Arduino, ultrasonic eyes and a sensed obstacle.
export default function RoverKit({ slice }) {
  return (
    <Scene
      name="rover"
      title="A four-wheel robot car with an Arduino board sensing an obstacle ahead"
      bg={[[0, "#d9f0ff"], [1, "#aedcf7"]]}
      slice={slice}
      defs={
        <pattern id="rover-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12,0 H0 V12" fill="none" stroke="#8cc4e6" strokeWidth=".8" />
        </pattern>
      }
    >
      <rect x="-200" y="-200" width="640" height="530" fill="url(#rover-grid)" />
      {/* wheels */}
      {[[34, 40], [82, 40], [34, 86], [82, 86]].map(([x, y], i) => <rect key={i} x={x} y={y} width="22" height="11" rx="4" fill="#26303f" />)}
      {/* chassis */}
      <rect x="28" y="46" width="86" height="38" rx="8" fill="#ff9f1c" />
      <rect x="34" y="52" width="74" height="26" rx="5" fill="#ffc15e" />
      {/* arduino */}
      <rect x="42" y="55" width="52" height="20" rx="3" fill="#00979d" />
      <rect x="62" y="60" width="14" height="10" rx="1" fill="#1d2430" />
      <rect x="46" y="58" width="10" height="7" rx="1" fill="#c8d0d9" />
      <g fill="#111"><rect x="60" y="56" width="26" height="2.5" /><rect x="60" y="72" width="26" height="2.5" /></g>
      <circle cx="88" cy="65" r="2" fill="#ff5d5d" />
      {/* sensor eyes */}
      <rect x="112" y="52" width="9" height="26" rx="3" fill="#26303f" />
      <circle cx="122" cy="58" r="6.5" fill="#dfe6ee" stroke="#26303f" strokeWidth="2" />
      <circle cx="122" cy="72" r="6.5" fill="#dfe6ee" stroke="#26303f" strokeWidth="2" />
      <circle cx="122" cy="58" r="2.6" fill="#26303f" /><circle cx="122" cy="72" r="2.6" fill="#26303f" />
      {/* sonar */}
      <g fill="none" stroke="#1175c4" strokeWidth="2.2" strokeLinecap="round">
        <path d="M134,52 q8,13 0,26" /><path d="M142,46 q13,19 0,38" opacity=".7" /><path d="M150,40 q18,25 0,50" opacity=".45" />
      </g>
      {/* obstacle */}
      <rect x="182" y="48" width="34" height="34" rx="4" fill="#e76f51" />
      <path d="M182,48 L216,82 M216,48 L182,82" stroke="#b9482c" strokeWidth="2.4" />
      <rect x="182" y="48" width="34" height="34" rx="4" fill="none" stroke="#b9482c" strokeWidth="2.4" />
      {/* distance */}
      <path d="M160,100 H180 M160,96 v8 M180,96 v8" stroke="#1d2430" strokeWidth="1.6" fill="none" />
      <rect x="146" y="104" width="48" height="16" rx="8" fill="#1d2430" />
      <text x="170" y="116" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="10" fill="#7cffb2">24 cm</text>
    </Scene>
  );
}
