import { useCallback, useRef, useState } from "react";
import { APP_NAME } from "./config.js";
import { sites } from "./data/sites.js";
import Card from "./components/Card.jsx";
import InfoModal from "./components/InfoModal.jsx";

export default function App() {
  const [active, setActive] = useState(null);
  const trigger = useRef(null);

  const open = (site, button) => {
    trigger.current = button;
    setActive(site);
  };
  const close = useCallback(() => {
    setActive(null);
    trigger.current?.focus(); // return focus to the button that opened the popup
  }, []);

  return (
    <main className="page">
      <h1 className="title">{APP_NAME}</h1>
      <div className="grid">
        {sites.map((site, i) => (
          <Card key={site.name} site={site} index={i} total={sites.length} onInfo={open} />
        ))}
      </div>
      {active && <InfoModal site={active} onClose={close} />}
    </main>
  );
}
