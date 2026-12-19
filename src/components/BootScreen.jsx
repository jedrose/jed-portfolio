import { useState, useEffect, useRef } from "react";
import { PF, MONO } from "../theme";
import { createAudioCtx, playBoot } from "../utils/audio";

const DURATION = 3200;

export default function BootScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone]         = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = createAudioCtx();
    const t = setTimeout(() => playBoot(audioRef.current), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = now => {
      const p = Math.min((now - start) / DURATION, 1);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onKey = e => { if (e.code === "Enter" || e.code === "Space") onDone(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  const filled = Math.floor(progress * 20);

  return (
    <div onClick={onDone} style={{ position:"fixed", inset:0, background:"#000",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"0 20px", cursor:"pointer", zIndex:100 }}>

      <div style={{ textAlign:"center", marginBottom:"3rem" }}>
        <div style={{ fontFamily:PF, fontSize:"clamp(20px,5vw,30px)", color:"#fff",
          letterSpacing:"0.06em", lineHeight:1.5, marginBottom:16 }}>
          JED ROSEMAN
        </div>
        <div style={{ fontFamily:MONO, fontSize:"clamp(11px,3vw,13px)", color:"#94a3b8",
          letterSpacing:"0.12em", lineHeight:1.9, maxWidth:560 }}>
          CLASS OF 2028 · UNIVERSITY OF MICHIGAN · ELECTRICAL ENGINEERING
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12, width:"100%" }}>
        <div style={{ fontFamily:PF, fontSize:10, color:"#64748b", letterSpacing:"0.12em" }}>
          LOADING...
        </div>
        <div style={{ width:"min(320px, 100%)", height:22, border:"2px solid #334155", borderRadius:2,
          padding:3, background:"#0a0a0a" }}>
          <div style={{ height:"100%", display:"flex", gap:2 }}>
            {Array.from({ length:20 }).map((_,i) => (
              <div key={i} style={{ flex:1, background:i<filled?"#38bdf8":"transparent",
                borderRadius:1, boxShadow:i<filled?"0 0 6px #38bdf888":"none" }} />
            ))}
          </div>
        </div>
        <div style={{ fontFamily:PF, fontSize:10, color:"#38bdf8", letterSpacing:"0.1em" }}>
          {Math.floor(progress * 100)}%
        </div>
      </div>

      {/* Always takes up space, so nothing jumps when loading finishes */}
      <div className={done ? "blink" : undefined} style={{ fontFamily:PF, fontSize:12, color:"#fbbf24",
        letterSpacing:"0.12em", marginTop:"2.5rem", visibility: done ? "visible" : "hidden" }}>
        PRESS START
      </div>

      <div style={{ marginTop:"1.75rem", textAlign:"center" }}>
        <div style={{ display:"inline-block", fontFamily:PF, fontSize:10, color:"#cbd5e1", letterSpacing:"0.1em",
          border:"1px solid #475569", borderRadius:4, padding:"12px 18px" }}>
          SKIP INTRO &gt;
        </div>
        <div style={{ fontFamily:MONO, fontSize:12, color:"#64748b", marginTop:12, letterSpacing:"0.08em" }}>
          TAP ANYWHERE OR PRESS ENTER
        </div>
      </div>
    </div>
  );
}
