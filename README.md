# ⬡ DGCT Academy — AI Educational Tutor

> A stunning, company-grade AI tutor chatbot built with React + Vite + Claude API.

---

## ✨ Features

- 🧠 **AI Chat** — Powered by Claude (Anthropic)
- 📝 **Interactive Quizzes** — Auto-generated with scoring
- 🃏 **Flashcards** — Flip-card study sets
- 🎨 **Premium UI** — Fixed animated background, floating math glyphs, glowing orbs
- 📚 **Subject Focus** — Mathematics, Science, History, Programming, Literature, Physics
- 🔀 **Collapsible Sidebar** — Clean two-panel layout

---

## 📁 Folder Structure

```
dgct/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── .gitignore
└── src/
    ├── index.jsx               # Entry point
    ├── App.jsx                 # Root component
    ├── styles/
    │   └── globals.css         # Global styles & keyframe animations
    ├── constants/
    │   └── index.js            # System prompt, subjects, prompts, glyphs
    ├── hooks/
    │   └── useChat.js          # Chat state & Anthropic API logic
    └── components/
        ├── Background.jsx      # Fixed animated background
        ├── Sidebar.jsx         # Collapsible left panel
        ├── Topbar.jsx          # Top navigation bar
        ├── MessageBubble.jsx   # User / AI chat bubbles
        ├── TypingIndicator.jsx # Animated dots while AI responds
        ├── Quiz.jsx            # Interactive multiple-choice quiz
        ├── Flashcards.jsx      # Flip-card study component
        └── ChatInput.jsx       # Textarea + send button + quick prompts
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment
```bash
cp .env.example .env
# Edit .env and add your Anthropic API key
```

### 3. Start development server
```bash
npm run dev
# Opens at http://localhost:3000
```

### 4. Build for production
```bash
npm run build
npm run preview
```

---

## 🔑 API Key

The app calls the Anthropic API via a Vite dev proxy (defined in `vite.config.js`).
Your key stays server-side and is never exposed to the browser.

For **production deployment**, set up a lightweight backend proxy (Express, FastAPI, etc.)
that injects your `ANTHROPIC_API_KEY` header.

---

## 🛠 Tech Stack

| Layer      | Technology           |
|------------|----------------------|
| Frontend   | React 18 + Vite      |
| AI Model   | Claude (Anthropic)   |
| Fonts      | Syne · Figtree · DM Mono |
| Styling    | Pure CSS-in-JS + globals.css |
| API        | REST (fetch)         |

---

*DGCT Academy — Learn smarter. ⬡*
