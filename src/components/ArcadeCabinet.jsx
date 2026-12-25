import { useState, useEffect } from "react";
import { PF } from "../theme";

const ICONS = {
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
    </>
  ),
  projects: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6M13.5 4l-3 16" />,
  resume: (
    <>
      <path d="M14 2H6v20h12V6z" />
      <path d="M14 2v4h4M9 12h6M9 16h6" />
    </>
  ),
  contact: (
    <>
      <rect x="2" y="5" width="20" height="14" />
      <path d="M2 6l10 7 10-7" />
    </>
  ),
};

// A dark cabinet lit by its own screen. Fixed 200px wide; scale it from outside.
export default function ArcadeCabinet({ cab, near, onEnter }) {
  const [flicker, setFlicker] = useState(1);
  const c = cab.color;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set();
    const later = (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
    };
    const doFlicker = () => {
      setFlicker(0.7);
      later(() => setFlicker(1), 80);
      later(() => setFlicker(0.85), 160);
      later(() => setFlicker(1), 220);
      later(doFlicker, 3000 + Math.random() * 4000);
    };
    later(doFlicker, Math.random() * 3000);
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div onClick={onEnter}
      style={{ width:200, display:"flex", flexDirection:"column", alignItems:"center",
        cursor:"pointer",
        transform: near ? "scale(1.06)" : "scale(1)",
        transition: "transform 0.2s, filter 0.2s",
        filter: near ? `drop-shadow(0 0 22px ${c}77)` : `drop-shadow(0 0 10px ${c}22)` }}>

      {/* Lit marquee */}
      <div style={{ width:184, height:24, background: near ? c : `${c}cc`,
        borderRadius:"8px 8px 0 0",
        boxShadow:`0 0 16px ${c}66, inset 0 -6px 10px rgba(0,0,0,0.18)`,
        display:"flex", alignItems:"center", justifyContent:"center" }}>
        <span style={{ fontFamily:PF, fontSize:8, color:"#0d1117", letterSpacing:"0.08em" }}>
          {cab.marquee}
        </span>
      </div>

      {/* Main body */}
      <div style={{ width:190, background:"linear-gradient(#1c232d,#11161d)",
        borderStyle:"solid", borderWidth:"0 2px 2px", borderColor: near ? c : `${c}55`,
        display:"flex", flexDirection:"column", alignItems:"center", padding:"10px 10px 0" }}>

        {/* Screen bezel */}
        <div style={{ width:"100%", background:"#05080c", borderRadius:6, padding:6,
          border:`3px solid ${near ? `${c}99` : "#2a323d"}`, marginBottom:8 }}>
          {/* Screen */}
          <div style={{ background:`radial-gradient(circle at 50% 42%, ${c}38, #070b11 78%)`,
            boxShadow:`inset 0 0 26px ${c}33`,
            borderRadius:4, height:110,
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
            gap:10, position:"relative", overflow:"hidden", opacity:flicker }}>
            {/* Scanlines */}
            <div style={{ position:"absolute", inset:0,
              backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,0,0,0.28) 3px,rgba(0,0,0,0.28) 4px)",
              pointerEvents:"none", zIndex:2 }} />
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2"
              strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true"
              style={{ filter:`drop-shadow(0 0 6px ${c})` }}>
              {ICONS[cab.id]}
            </svg>
            <div style={{ fontFamily:PF, fontSize:10, color:c, letterSpacing:"0.08em",
              textShadow:`0 0 10px ${c}` }}>
              {cab.label}
            </div>
            {near && (
              <div className="blink" style={{ fontFamily:PF, fontSize:8, color:"#e6edf3", letterSpacing:"0.06em" }}>
                PRESS ENTER
              </div>
            )}
          </div>
        </div>

        {/* Control panel */}
        <div style={{ width:"100%", background:"#0c1016", borderRadius:"0 0 4px 4px",
          padding:"8px 12px", display:"flex", alignItems:"center", justifyContent:"space-between",
          borderTop:`2px solid ${c}55` }}>
          <div style={{ width:26, height:26, borderRadius:"50%", background:"#3b4654",
            border:"3px solid #596779", boxShadow:"0 2px 4px rgba(0,0,0,0.5)" }} />
          <div style={{ display:"flex", gap:6 }}>
            {[c,"#f87171","#fbbf24"].map((b,i) => (
              <div key={i} style={{ width:14, height:14, borderRadius:"50%", background:b,
                boxShadow:`0 2px 4px rgba(0,0,0,0.5), 0 0 8px ${b}88` }} />
            ))}
          </div>
        </div>
      </div>

      {/* Base */}
      <div style={{ width:200, height:18, background:"#0a0e13",
        borderStyle:"solid", borderWidth:"0 2px 2px", borderColor: near ? `${c}66` : "#1c232c",
        borderRadius:"0 0 6px 6px" }} />

      {/* Screen light pooling on the floor */}
      <div style={{ width:230, height:30, marginTop:-4,
        background:`radial-gradient(ellipse at center, ${c}${near ? "55" : "33"} 0%, transparent 70%)`,
        pointerEvents:"none" }} />
    </div>
  );
}
