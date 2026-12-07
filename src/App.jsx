import { useCallback, useEffect, useRef, useState } from "react";
import { sites, sections } from "./data/sites.js";
import Card from "./components/Card.jsx";
import InfoModal from "./components/InfoModal.jsx";
import TopNav from "./components/TopNav.jsx";

const validIds = new Set(["all", ...sections.map((s) => s.id)]);
const fromHash = () => {
  const id = window.location.hash.slice(1);
  return validIds.has(id) ? id : "all";
};

export default function App() {
  const [section, setSection] = useState(fromHash);
  const [active, setActive] = useState(null);
  const trigger = useRef(null);

  // Keep the section in the URL hash so it survives refresh and back/forward.
  useEffect(() => {
    const onHash = () => setSection(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const select = (id) => {
    window.location.hash = id;
    setSection(id);
  };

  const open = (site, button) => {
    trigger.current = button;
    setActive(site);
  };
  const close = useCallback(() => {
    setActive(null);
    trigger.current?.focus(); // return focus to the button that opened the popup
  }, []);

  const counts = { all: sites.length };
  sections.forEach((s) => (counts[s.id] = sites.filter((x) => x.section === s.id).length));

  // Colours are tied to a card's place in the full list, so filtering never recolours them.
  const visible = sites
    .map((site, index) => ({ site, index }))
    .filter(({ site }) => section === "all" || site.section === section);

  return (
    <>
      <TopNav sections={sections} counts={counts} active={section} onSelect={select} />
      <main className="page">
        <div className="grid">
          {visible.map(({ site, index }) => (
            <Card key={site.name} site={site} index={index} total={sites.length} onInfo={open} />
          ))}
        </div>
      </main>
      {active && <InfoModal site={active} onClose={close} />}
    </>
  );
}
