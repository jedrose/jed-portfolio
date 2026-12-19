import React from "react";
import Header from "../shared/Header";
import Page from "../shared/Page";
import SectionLabel from "../shared/SectionLabel";
import ScoreTally from "../shared/ScoreTally";
import Lightbox from "../shared/Lightbox";
import { HOBBIES, SKILLS, STATS, TOP_FILMS, TOP_ARTISTS, PITCH, CONTACT_LINKS } from "../../data/content";
import { C, SCORE_COLORS } from "../../theme";

const { card: CARD, border: BORDER, line: LINE, text: TEXT_PRIMARY, muted: TEXT_MUTED } = C;

const PHOTOS = [
  { src: "/photos/backpacking.jpg", alt: "Backpacking at Olympic National Park" },
  { src: "/photos/florence.jpg", alt: "Florence, Italy — Duomo" },
  { src: "/photos/camping.jpg", alt: "Hammock camping" },
  { src: "/photos/hackathon photo.jpg", alt: "Hackathon" },
  { src: "/photos/car.jpg", alt: "EVR autocross racing" },
  { src: "/photos/mdt group photo.jpg", alt: "Michigan Defense Technology" },
  { src: "/photos/michigan national chip.jpg", alt: "Michigan National Championship" },
  { src: "/photos/EVR pic.jpg", alt: "EVR" },
  { src: "/photos/first-pc-build.jpg", alt: "Building my first PC" },
];

export default function AboutSection({ color, onClose, onNavigate }) {
  const email    = CONTACT_LINKS.find(l => l.label === "EMAIL");
  const linkedin = CONTACT_LINKS.find(l => l.label === "LINKEDIN");

  // Gallery lightbox: which photo is open, and where to return focus on close
  const [photoIdx, setPhotoIdx] = React.useState(null);
  const thumbRefs = React.useRef([]);
  const closePhoto = () => {
    thumbRefs.current[photoIdx]?.focus();
    setPhotoIdx(null);
  };

  return (
    <Page color={color}>
      <Header title="ABOUT.EXE" onClose={onClose} activeId="about" onNavigate={onNavigate} />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem clamp(1rem, 5vw, 2.5rem) 5rem" }}>

        {/* Headshot hero */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "2.5rem" }}>
          <img
            src="/photos/headshot.jpg"
            alt="Jed Roseman"
            className="avatar"
            style={{ marginBottom: "1.5rem" }}
          />
          <div style={{ fontSize: 22, fontWeight: 700, color: TEXT_PRIMARY, letterSpacing: "-0.01em", marginBottom: 4 }}>Jed Roseman</div>
          <div style={{ fontSize: 13, color: TEXT_MUTED, fontWeight: 500 }}>Electrical Engineering · University of Michigan · Class of 2028</div>
          <p style={{ fontSize: 16, color: TEXT_PRIMARY, lineHeight: 1.6, maxWidth: 520, margin: "1.25rem 0 1.5rem", textAlign: "center" }}>
            {PITCH}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            <button className="btn btn-primary" onClick={() => onNavigate("resume")}>VIEW RESUME</button>
            <a className="btn" href={email.href}>EMAIL</a>
            <a className="btn" href={linkedin.href} target="_blank" rel="noreferrer">LINKEDIN</a>
          </div>
        </div>

        {/* Intro */}
        <div style={{ marginBottom: "3rem" }}>
          <SectionLabel>INTRO</SectionLabel>
          <p style={{ fontSize: 16, color: TEXT_PRIMARY, lineHeight: 1.85, margin: 0, fontWeight: 400 }}>
            Hey, I&#39;m Jed Roseman, a junior at the University of Michigan studying Electrical Engineering.
            I&#39;m passionate about deep tech, defense, and startups, and always looking to deepen my technical skillset.
            Whether I&#39;m running Michigan Defense Technology, building an autonomous warehouse robot, or leading
            a team that shipped a fintech deposit product for a bank, I&#39;m always taking ownership of teams and products across defense, finance, and emerging tech.
          </p>
          <p style={{ fontSize: 16, color: TEXT_MUTED, lineHeight: 1.85, margin: "1.25rem 0 0", fontWeight: 400 }}>
            My goal is to work on hard problems in national security, deep tech, and emerging industries, orchestrating
            the ideas, people, and execution that turn them into ventures. I care about ownership and getting things built, not just ideas.
          </p>
        </div>

        {/* Quick stats */}
        <div style={{ marginBottom: "3rem" }}>
          <SectionLabel>HIGH SCORES</SectionLabel>
          <ScoreTally rows={STATS} ranked colors={SCORE_COLORS} />
        </div>

        {/* Skills */}
        <div style={{ marginBottom: "3rem" }}>
          <SectionLabel>SKILLS</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {SKILLS.map(({ group, items }) => (
              <div key={group}>
                <div className="px" style={{ color: TEXT_MUTED, marginBottom: 10 }}>{group}</div>
                <div className="tags" style={{ fontSize: 15, lineHeight: 1.7, color: TEXT_PRIMARY }}>
                  {items.map(it => <span key={it}>{it}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Video */}
        <div style={{ marginBottom: "3rem" }}>
          <SectionLabel>FEATURED VIDEO</SectionLabel>
          <div style={{ overflow: "hidden", border: `2px solid ${LINE}`, aspectRatio: "16/9", background: CARD }}>
            <iframe
              width="100%" height="100%"
              src="https://www.youtube.com/embed/iLFml5LZlQs"
              title="Jed Roseman featured video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: "block" }}
            />
          </div>
          <p style={{ fontSize: 13, color: TEXT_MUTED, margin: "0.75rem 0 0", lineHeight: 1.6 }}>
            A backpacking trip through <span style={{ color: TEXT_PRIMARY, fontWeight: 500 }}>Olympic National Park</span> — hiking out to Shi Shi Beach, one of the most remote stretches of coastline in the Pacific Northwest.
          </p>
        </div>

        {/* Gallery */}
        <div style={{ marginBottom: "3rem" }}>
          <SectionLabel>GALLERY</SectionLabel>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "0.875rem" }}>
            {PHOTOS.map((p, i) => (
              <button
                key={p.src}
                className="thumb"
                ref={el => { thumbRefs.current[i] = el; }}
                onClick={() => setPhotoIdx(i)}
                aria-label={`Enlarge photo: ${p.alt}`}
              >
                <img src={p.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Hobbies, films and music in one place */}
        <div>
          <SectionLabel>OFF THE CLOCK</SectionLabel>

          <div className="tags" style={{ fontSize: 15, lineHeight: 1.7, color: TEXT_PRIMARY, marginBottom: "2rem" }}>
            {HOBBIES.map(h => <span key={h}>{h}</span>)}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
            <div className="px" style={{ color: TEXT_MUTED }}>RECENT WATCHES</div>
            <a
              className="meta"
              href="https://letterboxd.com/jedandmic/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}
            >
              Letterboxd ↗
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))", gap: "0.75rem", marginBottom: "2rem" }}>
            {TOP_FILMS.map((film) => (
              <FilmCard key={film.title} film={film} color={color} />
            ))}
          </div>

          <div className="px" style={{ color: TEXT_MUTED, marginBottom: 10 }}>CURRENT ROTATION</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(90px, 1fr))", gap: "0.75rem" }}>
            {TOP_ARTISTS.map((artist) => (
              <ArtistCard key={artist.name} artist={artist} color={color} />
            ))}
          </div>
        </div>
      </div>

      {photoIdx !== null && (
        <Lightbox photos={PHOTOS} index={photoIdx} onIndex={setPhotoIdx} onClose={closePhoto} />
      )}
    </Page>
  );
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
}


function FilmCard({ film, color }) {
  const [hovered, setHovered] = React.useState(false);
  const [imgError, setImgError] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden",
        aspectRatio: "2/3",
        boxShadow: hovered ? `0 0 0 2px ${color}, 6px 6px 0 0 ${color}55` : `0 0 0 2px ${LINE}`,
        background: "#0d1117",
      }}
    >
      {!imgError ? (
        <img
          src={film.poster}
          alt={film.title}
          onError={() => setImgError(true)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(135deg, #1a1f2e 0%, #21262d 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#8b949e", textAlign: "center", padding: "0 0.5rem" }}>{film.title}</span>
        </div>
      )}
      {/* gradient overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: hovered
          ? "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.15) 100%)"
          : "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)",
        transition: "background 0.22s ease-out",
      }} />
      {/* info */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0.875rem 0.75rem 0.8rem" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", lineHeight: 1.25, marginBottom: 3 }}>{film.title}</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)", marginBottom: 6, fontWeight: 500 }}>{film.year} · {film.director}</div>
        <div style={{ fontSize: 12, color: "#f59e0b", letterSpacing: 2, lineHeight: 1 }}>{renderStars(film.rating)}</div>
      </div>
    </div>
  );
}

function ArtistCard({ artist, color }) {
  const [hovered, setHovered] = React.useState(false);
  const [imgError, setImgError] = React.useState(!artist.image);

  const initials = artist.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", overflow: "hidden",
        aspectRatio: "1", cursor: "default",
        boxShadow: hovered ? `0 0 0 2px ${color}, 6px 6px 0 0 ${color}55` : `0 0 0 2px ${LINE}`,
      }}
    >
      {/* Background: real photo or gradient */}
      {!imgError ? (
        <img
          src={artist.image}
          alt={artist.name}
          onError={() => setImgError(true)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div style={{
          position: "absolute", inset: 0,
          background: artist.gradient,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: "rgba(255,255,255,0.15)", letterSpacing: 2, userSelect: "none" }}>{initials}</span>
        </div>
      )}
      {/* gradient overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)",
      }} />
      {/* info */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0.75rem 0.7rem 0.7rem" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", lineHeight: 1.25, marginBottom: 3 }}>{artist.name}</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.65)", fontFamily: "var(--font-mono)", lineHeight: 1.4 }}>{artist.genre}</div>
      </div>
    </div>
  );
}
