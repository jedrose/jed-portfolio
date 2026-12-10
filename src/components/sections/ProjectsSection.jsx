import Header from "../shared/Header";
import Page from "../shared/Page";
import SectionLabel from "../shared/SectionLabel";
import ProjectDetail from "./ProjectDetail";
import { ALL_PROJECTS, DEEP_PROJECTS } from "../../data/content";
import { C } from "../../theme";

function ProjectCard({ item, color, onOpen }) {
  const deep = item.deepId ? DEEP_PROJECTS.find(d => d.id === item.deepId) : null;
  const isClickable = !!deep;
  const coverImg = deep?.coverImage || null;

  return (
    <div
      className={isClickable ? "card card-link" : "card"}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={isClickable ? `View project: ${item.title}` : undefined}
      onClick={isClickable ? () => onOpen(deep) : undefined}
      onKeyDown={isClickable ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(deep); } } : undefined}
      style={{ "--accent": color, overflow: "hidden", display: "flex", flexDirection: "column" }}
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
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: deep?.coverPosition || "center", opacity: 0.8 }}
            />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${C.card}cc 0%, transparent 60%)` }} />
          </>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "1.25rem 1.375rem", flex: 1, display: "flex", flexDirection: "column" }}>

        {/* Title row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8, gap: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>
            {item.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5, flexShrink: 0 }}>
            {item.status === "IN PROGRESS" && (
              <span className="tag" style={{ "--accent": C.amber, whiteSpace: "nowrap" }}>IN PROGRESS</span>
            )}
            <div className="meta" style={{ color: C.muted, whiteSpace: "nowrap" }}>{item.year}</div>
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.7, margin: "0 0 14px", flex: 1 }}>
          {item.desc}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: isClickable ? 16 : 0 }}>
          {item.tags.slice(0, 4).map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        {/* CTA */}
        {isClickable && (
          <div className="px" style={{ color }}>VIEW PROJECT &gt;</div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection({ color, onClose, onNavigate, openProjectId, onOpenProject }) {
  const openProject = openProjectId ? DEEP_PROJECTS.find(d => d.id === openProjectId) : null;

  // Clicking PROJECTS while inside a case study returns to the list
  const navigate = id => (id === "projects" ? onOpenProject(null) : onNavigate(id));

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
        <p style={{ fontSize: 15, color: C.muted, marginBottom: "3rem", lineHeight: 1.75 }}>
          A selection of what I have built and led. Cards marked View Project open a full case study.
        </p>

        {ALL_PROJECTS.map(group => (
          <div key={group.cat} style={{ marginBottom: "3rem" }}>
            <SectionLabel color={group.color}>{group.cat}</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "1rem" }}>
              {group.items.map(item => (
                <ProjectCard
                  key={item.title}
                  item={item}
                  color={group.color}
                  onOpen={deep => onOpenProject(deep.id)}
                />
              ))}
            </div>
          </div>
        ))}

      </div>
    </Page>
  );
}
