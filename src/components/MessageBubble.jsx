// ─── DGCT · MessageBubble ────────────────────────────────────────────────────

import Quiz       from "./Quiz";
import Flashcards from "./Flashcards";

/** Parse assistant message for embedded <QUIZ> or <FLASHCARDS> blocks */
function parseAssistant(text) {
  const qm    = text.match(/<QUIZ>([\s\S]*?)<\/QUIZ>/);
  const fm    = text.match(/<FLASHCARDS>([\s\S]*?)<\/FLASHCARDS>/);
  const clean = text
    .replace(/<QUIZ>[\s\S]*?<\/QUIZ>/, "")
    .replace(/<FLASHCARDS>[\s\S]*?<\/FLASHCARDS>/, "")
    .trim();
  return { quiz: qm?.[1], flash: fm?.[1], text: clean };
}

export default function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  const { quiz, flash, text } = isUser ? { text: msg.content } : parseAssistant(msg.content);

  let quizData  = null;
  let flashData = null;
  try { if (quiz)  quizData  = JSON.parse(quiz);  } catch (_) {}
  try { if (flash) flashData = JSON.parse(flash); } catch (_) {}

  return (
    <div style={{
      display:       "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom:  20,
      gap:           10,
      animation:     "msgIn 0.35s cubic-bezier(0.4,0,0.2,1)",
    }}>
      {/* Bot avatar */}
      {!isUser && (
        <div style={{
          width:32, height:32, flexShrink:0, marginTop:2, borderRadius:10,
          background:"linear-gradient(135deg,#00d4ff,#00ffaa)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:15, boxShadow:"0 0 18px rgba(0,212,255,0.3)",
        }}>
          ⬡
        </div>
      )}

      {/* Content column */}
      <div style={{ maxWidth:"76%", display:"flex", flexDirection:"column", gap:10 }}>

        {/* Text bubble */}
        {text && (
          <div style={{
            padding:"13px 17px",
            borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
            background:   isUser ? "linear-gradient(135deg,#00d4ff,#00ffaa)" : "rgba(255,255,255,0.04)",
            color:        isUser ? "#040d1a" : "rgba(255,255,255,0.82)",
            border:       isUser ? "none" : "1px solid rgba(255,255,255,0.07)",
            fontSize:14, lineHeight:1.65, whiteSpace:"pre-wrap",
            fontFamily:"'Figtree',sans-serif", fontWeight: isUser ? 600 : 400,
            backdropFilter:"blur(10px)",
            boxShadow: isUser ? "0 4px 24px rgba(0,212,255,0.18)" : "none",
          }}>
            {text}
          </div>
        )}

        {/* Quiz card */}
        {quizData && (
          <div style={{
            background:"rgba(255,255,255,0.03)",
            border:"1px solid rgba(0,212,255,0.14)",
            borderRadius:16, padding:18, backdropFilter:"blur(10px)",
          }}>
            <div style={{ fontSize:10, fontFamily:"'DM Mono',monospace", color:"#00d4ff", letterSpacing:2, marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#00d4ff", display:"inline-block", boxShadow:"0 0 8px #00d4ff" }} />
              INTERACTIVE QUIZ
            </div>
            <Quiz data={quizData} />
          </div>
        )}

        {/* Flashcards */}
        {flashData && (
          <div style={{
            background:"rgba(255,255,255,0.03)",
            border:"1px solid rgba(191,127,255,0.14)",
            borderRadius:16, padding:18, backdropFilter:"blur(10px)",
          }}>
            <div style={{ fontSize:10, fontFamily:"'DM Mono',monospace", color:"#bf7fff", letterSpacing:2, marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ width:6, height:6, borderRadius:"50%", background:"#bf7fff", display:"inline-block", boxShadow:"0 0 8px #bf7fff" }} />
              STUDY FLASHCARDS
            </div>
            <Flashcards data={flashData} />
          </div>
        )}
      </div>

      {/* User avatar */}
      {isUser && (
        <div style={{
          width:32, height:32, flexShrink:0, marginTop:2, borderRadius:10,
          background:"rgba(255,255,255,0.05)",
          border:"1px solid rgba(255,255,255,0.09)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:14,
        }}>
          ◎
        </div>
      )}
    </div>
  );
}
