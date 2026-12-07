// Each card gets its own hue; the gradient fades from a rich tint to near-white.
const hueFor = (index, total) => Math.round((index / total) * 360);

export default function Card({ site, index, total }) {
  const h = hueFor(index, total);
  const style = {
    background: `linear-gradient(135deg, hsl(${h} 85% 72%) 0%, hsl(${(h + 30) % 360} 90% 88%) 55%, hsl(${(h + 40) % 360} 100% 97%) 100%)`,
  };
  return (
    <a className="card" style={style} href={site.url} target="_blank" rel="noopener noreferrer">
      <h2>{site.name}</h2>
      {site.description && <p>{site.description}</p>}
    </a>
  );
}
