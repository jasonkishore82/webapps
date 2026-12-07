export default function Card({ site }) {
  return (
    <a className="card" href={site.url} target="_blank" rel="noopener noreferrer">
      <h2>{site.name}</h2>
      {site.description && <p>{site.description}</p>}
    </a>
  );
}
