// ─── DGCT · Flashcards ───────────────────────────────────────────────────────

import { useState } from "react";

export default function Flashcards({ data }) {
  const [idx,  setIdx]  = useState(0);
  const [flip, setFlip] = useState(false);

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)", fontFamily:"'DM Mono',monospace" }}>
          {idx + 1} / {data.length} cards
        </span>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.2)" }}>tap to flip</span>
      </div>

      {/* Card */}
      <div
        onClick={() => setFlip((f) => !f)}
        style={{
          minHeight:110, borderRadius:14, padding:"22px 18px",
          cursor:"pointer",
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center", textAlign:"center",
          background: flip
            ? "linear-gradient(135deg,rgba(0,212,255,0.08),rgba(0,255,170,0.05))"
            : "linear-gradient(135deg,rgba(191,127,255,0.08),rgba(0,212,255,0.05))",
          border:`1px solid ${flip ? "rgba(0,255,170,0.18)" : "rgba(191,127,255,0.18)"}`,
          transition:"all 0.4s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div style={{
          fontSize:10, fontFamily:"'DM Mono',monospace", letterSpacing:2,
          textTransform:"uppercase", color:flip?"#00ffaa":"#bf7fff",
          marginBottom:10, opacity:0.7,
        }}>
          {flip ? "✓ answer" : "◆ term"}
        </div>
        <div style={{ color:"rgba(255,255,255,0.85)", fontSize:15, fontWeight:600, lineHeight:1.55, fontFamily:"'Figtree',sans-serif" }}>
          {flip ? data[idx].back : data[idx].front}
        </div>
      </div>

      {/* Nav buttons */}
      <div style={{ display:"flex", gap:8, marginTop:10 }}>
        {[
          ["← PREV", idx === 0,              () => { setIdx((i) => i - 1); setFlip(false); }],
          ["NEXT →", idx === data.length - 1, () => { setIdx((i) => i + 1); setFlip(false); }],
        ].map(([label, disabled, fn], i) => (
          <button
            key={i}
            onClick={fn}
            disabled={disabled}
            style={{
              flex:1, padding:"9px", borderRadius:10,
              border:"1px solid rgba(255,255,255,0.07)",
              background:"rgba(255,255,255,0.03)",
              color: disabled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.5)",
              cursor: disabled ? "not-allowed" : "pointer",
              fontSize:11, fontFamily:"'DM Mono',monospace",
              letterSpacing:"0.05em", transition:"all 0.2s",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
