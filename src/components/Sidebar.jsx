// ─── DGCT · Sidebar ──────────────────────────────────────────────────────────

import { SUBJECTS } from "../constants";

export default function Sidebar({ open, subject, onSubjectChange, messageCount }) {
  return (
    <div style={{
      width:      open ? 238 : 0,
      minWidth:   open ? 238 : 0,
      transition: "all 0.38s cubic-bezier(0.4,0,0.2,1)",
      overflow:   "hidden",
      flexShrink: 0,
      borderRight:"1px solid rgba(0,212,255,0.07)",
      background: "rgba(4,13,26,0.65)",
      backdropFilter: "blur(28px)",
      display:    "flex",
      flexDirection: "column",
    }}>
      <div style={{ width:238, padding:"26px 18px 18px", display:"flex", flexDirection:"column", height:"100%", overflow:"hidden" }}>

        {/* ── Logo ── */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:30 }}>
          <div style={{
            width:36, height:36, borderRadius:10,
            background: "linear-gradient(135deg,#00d4ff,#00ffaa)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:17, fontWeight:800, fontFamily:"'Syne',sans-serif", color:"#040d1a",
            animation:"glowPulse 3.5s ease-in-out infinite",
            boxShadow:"0 0 22px rgba(0,212,255,0.28)", flexShrink:0,
          }}>⬡</div>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:15.5, color:"#fff", letterSpacing:"-0.02em", lineHeight:1.1 }}>DGCT</div>
            <div style={{ fontFamily:"'DM Mono',monospace", fontSize:9.5, color:"rgba(0,212,255,0.65)", letterSpacing:3.5, lineHeight:1.5 }}>ACADEMY</div>
          </div>
        </div>

        {/* ── Subject Filters ── */}
        <div style={{ marginBottom:22 }}>
          <div style={{ fontSize:9.5, fontFamily:"'DM Mono',monospace", color:"rgba(255,255,255,0.18)", letterSpacing:2.5, marginBottom:8 }}>
            SUBJECT FOCUS
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
            {SUBJECTS.map((s) => {
              const active = subject === s.label;
              return (
                <button
                  key={s.label}
                  className="dgct-subject"
                  onClick={() => onSubjectChange(active ? null : s.label)}
                  style={{
                    display:"flex", alignItems:"center", gap:10,
                    padding:"8px 12px", borderRadius:9,
                    background: active ? "rgba(0,212,255,0.06)" : "transparent",
                    border: `1px solid ${active ? "rgba(0,212,255,0.22)" : "transparent"}`,
                    cursor:"pointer", transition:"all 0.2s",
                    textAlign:"left", width:"100%",
                  }}
                >
                  <span style={{ fontSize:13, width:18, textAlign:"center", fontFamily:"'DM Mono',monospace", color:s.color, flexShrink:0 }}>
                    {s.icon}
                  </span>
                  <span
                    className="dgct-subject-label"
                    style={{
                      fontSize: 11.5,
                      color: active ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)",
                      fontWeight: active ? 600 : 400,
                      fontFamily:"'Figtree',sans-serif",
                      transition:"color 0.2s",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      flex: 1,
                    }}
                  >
                    {s.label}
                  </span>
                  {active && (
                    <span style={{ marginLeft:"auto", width:5, height:5, borderRadius:"50%", background:"#00d4ff", boxShadow:"0 0 6px #00d4ff", flexShrink:0 }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Session Stats ── */}
        <div style={{ background:"rgba(0,212,255,0.035)", border:"1px solid rgba(0,212,255,0.09)", borderRadius:12, padding:"13px 14px" }}>
          <div style={{ fontSize:9.5, fontFamily:"'DM Mono',monospace", color:"rgba(0,212,255,0.45)", letterSpacing:2.5, marginBottom:10 }}>SESSION</div>
          {[
            ["Messages", messageCount],
            ["Focus",    subject || "All topics"],
          ].map(([k, v]) => (
            <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:11.5, color:"rgba(255,255,255,0.28)", fontFamily:"'DM Mono',monospace" }}>{k}</span>
              <span style={{ fontSize:11.5, color:"rgba(255,255,255,0.65)", fontFamily:"'DM Mono',monospace", fontWeight:500 }}>{v}</span>
            </div>
          ))}
        </div>

        {/* ── Footer Nav ── */}
        <div style={{ marginTop:"auto", paddingTop:18, borderTop:"1px solid rgba(255,255,255,0.04)" }}>
          {["Documentation", "API Reference", "Changelog"].map((n) => (
            <div key={n} className="dgct-nav" style={{ color:"rgba(255,255,255,0.28)", fontSize:12.5, fontFamily:"'DM Mono',monospace", letterSpacing:"0.03em", cursor:"pointer", transition:"color 0.2s", padding:"5px 0" }}>
              {n}
            </div>
          ))}
          <div style={{ marginTop:14, display:"flex", alignItems:"center", gap:7 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:"#00ffaa", animation:"dot 2.5s infinite", boxShadow:"0 0 7px #00ffaa" }} />
            <span style={{ fontSize:10.5, color:"rgba(0,255,170,0.55)", fontFamily:"'DM Mono',monospace", letterSpacing:"0.04em" }}>
              All systems operational
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
