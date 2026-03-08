// ─── DGCT · Topbar ───────────────────────────────────────────────────────────

export default function Topbar({ sideOpen, onToggleSide, subject }) {
  return (
    <div style={{
      flexShrink: 0,
      height:     58,
      padding:    "0 22px",
      display:    "flex",
      alignItems: "center",
      justifyContent: "space-between",
      borderBottom:   "1px solid rgba(0,212,255,0.07)",
      backdropFilter: "blur(20px)",
      background:     "rgba(4,13,26,0.45)",
    }}>
      {/* Left */}
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <button
          onClick={onToggleSide}
          style={{
            background:  "transparent",
            border:      "1px solid rgba(255,255,255,0.07)",
            borderRadius: 8,
            width: 32, height: 32,
            cursor:  "pointer",
            color:   "rgba(255,255,255,0.35)",
            fontSize: 13,
            display: "flex", alignItems:"center", justifyContent:"center",
            transition: "all 0.2s",
          }}
        >
          {sideOpen ? "◁" : "▷"}
        </button>

        <div style={{ width:1, height:16, background:"rgba(255,255,255,0.06)" }} />

        <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14.5, color:"rgba(255,255,255,0.65)", letterSpacing:"-0.01em", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:220 }}>
          {subject ? `${subject} Tutor` : "DGCT Chat"}
        </span>

        {subject && (
          <span style={{
            padding: "2px 10px", borderRadius:20, flexShrink: 0,
            background: "rgba(0,212,255,0.07)",
            border: "1px solid rgba(0,212,255,0.18)",
            fontSize: 10, color:"#00d4ff",
            fontFamily:"'DM Mono',monospace", letterSpacing:"0.05em",
            maxWidth: 160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
          }}>
            {subject.toUpperCase()}
          </span>
        )}
      </div>

      {/* Right */}
      <div style={{ display:"flex", alignItems:"center", gap:14 }}>
        <span style={{ fontSize:11.5, color:"rgba(255,255,255,0.2)", fontFamily:"'DM Mono',monospace" }}>
          v2.4.1
        </span>
        <div style={{
          display:"flex", alignItems:"center", gap:6,
          padding:"4px 12px", borderRadius:20,
          background:"rgba(0,255,170,0.045)",
          border:"1px solid rgba(0,255,170,0.14)",
        }}>
          <div style={{ width:5.5, height:5.5, borderRadius:"50%", background:"#00ffaa", animation:"dot 2.5s infinite", boxShadow:"0 0 6px #00ffaa" }} />
          <span style={{ fontSize:10.5, color:"rgba(0,255,170,0.6)", fontFamily:"'DM Mono',monospace", letterSpacing:"0.06em" }}>
            LIVE
          </span>
        </div>
      </div>
    </div>
  );
}
