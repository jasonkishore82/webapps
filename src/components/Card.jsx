// Each card gets its own pair of colors: a base hue blended into a contrasting one.
const hueFor = (index, total) => Math.round((index / total) * 360);

export default function Card({ site, index, total }) {
  const h = hueFor(index, total);
  const style = {
    background: `linear-gradient(135deg, hsl(${h} 55% 70%) 0%, hsl(${(h + 150) % 360} 55% 76%) 100%)`,
  };
  return (
    <a className="card" style={style} href={site.url} target="_blank" rel="noopener noreferrer">
      <h2>{site.name}</h2>
      {site.description && <p>{site.description}</p>}
    </a>
  );
}
