import NavBar from "./NavBar";

// Sticky section header: BACK is always first, section tabs always last.
export default function Header({ title, color, onClose, backLabel = "BACK", activeId, onNavigate }) {
  return (
    <header className="hdr" style={color ? { "--accent": color } : undefined}>
      <button className="btn btn-quiet" onClick={onClose} aria-label={`Back: ${backLabel.toLowerCase()}`}>
        &lt; {backLabel}
      </button>
      <span className="px px-lg hdr-title">{title}</span>
      {onNavigate && (
        <div className="hdr-nav">
          <NavBar activeId={activeId} onNavigate={onNavigate} />
        </div>
      )}
    </header>
  );
}
