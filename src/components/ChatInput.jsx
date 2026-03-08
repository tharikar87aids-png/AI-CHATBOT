// ─── DGCT · ChatInput ────────────────────────────────────────────────────────

import { useRef } from "react";
import { PROMPTS } from "../constants";

export default function ChatInput({ subject, loading, onSend, showPrompts }) {
  const inputRef = useRef(null);

  const handleSend = () => {
    const val = inputRef.current?.value.trim();
    if (!val || loading) return;
    inputRef.current.value = "";
    onSend(val);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      flexShrink: 0,
      padding:    "10px 24px 20px",
      borderTop:  "1px solid rgba(0,212,255,0.07)",
      backdropFilter: "blur(20px)",
      background: "rgba(4,13,26,0.55)",
    }}>
      <div style={{ maxWidth:730, margin:"0 auto" }}>

        {/* ── Quick prompts (first message only) ── */}
        {showPrompts && (
          <div style={{ marginBottom:14 }}>
            <div style={{ fontSize:9.5, fontFamily:"'DM Mono',monospace", color:"rgba(255,255,255,0.16)", letterSpacing:2.5, marginBottom:9 }}>
              QUICK START
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
              {PROMPTS.map((p, i) => (
                <button
                  key={i}
                  className="dgct-chip"
                  onClick={() => onSend(p.text)}
                  style={{
                    display:"flex", alignItems:"center", gap:8,
                    padding:"7px 13px", borderRadius:22,
                    background:"rgba(255,255,255,0.025)",
                    border:"1px solid rgba(255,255,255,0.07)",
                    cursor:"pointer", transition:"all 0.22s",
                    animation:`fadeSlide 0.4s ease ${i * 0.07}s both`,
                  }}
                >
                  <span style={{ fontSize:9.5, fontFamily:"'DM Mono',monospace", color:"rgba(0,212,255,0.55)", letterSpacing:1 }}>
                    {p.tag}
                  </span>
                  <span style={{ fontSize:12.5, color:"rgba(255,255,255,0.42)", fontFamily:"'Figtree',sans-serif", transition:"color 0.2s" }}>
                    {p.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Input box ── */}
        <div
          className="dgct-input-wrap"
          style={{
            display:"flex", gap:10, alignItems:"flex-end",
            background:"rgba(255,255,255,0.035)",
            border:"1px solid rgba(0,212,255,0.13)",
            borderRadius:15, padding:"13px 13px 13px 17px",
            transition:"border-color 0.25s, box-shadow 0.25s",
          }}
        >
          <textarea
            ref={inputRef}
            onKeyDown={handleKey}
            placeholder={subject ? `Ask about ${subject}…` : "Ask a question, request a quiz, or generate flashcards…"}
            rows={1}
            style={{
              flex:1, background:"transparent", border:"none",
              color:"rgba(255,255,255,0.82)", fontSize:14,
              fontFamily:"'Figtree',sans-serif", lineHeight:1.6,
              maxHeight:130, overflowY:"auto", paddingTop:1,
            }}
          />
          <button
            className="dgct-send"
            onClick={handleSend}
            disabled={loading}
            style={{
              width:38, height:38, flexShrink:0, borderRadius:10, border:"none",
              background: !loading ? "linear-gradient(135deg,#00d4ff,#00ffaa)" : "rgba(255,255,255,0.045)",
              color:      !loading ? "#040d1a" : "rgba(255,255,255,0.12)",
              cursor:     !loading ? "pointer" : "not-allowed",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:17, fontWeight:700, transition:"all 0.22s",
              boxShadow: !loading ? "0 0 16px rgba(0,212,255,0.22)" : "none",
            }}
          >
            ↑
          </button>
        </div>

        {/* Footer hint */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:7 }}>
          <span style={{ fontSize:10.5, color:"rgba(255,255,255,0.13)", fontFamily:"'DM Mono',monospace" }}>
            ⏎ send · shift+⏎ newline
          </span>
          <span style={{ fontSize:10.5, color:"rgba(255,255,255,0.13)", fontFamily:"'DM Mono',monospace" }}>
            DGCT Academy AI · Powered by Claude
          </span>
        </div>

      </div>
    </div>
  );
}
