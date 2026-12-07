import { illustrations, palettes } from "../illustrations/index.js";

const FALLBACK = ["#5b6bff", "#9ad0ff"];

// Perceived brightness (0-1) of a "#rrggbb" colour.
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export default function Card({ site, onInfo }) {
  const Art = illustrations[site.art];
  const colors = palettes[site.art] ?? FALLBACK;
  // The title sits at the top-left, so pick light or dark text from the gradient's first colour.
  const dark = luminance(colors[0]) < 0.5;
  const style = {
    background: `linear-gradient(135deg, ${colors.join(", ")})`,
    "--fg": dark ? "#fff" : "#1f2330",
    "--fg-soft": dark ? "rgba(255,255,255,0.8)" : "rgba(31,35,48,0.7)",
    "--btn-bg": dark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.7)",
    "--btn-bg-hover": dark ? "rgba(255,255,255,0.36)" : "#fff",
  };
  return (
    <div className="card" style={style}>
      <a className="card-link" href={site.url} target="_blank" rel="noopener noreferrer">
        <h2>{site.name}</h2>
        {site.category && <p>{site.category}</p>}
        {Art && (
          <div className="card-art" aria-hidden="true">
            <Art />
          </div>
        )}
      </a>
      <button
        type="button"
        className="info-btn"
        aria-label={`About ${site.name}`}
        aria-haspopup="dialog"
        onClick={(e) => onInfo(site, e.currentTarget)}
      >
        i
      </button>
    </div>
  );
}
