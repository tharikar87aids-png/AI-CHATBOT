// ─── DGCT · TypingIndicator ──────────────────────────────────────────────────

export default function TypingIndicator() {
  return (
    <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:20 }}>
      {/* Bot avatar */}
      <div style={{
        width:32, height:32, flexShrink:0, borderRadius:10,
        background:"linear-gradient(135deg,#00d4ff,#00ffaa)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:15, boxShadow:"0 0 18px rgba(0,212,255,0.3)",
      }}>
        ⬡
      </div>

      {/* Dots */}
      <div style={{
        background:"rgba(255,255,255,0.04)",
        border:"1px solid rgba(255,255,255,0.07)",
        borderRadius:"16px 16px 16px 4px",
        padding:"14px 18px",
        display:"flex", gap:5, alignItems:"center",
      }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width:7, height:7, borderRadius:"50%",
              background:"#00d4ff",
              animation:"dotBounce 1.4s infinite",
              animationDelay:`${i * 0.18}s`,
              opacity:0.7,
            }}
          />
        ))}
      </div>
    </div>
  );
}
