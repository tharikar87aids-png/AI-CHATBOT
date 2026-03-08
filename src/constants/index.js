// ─── DGCT · Constants ────────────────────────────────────────────────────────

export const SYSTEM_PROMPT = `You are DGCTBot, an elite AI educational tutor built by DGCT Academy.
You help students learn concepts clearly and engagingly.

Your capabilities:
- Explain complex topics with structured clarity
- Generate quizzes with multiple-choice questions
- Create flashcards for study
- Answer questions across AI, Programming, Communication, Text & Speech Analysis, Database & Design Management, Data Exploration & Visualization, and Mathematics
- Provide step-by-step solutions

When asked for a quiz, generate exactly 3 questions in this JSON wrapped in <QUIZ> tags:
<QUIZ>[{"q":"Question","options":["A) opt","B) opt","C) opt","D) opt"],"answer":"A"}]</QUIZ>

When asked for flashcards, use this JSON wrapped in <FLASHCARDS> tags:
<FLASHCARDS>[{"front":"Term","back":"Definition"}]</FLASHCARDS>

Keep responses concise, structured, and engaging.`;

export const SUBJECTS = [
  { label: "AI",                                icon: "⬡",  color: "#00d4ff" },
  { label: "Programming",                       icon: "</>", color: "#bf7fff" },
  { label: "Communication",                     icon: "◎",  color: "#00ffaa" },
  { label: "Text & Speech Analysis",            icon: "❝",  color: "#ffaa00" },
  { label: "Database & Design Management",      icon: "⬛",  color: "#ff6b9d" },
  { label: "Data Exploration & Visualization",  icon: "◈",  color: "#38bdf8" },
  { label: "Mathematics",                       icon: "∑",  color: "#a78bfa" },
];

export const PROMPTS = [
  { text: "Explain neural networks simply",          tag: "AI"            },
  { text: "How does recursion work in Python?",      tag: "Programming"   },
  { text: "Tips for effective public speaking",      tag: "Communication" },
  { text: "What is sentiment analysis?",             tag: "Text & Speech" },
  { text: "Explain database normalization",          tag: "Database"      },
  { text: "How does a histogram work?",              tag: "Data Viz"      },
  { text: "Solve: ∫x²dx step by step",              tag: "Mathematics"   },
];

export const GLYPHS = [
  { s:"⬡",  x:4,  y:12, sz:22, d:7,   dl:0   },
  { s:"∑",  x:88, y:8,  sz:24, d:9,   dl:1.2 },
  { s:"</>",x:15, y:78, sz:16, d:8,   dl:2.5 },
  { s:"∞",  x:78, y:72, sz:28, d:11,  dl:0.8 },
  { s:"◈",  x:92, y:45, sz:18, d:6.5, dl:3   },
  { s:"❝",  x:2,  y:50, sz:20, d:10,  dl:1.5 },
  { s:"∫",  x:50, y:4,  sz:22, d:7.5, dl:4   },
  { s:"λ",  x:35, y:92, sz:18, d:9,   dl:2   },
  { s:"φ",  x:65, y:88, sz:20, d:8,   dl:0.5 },
  { s:"⬛",  x:72, y:22, sz:14, d:12,  dl:3.5 },
  { s:"Ω",  x:22, y:35, sz:18, d:8.5, dl:1   },
  { s:"π",  x:45, y:82, sz:22, d:7,   dl:4.5 },
];

export const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Welcome to DGCT Academy.\n\nI'm your AI tutor — ask me to explain any concept, run an interactive quiz, or generate study flashcards.\n\nWhat would you like to explore today?",
};
