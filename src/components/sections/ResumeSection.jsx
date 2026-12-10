import Header from "../shared/Header";
import Page from "../shared/Page";
import { RESUME_PDF_URL } from "../../data/content";
import { C, SANS } from "../../theme";

// Phone browsers don't render embedded PDFs reliably (iOS shows page 1 only,
// Android shows nothing), so small/touch screens get an open-in-viewer card instead.
const canEmbedPdf = () =>
  typeof window === "undefined" || !window.matchMedia("(max-width: 700px), (pointer: coarse)").matches;

export default function ResumeSection({ color, onClose, onNavigate }) {
  const embed = canEmbedPdf();
  return (
    <Page color={color}>
      <Header title="RESUME.EXE" onClose={onClose} activeId="resume" onNavigate={onNavigate} />

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "2.5rem clamp(1rem, 5vw, 2.5rem) 5rem" }}>

        {/* Title + subtitle */}
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: C.text, margin: "0 0 10px", letterSpacing: "-0.02em", fontFamily: SANS }}>
            My Resume
          </h1>
          <p style={{ fontSize: 14, color: C.muted, margin: 0, fontFamily: SANS }}>
            Click below to download or view full screen.
          </p>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginBottom: "2rem" }}>
          <a
            className="btn btn-primary"
            href={RESUME_PDF_URL}
            download="Jedidiah_Roseman_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            DOWNLOAD PDF
          </a>
          <a className="btn" href={RESUME_PDF_URL} target="_blank" rel="noreferrer">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            OPEN FULL SCREEN
          </a>
        </div>

        {/* Browser-frame PDF preview */}
        <div style={{
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: `0 4px 32px #00000055`,
        }}>
          {/* Browser chrome bar */}
          <div style={{
            background: C.bg,
            borderBottom: `1px solid ${C.border}`,
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <span className="meta" style={{ color: C.muted }}>
              Jedidiah Roseman - Resume 2026
            </span>
            <div style={{ display: "flex", gap: 7 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
            </div>
          </div>

          {/* PDF embed (desktop) or tap-to-open card (phones) */}
          {embed ? (
            <embed
              src={`${RESUME_PDF_URL}#toolbar=0&navpanes=0&scrollbar=0`}
              type="application/pdf"
              style={{
                width: "100%",
                height: 780,
                border: "none",
                display: "block",
              }}
            />
          ) : (
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
                padding: "3rem 1.5rem", background: C.card, textDecoration: "none", textAlign: "center",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                <line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>
              </svg>
              <span style={{ fontSize: 15, fontWeight: 600, color: C.text }}>Tap to open the PDF</span>
              <span style={{ fontSize: 13, color: C.muted }}>1 page · opens in your phone&apos;s PDF viewer</span>
            </a>
          )}
        </div>

      </div>
    </Page>
  );
}
