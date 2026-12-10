import { useEffect, useRef } from "react";
import { C } from "../../theme";

// Full-screen photo viewer. `photos` is [{ src, alt }]; `index` is the one showing.
export default function Lightbox({ photos, index, onIndex, onClose }) {
  const closeRef = useRef(null);
  const photo = photos[index];
  const step = d => onIndex((index + d + photos.length) % photos.length);

  // Capture phase, so Escape closes the photo instead of the whole page
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  useEffect(() => { closeRef.current?.focus(); }, []);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <img src={photo.src} alt={photo.alt} onClick={e => e.stopPropagation()} />
      <div style={{ fontSize: 15, color: C.text, textAlign: "center" }}>{photo.alt}</div>
      <div className="lightbox-bar" onClick={e => e.stopPropagation()}>
        <button className="btn" onClick={() => step(-1)} aria-label="Previous photo">&lt;</button>
        <span className="meta" style={{ color: C.muted, minWidth: 56, textAlign: "center" }}>
          {index + 1} / {photos.length}
        </span>
        <button className="btn" onClick={() => step(1)} aria-label="Next photo">&gt;</button>
        <button className="btn" ref={closeRef} onClick={onClose}>CLOSE</button>
      </div>
    </div>
  );
}
