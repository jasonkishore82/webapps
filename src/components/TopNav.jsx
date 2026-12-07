import { APP_NAME } from "../config.js";
import ThemeToggle from "./ThemeToggle.jsx";

export default function TopNav({ sections, counts, active, onSelect, dark, onToggleTheme }) {
  const items = [{ id: "all", label: "All" }, ...sections];
  return (
    <header className="topnav">
      <div className="topnav-inner">
        <a className="brand" href="#all" onClick={() => onSelect("all")}>
          {APP_NAME}
        </a>
        <nav aria-label="Sections">
          <ul className="tabs">
            {items.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className="tab"
                  aria-current={active === s.id ? "page" : undefined}
                  onClick={() => onSelect(s.id)}
                >
                  {s.label}
                  <span className="tab-count">{counts[s.id]}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle dark={dark} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
