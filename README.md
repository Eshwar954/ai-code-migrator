# AI-Assisted Code Migration Tool

A developer-focused tool that converts legacy JavaScript code into modern ES6+ or TypeScript using AI-assisted refactoring.  
The system emphasizes **transparency, reviewability, and control** through side-by-side diffs and human-in-the-loop approval.

---

##  Features

- AI-assisted JavaScript → ES6 / TypeScript migration
- Monaco Editor (VS Code–like experience) for code input
- Side-by-side diff viewer using Monaco DiffEditor
- Human-in-the-loop review (edit before accepting changes)
- Export migrated code as `.js` or `.ts`
- Graceful fallback when AI is unavailable
- Pluggable AI provider design

---

## Tech Stack

### Frontend
- React (Vite)
- Monaco Editor
- Monaco DiffEditor
- Axios

### Backend
- Node.js
- Express.js

### AI
- LLaMA-3.3-70B-Versatile via Groq API  

---

## Project Structure

```text
ai-code-migrator/
├── frontend/        # Vite + React UI
├── backend/         # Node + Express API
├── sample/          # Sample migration session
├── demo/            # Demo recording
└── README.md
```
## Setup Instructions

### Prerequisites
Ensure the following are installed on your system:
- Node.js (v18 or later recommended)
- npm
- Git

---

### Step 1: Clone the Repository
Clone the project and move into the project directory using Git.

---

### Step 2: Frontend Setup (React + Vite)
Navigate to the `frontend` directory, install dependencies using npm, and start the development server.

The frontend will be available at:
http://localhost:5173

---

### Step 3: Backend Setup
Open a new terminal, navigate to the `backend` directory, install dependencies, and start the backend server.

The backend will run at:
http://localhost:5000

---

### Step 4: Enable AI-Assisted Migration
To enable AI-powered migration using **LLaMA-3.3-70B-Versatile via Groq**, create a `.env` file inside the `backend` directory and add your Groq API key.

After adding the key, restart the backend server.

If the API key is missing or invalid, the system automatically falls back to deterministic migration logic.  
The application remains fully functional without AI access.

---

### Step 5: Run the Application
With both frontend and backend running:
- Open the frontend URL in your browser
- Paste legacy JavaScript code
- Select the target format (ES6 or TypeScript)
- Click **Migrate**
- Review changes in the diff viewer
- Export the migrated code

---
