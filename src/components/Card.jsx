// Each card gets its own hue; the gradient fades between deep, saturated tones.
const hueFor = (index, total) => Math.round((index / total) * 360);

export default function Card({ site, index, total }) {
  const h = hueFor(index, total);
  const style = {
    background: `linear-gradient(135deg, hsl(${h} 90% 42%) 0%, hsl(${(h + 25) % 360} 90% 52%) 55%, hsl(${(h + 45) % 360} 95% 62%) 100%)`,
  };
  return (
    <a className="card" style={style} href={site.url} target="_blank" rel="noopener noreferrer">
      <h2>{site.name}</h2>
      {site.description && <p>{site.description}</p>}
    </a>
  );
}
