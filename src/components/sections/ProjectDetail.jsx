import { useState } from "react";
import Header from "../shared/Header";
import Page from "../shared/Page";
import SectionLabel from "../shared/SectionLabel";
import ScoreTally from "../shared/ScoreTally";
import { C } from "../../theme";

const { bg: DARK, card: CARD, border: BORDER, text: TEXT_PRIMARY, muted: TEXT_MUTED } = C;

// A project page comes in two formats, chosen by which fields the project has:
//   lean    — `intro`, `stats`, and sections with a `takeaway`. One intro, a numbers strip,
//             and each section shows its one-line takeaway with the detail folded away.
//   classic — `blurb`, `context`, `impact`, and sections shown in full.
// A section body is a string, or an array of paragraphs.
const paragraphs = body => [].concat(body || []);

export default function ProjectDetail({ project, onBack, onNavigate }) {
  const c = project.coverColor;
  const foldable = project.sections.map((s, i) => (s.takeaway ? i : null)).filter(i => i !== null);
  const [open, setOpen] = useState(() => new Set());
  const allOpen = foldable.length > 0 && foldable.every(i => open.has(i));

  const toggle = i => setOpen(prev => {
    const next = new Set(prev);
    if (next.has(i)) next.delete(i); else next.add(i);
    return next;
  });

  return (
    <Page color={c} z={60}>
      <Header title="PROJECT.EXE" onClose={onBack} backLabel="PROJECTS" activeId="projects" onNavigate={onNavigate} />

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 clamp(1rem, 5vw, 2.5rem) 5rem" }}>

        {/* Hero cover image */}
        <div style={{ position: "relative", height: 260, overflow: "hidden", marginBottom: "2.5rem" }}>
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={`Cover image: ${project.title}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: project.coverPosition || "center", display: "block" }}
            />
          ) : (
            <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${c}66 0%, ${c}22 60%, ${DARK} 100%)` }} />
          )}
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(to top, ${DARK} 0%, ${DARK}88 40%, transparent 100%)`,
          }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, padding: "1.5rem 2rem" }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: TEXT_PRIMARY, lineHeight: 1.3, letterSpacing: "-0.01em" }}>
              {project.title}
            </h1>
          </div>
        </div>

        {/* Subtitle + opening paragraph */}
        <div className="meta" style={{ fontSize: 13, color: c, marginBottom: 12 }}>
          {project.subtitle}
        </div>
        {project.intro ? (
          <p style={{ fontSize: 17, color: TEXT_PRIMARY, lineHeight: 1.7, margin: "0 0 1.5rem" }}>
            {project.intro}
          </p>
        ) : project.blurb && (
          <p style={{ fontSize: 15, color: TEXT_PRIMARY, lineHeight: 1.85, margin: "0 0 2rem", opacity: 0.85 }}>
            {project.blurb}
          </p>
        )}

        {/* Tags */}
        <div className="tags" style={{ marginBottom: "2rem" }}>
          {project.tags.map(t => <span key={t} className="tag" style={{ fontSize: 13 }}>{t}</span>)}
        </div>

        {/* Live site link - only shown when project has one */}
        {project.siteUrl && (
          <div style={{ marginBottom: "2rem" }}>
            <a className="btn btn-primary" href={project.siteUrl} target="_blank" rel="noreferrer">
              {project.siteLabel || "VISIT SITE"} &gt;
            </a>
          </div>
        )}

        {/* GitHub link - only shown when project has one */}
        {project.githubUrl && (
          <div style={{ marginBottom: "2rem" }}>
            <a className="btn" href={project.githubUrl} target="_blank" rel="noreferrer">
              <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
              VIEW CODE ON GITHUB
            </a>
          </div>
        )}

        {/* Headline numbers (lean format) */}
        {project.stats?.length > 0 && (
          <div style={{ marginBottom: "2.75rem" }}>
            <ScoreTally rows={project.stats} />
          </div>
        )}

        {/* Context (classic format) */}
        {!project.intro && project.context && (
          <div style={{ marginBottom: "2rem" }}>
            <SectionLabel color={c}>CONTEXT</SectionLabel>
            <p style={{ fontSize: 15, color: TEXT_MUTED, lineHeight: 1.85, margin: 0 }}>{project.context}</p>
          </div>
        )}

        {/* Tech stack - only shown when project has one */}
        {project.techStack?.length > 0 && (
          <div style={{ marginBottom: "2rem" }}>
            <SectionLabel color={c}>TECH STACK</SectionLabel>
            <div className="tags" style={{ fontSize: 15, lineHeight: 1.7, color: TEXT_PRIMARY }}>
              {project.techStack.map(t => <span key={t}>{t}</span>)}
            </div>
          </div>
        )}

        {/* Core impact (classic format) */}
        {!project.stats && project.impact?.length > 0 && (
          <div style={{ marginBottom: "2rem" }}>
            <SectionLabel color={c}>CORE IMPACT</SectionLabel>
            <ul className="plus-list">
              {project.impact.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}

        {/* The story, with one control to open every folded section */}
        {foldable.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "0.5rem" }}>
            <SectionLabel color={c} style={{ flex: 1, marginBottom: 0 }}>THE BUILD</SectionLabel>
            <button
              className="btn btn-quiet"
              onClick={() => setOpen(allOpen ? new Set() : new Set(foldable))}
            >
              {allOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
            </button>
          </div>
        )}

        {project.sections.map((s, i) => (
          s.takeaway ? (
            <FoldSection
              key={i}
              number={foldable.indexOf(i) + 1}
              section={s}
              project={project}
              color={c}
              open={open.has(i)}
              onToggle={() => toggle(i)}
            />
          ) : (
            <div key={i} style={{ marginBottom: "2rem" }}>
              <SectionLabel color={c}>{s.heading.toUpperCase()}</SectionLabel>
              {paragraphs(s.body).map((p, pi) => (
                <p key={pi} style={{ fontSize: 15, color: TEXT_MUTED, lineHeight: 1.85, margin: "0 0 1.25rem" }}>{p}</p>
              ))}
              <SectionMedia section={s} project={project} color={c} />
              <SectionCode code={s.code} />
            </div>
          )
        ))}

        {/* Client quote */}
        {project.clientQuote && (
          <figure className="dialog">
            <figcaption className="dialog-name px">{project.clientQuote.author}</figcaption>
            <blockquote>"{project.clientQuote.text}"</blockquote>
            <div className="dialog-role meta">{project.clientQuote.role}</div>
            <span className="dialog-next blink" aria-hidden="true">▼</span>
          </figure>
        )}

      </div>
    </Page>
  );
}

// Lean-format section: the heading and one-line takeaway are always visible, pictures stay
// in view, and the full write-up opens on click.
function FoldSection({ number, section: s, project, color, open, onToggle }) {
  const hasDetail = paragraphs(s.body).length > 0 || !!s.code;
  const id = `fold-${number}`;

  return (
    <section className="fold">
      <button
        className="fold-head"
        onClick={hasDetail ? onToggle : undefined}
        aria-expanded={hasDetail ? open : undefined}
        aria-controls={hasDetail ? id : undefined}
      >
        <span className="fold-num" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span className="fold-title">{s.heading}</span>
          <span className="fold-takeaway">{s.takeaway}</span>
        </span>
        {hasDetail && <span className="fold-toggle meta" style={{ color }}>{open ? "Hide −" : "Details +"}</span>}
      </button>

      <div className="fold-indent">
        <SectionMedia section={s} project={project} color={color} />
        {open && (
          <div id={id} style={{ paddingBottom: "0.5rem" }}>
            {paragraphs(s.body).map((p, pi) => (
              <p key={pi} style={{ fontSize: 15, color: TEXT_MUTED, lineHeight: 1.8, margin: "0 0 1rem" }}>{p}</p>
            ))}
            <SectionCode code={s.code} />
          </div>
        )}
      </div>
    </section>
  );
}

// Images, videos and the live demo attached to a section
function SectionMedia({ section: s, project, color: c }) {
  return (
    <>
      {s.images && s.images.length > 0 && (
        <div style={{
          display: "grid",
          gridTemplateColumns: s.images.length === 1 ? "1fr" : `repeat(auto-fit, minmax(min(100%, ${s.imageMin || 260}px), 1fr))`,
          gap: "0.875rem",
          marginBottom: "1.25rem",
        }}>
          {s.images.map(imgIdx => {
            const img = project.images[imgIdx];
            if (img.fullWidth) {
              return (
                <img
                  key={imgIdx}
                  src={img.src}
                  alt=""
                  style={{ width: "100%", display: "block" }}
                />
              );
            }
            const isPaired = s.images.length > 1;
            return (
              <div key={imgIdx} style={{
                border: `1px solid ${BORDER}`,
                overflow: "hidden",
                // Side-by-side images share a fixed-height box, or the section's own
                // `imageAspect` (e.g. "4 / 3") when the default leaves empty bands.
                // `imageMin` narrows the columns (phone screenshots fit four across)
                height: isPaired ? (s.imageAspect ? "auto" : "clamp(240px, 50vw, 380px)") : (img.contain ? "auto" : 220),
                aspectRatio: isPaired ? s.imageAspect : undefined,
                minHeight: !isPaired && img.contain ? 180 : undefined,
                background: DARK,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <img
                  src={img.src}
                  alt=""
                  style={{
                    width: "100%",
                    height: isPaired ? "100%" : (img.contain ? "auto" : "100%"),
                    objectFit: img.contain ? "contain" : "cover",
                    objectPosition: "center",
                    display: "block",
                  }}
                />
              </div>
            );
          })}
        </div>
      )}

      {s.videos && s.videos.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "1.25rem" }}>
          {s.videos.map((v, vi) => (
            <div key={vi} style={{ overflow: "hidden", border: `1px solid ${BORDER}`, background: "#000" }}>
              {v.label && (
                <div style={{ padding: "8px 14px", background: CARD, borderBottom: `1px solid ${BORDER}` }}>
                  <span className="meta" style={{ color: c, fontWeight: 700 }}>{v.label}</span>
                </div>
              )}
              <video
                controls
                playsInline
                style={{ width: "100%", display: "block", maxHeight: 420, background: "#000" }}
              >
                <source src={v.src} type={v.type || "video/mp4"} />
              </video>
            </div>
          ))}
        </div>
      )}

      {s.liveDemo && project.liveDemo && (
        <div style={{ marginBottom: "1.25rem" }}>
          <div className="px" style={{ color: c, marginBottom: 12 }}>
            &gt; TRY IT LIVE
          </div>
          <div className="screen">
            <div className="screen-bar">
              <span className="px">{project.liveDemo.label}</span>
              <span className="status">LIVE</span>
            </div>
            <iframe
              src={project.liveDemo.src}
              title={project.liveDemo.title}
              style={{ width: "100%", height: 600, border: "none", display: "block", background: "#fff" }}
              allow="autoplay"
            />
          </div>
          <div style={{ fontSize: 11, color: TEXT_MUTED, marginTop: 8, textAlign: "center" }}>
            Fully interactive — click through the onboarding and dashboard.
          </div>
        </div>
      )}
    </>
  );
}

function SectionCode({ code }) {
  if (!code) return null;
  return (
    <div className="code-block">
      <pre>{code}</pre>
    </div>
  );
}
