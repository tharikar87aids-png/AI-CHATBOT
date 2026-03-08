// ─── DGCT · useChat Hook ─────────────────────────────────────────────────────

import { useState } from "react";
import { SYSTEM_PROMPT, INITIAL_MESSAGE } from "../constants";

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL   = "claude-sonnet-4-20250514";

export function useChat(subject) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [loading,  setLoading]  = useState(false);

  const send = async (text) => {
    const msg = text.trim();
    if (!msg || loading) return;

    const next = [...messages, { role: "user", content: msg }];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model:      MODEL,
          max_tokens: 1000,
          system:     SYSTEM_PROMPT + (subject ? `\nFocus: ${subject}` : ""),
          messages:   next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data  = await res.json();
      const reply = data.content?.map((b) => b.text || "").join("") || "Unable to respond.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Connection error. Please try again." },
      ]);
    }

    setLoading(false);
  };

  return { messages, loading, send };
}
