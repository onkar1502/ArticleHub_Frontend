# ArticleHub - Frontend (ReactJS)

Knowledge Sharing Platform with AI-assisted features (Medium + StackOverflow-lite).

## 🚀 Approach & Architecture
- **Framework**: ReactJS with Vite.
- **Styling**: Vanilla CSS with a focus on modern aesthetics (Glassmorphism, Inter typography).
- **State Management**: React Context API for Global Auth state.
- **Rich Text Editor**: TipTap (Headless editor) for a premium authoring experience.
- **Routing**: React Router DOM with Protected Routes.

## 📁 Folder Structure
```
frontend/
├── src/
│   ├── components/     # Reusable UI (Navbar, ArticleCard, Editor)
│   ├── context/        # Global state (AuthContext)
│   ├── pages/          # View components (Home, ArticleDetail, Dashboard)
│   ├── services/       # API client (Axios)
│   ├── App.jsx         # Routing configuration
│   └── index.css       # Global design system
└── index.html
```

## 🤖 AI Usage
- **AI Tools Used**: ChatGPT, Cursor for UI/UX ideas and component structure.
- **Where AI Helped**:
  - Designing the glassmorphism CSS design system.
  - Setting up the TipTap editor configuration.
  - Implementing the "Improve with AI" logic on the frontend.
  - Structuring the search and filter UI components.
- **Manual Review**: Refined the responsive layouts, button micro-animations, and form validation manually.

## 🛠️ Setup Instructions
1. **Prerequisites**: Node.js.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Dev Server**:
   ```bash
   npm run dev
   ```
   (Frontend runs on `http://localhost:5173`)

## ✨ Key Features
- **AI Writing Assistant**: Improve clarity, make concise, or fix grammar.
- **AI Title Suggestions**: Get better titles based on content.
- **AI Summary Generator**: Automatic generation of article summaries.
- **Rich Text Editing**: Full formatting support with TipTap.
- **Search & Filter**: Find articles by title, content, or category.
