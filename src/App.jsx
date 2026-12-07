import { APP_NAME } from "./config.js";
import { sites } from "./data/sites.js";
import Card from "./components/Card.jsx";

export default function App() {
  return (
    <main className="page">
      <h1 className="title">{APP_NAME}</h1>
      <div className="grid">
        {sites.map((site, i) => (
          <Card key={site.name} site={site} index={i} total={sites.length} />
        ))}
      </div>
    </main>
  );
}
