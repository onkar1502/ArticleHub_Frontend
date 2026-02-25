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
- **AI Tools Used**: ChatGPT, Antigravity for UI design and component logic.
- **Where AI Helped**:
  - Designing the modern Glassmorphism UI and global CSS system.
  - Setting up the complex TipTap editor configuration.
  - Refactoring state management using the React Context API.
  - Implementing responsive design patterns across all pages.
- **Manual Review**: Refined CSS micro-animations and final component alignment manually for a premium feel.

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
