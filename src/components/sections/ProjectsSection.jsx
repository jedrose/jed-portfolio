import Header from "../shared/Header";
import Page from "../shared/Page";
import SectionLabel from "../shared/SectionLabel";
import ProjectDetail from "./ProjectDetail";
import { ALL_PROJECTS, DEEP_PROJECTS } from "../../data/content";
import { C } from "../../theme";

const findDeep = item => (item.deepId ? DEEP_PROJECTS.find(d => d.id === item.deepId) : null);

// Lead projects are pulled out of their category and shown large at the top
const FEATURED = ALL_PROJECTS.flatMap(group =>
  group.items.filter(item => item.featured).map(item => ({ item, color: group.color })));
const GROUPS = ALL_PROJECTS
  .map(group => ({ ...group, items: group.items.filter(item => !item.featured) }))
  .filter(group => group.items.length > 0);

// Makes a non-link element behave like a button for mouse and keyboard
const clickable = (label, onOpen) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": label,
  onClick: onOpen,
  onKeyDown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } },
});

function StatusAndYear({ item, align = "flex-end" }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: align, gap: "5px 10px" }}>
      {item.status === "IN PROGRESS" && (
        <span className="status">IN PROGRESS</span>
      )}
      <span className="meta" style={{ color: C.muted, whiteSpace: "nowrap" }}>{item.year}</span>
    </div>
  );
}

function FeaturedCard({ item, color, onOpen }) {
  const deep = findDeep(item);

  return (
    <div
      className="card card-link feat"
      style={{ "--accent": color }}
      {...clickable(`View project: ${item.title}`, () => onOpen(deep))}
    >
      <div className="feat-img">
        {deep.coverImage && (
          <img
            src={deep.coverImage}
            alt=""
            style={{
              objectFit: deep.cardFit, // "contain" keeps a wide cover whole on the card
              objectPosition: deep.cardFit ? "center" : deep.coverPosition || "center",
              transform: deep.coverZoom ? `scale(${deep.coverZoom})` : undefined,
            }}
          />
        )}
      </div>

      <div className="feat-body">
        <StatusAndYear item={item} align="flex-start" />
        <h3 style={{ fontSize: 22, fontWeight: 700, color: C.text, lineHeight: 1.3, letterSpacing: "-0.01em", margin: "12px 0 10px" }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 14.5, color: C.muted, lineHeight: 1.7, marginBottom: 16 }}>
          {item.desc}
        </p>
        <div className="tags" style={{ marginBottom: 20 }}>
          {item.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        {/* Decorative: the whole card is the button */}
        <span className="btn btn-primary" aria-hidden="true" style={{ marginTop: "auto" }}>VIEW PROJECT &gt;</span>
      </div>
    </div>
  );
}

function ProjectCard({ item, color, onOpen }) {
  const deep = findDeep(item);

  // No case study: a flat summary that doesn't pretend to be clickable
  if (!deep) {
    return (
      <div className="card card-flat" style={{ "--accent": color, padding: "1.125rem 1.25rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 10 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>{item.title}</h3>
          <div style={{ flexShrink: 0 }}><StatusAndYear item={item} /></div>
        </div>
        <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.7, marginBottom: 12 }}>{item.desc}</p>
        <div className="tags">
          {item.tags.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
        </div>
      </div>
    );
  }

  const coverImg = deep.coverImage || null;

  return (
    <div
      className="card card-link"
      style={{ "--accent": color, overflow: "hidden", display: "flex", flexDirection: "column" }}
      {...clickable(`View project: ${item.title}`, () => onOpen(deep))}
    >
      {/* Cover area */}
      <div style={{
        height: coverImg ? 120 : 8,
        background: coverImg ? "#010409" : `linear-gradient(135deg, ${color}55 0%, ${color}22 100%)`,
        borderBottom: `1px solid ${color}33`,
        position: "relative",
        flexShrink: 0,
        overflow: "hidden",
      }}>
        {coverImg && (
          <>
            <img
              src={coverImg}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: deep.coverPosition || "center", opacity: 0.8 }}
            />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${C.card}cc 0%, transparent 60%)` }} />
          </>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "1.25rem 1.375rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 10 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>{item.title}</h3>
          <div style={{ flexShrink: 0 }}><StatusAndYear item={item} /></div>
        </div>

        <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.7, margin: "0 0 14px", flex: 1 }}>
          {item.desc}
        </p>

        <div className="tags" style={{ marginBottom: 16 }}>
          {item.tags.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        <div className="px" style={{ color }}>VIEW PROJECT &gt;</div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ color, onClose, onNavigate, openProjectId, onOpenProject }) {
  const openProject = openProjectId ? DEEP_PROJECTS.find(d => d.id === openProjectId) : null;

  // Clicking PROJECTS while inside a case study returns to the list
  const navigate = id => (id === "projects" ? onOpenProject(null) : onNavigate(id));
  const open = deep => onOpenProject(deep.id);

  if (openProject) {
    return (
      <ProjectDetail
        key={openProject.id}
        project={openProject}
        onBack={() => onOpenProject(null)}
        onNavigate={navigate}
      />
    );
  }

  return (
    <Page color={color}>
      <Header title="PROJECTS.EXE" onClose={onClose} activeId="projects" onNavigate={navigate} />
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "2.5rem clamp(1rem, 5vw, 2.5rem) 5rem" }}>
        <p style={{ fontSize: 15, color: C.muted, marginBottom: "2.5rem", lineHeight: 1.75 }}>
          What I have built and led, starting with what I am building right now. Cards marked View Project open a full case study.
        </p>

        {FEATURED.length > 0 && (
          <div style={{ marginBottom: "3.5rem" }}>
            <SectionLabel>NOW BUILDING</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {FEATURED.map(({ item, color: c }) => (
                <FeaturedCard key={item.title} item={item} color={c} onOpen={open} />
              ))}
            </div>
          </div>
        )}

        {GROUPS.map(group => (
          <div key={group.cat} style={{ marginBottom: "3rem" }}>
            <SectionLabel color={group.color}>{group.cat}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "1rem" }}>
              {group.items.map(item => (
                <ProjectCard key={item.title} item={item} color={group.color} onOpen={open} />
              ))}
            </div>
          </div>
        ))}

      </div>
    </Page>
  );
}
