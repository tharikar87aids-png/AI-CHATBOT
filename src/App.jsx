// ─── DGCT · App ──────────────────────────────────────────────────────────────

import { useState, useRef, useEffect } from "react";

import Background      from "./components/Background";
import Sidebar         from "./components/Sidebar";
import Topbar          from "./components/Topbar";
import MessageBubble   from "./components/MessageBubble";
import TypingIndicator from "./components/TypingIndicator";
import ChatInput       from "./components/ChatInput";
import { useChat }     from "./hooks/useChat";

import "./styles/globals.css";

export default function App() {
  const [subject,  setSubject]  = useState(null);
  const [sideOpen, setSideOpen] = useState(true);

  const { messages, loading, send } = useChat(subject);

  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", overflow:"hidden", position:"relative" }}>

      {/* Fixed decorative background */}
      <Background />

      {/* Main layout (above background) */}
      <div style={{ position:"relative", zIndex:1, display:"flex", height:"100vh", overflow:"hidden" }}>

        {/* Collapsible sidebar */}
        <Sidebar
          open={sideOpen}
          subject={subject}
          onSubjectChange={setSubject}
          messageCount={messages.length}
        />

        {/* Right panel */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>

          {/* Top navigation bar */}
          <Topbar
            sideOpen={sideOpen}
            onToggleSide={() => setSideOpen((o) => !o)}
            subject={subject}
          />

          {/* Scrollable message feed */}
          <div style={{ flex:1, overflowY:"auto", padding:"26px 24px 10px" }}>
            <div style={{ maxWidth:730, margin:"0 auto" }}>
              {messages.map((m, i) => (
                <MessageBubble key={i} msg={m} />
              ))}
              {loading && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>
          </div>

          {/* Input bar + quick prompts */}
          <ChatInput
            subject={subject}
            loading={loading}
            onSend={send}
            showPrompts={messages.length <= 1}
          />

        </div>
      </div>
    </div>
  );
}
