// ─── DGCT · Quiz ─────────────────────────────────────────────────────────────

import { useState } from "react";

export default function Quiz({ data }) {
  const [cur,      setCur]      = useState(0);
  const [sel,      setSel]      = useState(null);
  const [score,    setScore]    = useState(0);
  const [done,     setDone]     = useState(false);
  const [revealed, setRevealed] = useState(false);

  const q = data[cur];

  const pick = (opt) => {
    if (revealed) return;
    setSel(opt);
    setRevealed(true);
    if (opt[0] === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (cur + 1 >= data.length) {
      setDone(true);
    } else {
      setCur((c) => c + 1);
      setSel(null);
      setRevealed(false);
    }
  };

  /* ── Results screen ── */
  if (done) {
    return (
      <div style={{ textAlign:"center", padding:"20px 0" }}>
        <div style={{ fontSize:44, marginBottom:8 }}>
          {score === data.length ? "🏆" : score >= data.length * 0.5 ? "🎯" : "📖"}
        </div>
        <div style={{
          fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800,
          background:"linear-gradient(135deg,#00d4ff,#00ffaa)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
        }}>
          {score}/{data.length}
        </div>
        <div style={{ color:"rgba(255,255,255,0.4)", fontSize:13, marginTop:4 }}>
          {score === data.length ? "Flawless performance!" : "Keep practicing — you'll get there!"}
        </div>
      </div>
    );
  }

  /* ── Question screen ── */
  return (
    <div>
      {/* Progress bar */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <div style={{ display:"flex", gap:4 }}>
          {data.map((_, i) => (
            <div
              key={i}
              style={{
                width:  i === cur ? 20 : 6,
                height: 6,
                borderRadius: 3,
                transition: "width 0.3s",
                background:
                  i < cur   ? "#00ffaa" :
                  i === cur ? "linear-gradient(90deg,#00d4ff,#00ffaa)" :
                              "rgba(255,255,255,0.08)",
                backgroundImage:
                  i === cur ? "linear-gradient(90deg,#00d4ff,#00ffaa)" : "none",
              }}
            />
          ))}
        </div>
        <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)", fontFamily:"'DM Mono',monospace" }}>
          Score {score}/{data.length}
        </span>
      </div>

      {/* Question */}
      <p style={{ color:"rgba(255,255,255,0.88)", fontWeight:600, fontSize:14.5, lineHeight:1.65, marginBottom:14 }}>
        {q.q}
      </p>

      {/* Options */}
      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        {q.options.map((opt, i) => {
          const correct = opt[0] === q.answer;
          const chosen  = sel === opt;
          let bg     = "rgba(255,255,255,0.03)";
          let border = "1px solid rgba(255,255,255,0.07)";
          let col    = "rgba(255,255,255,0.55)";

          if (revealed) {
            if (correct)      { bg = "rgba(0,255,170,0.07)";  border = "1px solid rgba(0,255,170,0.35)";  col = "#00ffaa"; }
            else if (chosen)  { bg = "rgba(255,80,80,0.07)";  border = "1px solid rgba(255,80,80,0.35)";  col = "#ff5050"; }
          }

          return (
            <button
              key={i}
              onClick={() => pick(opt)}
              style={{
                background: bg, border, color: col,
                borderRadius:10, padding:"11px 15px",
                textAlign:"left",
                cursor: revealed ? "default" : "pointer",
                fontSize:13.5, fontFamily:"'Figtree',sans-serif",
                transition:"all 0.25s",
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      {revealed && (
        <button
          onClick={next}
          style={{
            marginTop:14, width:"100%", padding:"12px",
            borderRadius:10, border:"none",
            background:"linear-gradient(135deg,#00d4ff,#00ffaa)",
            color:"#040d1a", fontWeight:800, fontSize:13.5,
            cursor:"pointer", fontFamily:"'Syne',sans-serif", letterSpacing:"0.06em",
          }}
        >
          {cur + 1 >= data.length ? "VIEW RESULTS" : "NEXT →"}
        </button>
      )}
    </div>
  );
}
