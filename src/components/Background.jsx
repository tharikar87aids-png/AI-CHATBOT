// ─── DGCT · Background ───────────────────────────────────────────────────────

import { GLYPHS } from "../constants";

export default function Background() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}>
      {/* Base gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background:
          "radial-gradient(ellipse 90% 70% at 15% 15%, rgba(0,35,55,0.95) 0%, transparent 55%)," +
          "radial-gradient(ellipse 70% 90% at 85% 85%, rgba(0,15,45,0.9)  0%, transparent 55%)," +
          "#040d1a",
      }} />

      {/* Animated orbs */}
      <div style={{ position:"absolute", width:900, height:900, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,212,255,0.065) 0%,transparent 65%)", top:"-320px", left:"-220px", animation:"orb1 20s ease-in-out infinite" }} />
      <div style={{ position:"absolute", width:750, height:750, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,255,170,0.05)  0%,transparent 65%)", bottom:"-220px", right:"-160px", animation:"orb2 25s ease-in-out infinite" }} />
      <div style={{ position:"absolute", width:550, height:550, borderRadius:"50%", background:"radial-gradient(circle,rgba(191,127,255,0.045) 0%,transparent 65%)", top:"38%", left:"42%", animation:"orb3 30s ease-in-out infinite" }} />

      {/* Line grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(rgba(0,212,255,0.022) 1px, transparent 1px)," +
          "linear-gradient(90deg, rgba(0,212,255,0.022) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(0,212,255,0.055) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      {/* Floating math glyphs */}
      {GLYPHS.map((g, i) => (
        <div
          key={i}
          style={{
            position:      "absolute",
            left:          `${g.x}%`,
            top:           `${g.y}%`,
            fontSize:      g.sz,
            color:         "#00d4ff",
            fontFamily:    "'Syne', sans-serif",
            fontWeight:    800,
            animation:     `floatG ${g.d}s ease-in-out infinite`,
            animationDelay:`${g.dl}s`,
            userSelect:    "none",
            pointerEvents: "none",
            letterSpacing: "-0.02em",
          }}
        >
          {g.s}
        </div>
      ))}

      {/* Scanline sweep */}
      <div style={{
        position:   "absolute",
        left: 0, right: 0,
        height:     2,
        background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.035), transparent)",
        animation:  "scan 10s linear infinite",
        animationDelay: "3s",
      }} />

      {/* Vignette */}
      <div style={{
        position:   "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, transparent 35%, rgba(4,13,26,0.72) 100%)",
      }} />
    </div>
  );
}
