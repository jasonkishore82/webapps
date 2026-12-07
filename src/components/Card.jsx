// Each card gets its own pair of colors: a base hue blended into a contrasting one.
const hueFor = (index, total) => Math.round((index / total) * 360);

import { illustrations } from "../illustrations/index.js";

export default function Card({ site, index, total, onInfo }) {
  const h = hueFor(index, total);
  const Art = illustrations[site.art];
  const style = {
    background: `linear-gradient(135deg, hsl(${h} 55% 70%) 0%, hsl(${(h + 150) % 360} 55% 76%) 100%)`,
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
