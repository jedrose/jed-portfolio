import { CABINETS } from "../../data/content";

export default function NavBar({ activeId, onNavigate, floating }) {
  return (
    <nav aria-label="Sections" className={floating ? "navbar navbar--floating" : "navbar"}>
      {CABINETS.map(cab => (
        <button
          key={cab.id}
          className="nav-tab"
          style={{ "--tab": cab.color }}
          onClick={() => onNavigate(cab.id)}
          aria-current={cab.id === activeId ? "page" : undefined}
        >
          {cab.label}
        </button>
      ))}
    </nav>
  );
}
