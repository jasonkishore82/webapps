import Scene from "./Scene.jsx";

const Server = ({ y }) => (
  <g>
    <rect x="116" y={y} width="38" height="22" rx="4" fill="#4cc9f0" />
    <rect x="122" y={y + 6} width="18" height="3" rx="1.5" fill="#0b3b57" />
    <rect x="122" y={y + 13} width="18" height="3" rx="1.5" fill="#0b3b57" />
    <circle cx="147" cy={y + 7.5} r="2.2" fill="#7cffb2" />
    <circle cx="147" cy={y + 14.5} r="2.2" fill="#ffd166" />
  </g>
);

// Request flowing from a client, through a load balancer, to servers and a database.
export default function DesignedToScale({ slice }) {
  return (
    <Scene name="dts" title="A client sending requests through a load balancer to three servers and a database" bg={[[0, "#1d2d6b"], [1, "#0e1536"]]} slice={slice}>
      <g className="flow" fill="none" stroke="#8ea2ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 5">
        <path d="M52,65 H60" />
        <path d="M96,65 C106,65 106,31 116,31" />
        <path d="M96,65 H116" />
        <path d="M96,65 C106,65 106,99 116,99" />
        <path d="M154,31 C172,31 170,58 184,62" />
        <path d="M154,65 H184" />
        <path d="M154,99 C172,99 170,72 184,68" />
      </g>
      {/* client */}
      <rect x="10" y="46" width="42" height="30" rx="5" fill="#ffb703" />
      <rect x="14" y="50" width="34" height="20" rx="3" fill="#fff3c4" />
      <rect x="18" y="54" width="18" height="3" rx="1.5" fill="#ffb703" />
      <rect x="18" y="60" width="26" height="3" rx="1.5" fill="#f4d46b" />
      <rect x="4" y="76" width="54" height="5" rx="2.5" fill="#ffd166" />
      {/* load balancer */}
      <polygon points="78,45 96,65 78,85 60,65" fill="#2ec4b6" />
      <path d="M69,65 H78 M78,65 L86,58 M78,65 L86,72" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* servers */}
      <Server y={20} />
      <Server y={54} />
      <Server y={88} />
      {/* database */}
      <ellipse cx="200" cy="86" rx="16" ry="7" fill="#d93f74" />
      <rect x="184" y="58" width="32" height="28" fill="#ff5d8f" />
      <ellipse cx="200" cy="58" rx="16" ry="7" fill="#ff8fb3" />
      <path d="M184,69 Q200,77 216,69 M184,79 Q200,87 216,79" stroke="#d93f74" strokeWidth="2" fill="none" />
    </Scene>
  );
}
