# Codebase Insight Engine

An AI-powered web tool that scans any public GitHub repository and generates a detailed architecture report and tech stack breakdown using Google Gemini.

---

## ⚡ Features

- **Repo Scanner:** Analyzes GitHub repositories directly using the GitHub REST API (no repo download required).
- **AI Analysis:** Uses Google Gemini AI to analyze file tree structures and infer project architecture.
- **Interactive Dashboard:** Dark-mode Next.js user interface to display Markdown reports in real time.
- **Zero Local Install:** Designed to run entirely in cloud environments like GitHub Codespaces.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS, React Markdown
- **Backend:** FastAPI, Python, Uvicorn
- **AI & Data:** Google Gemini API (`gemini-3.1-flash-lite`), GitHub REST API

---

## 🚀 How to Run

### 1. Prerequisites
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

### 2. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
Create a .env file inside the backend/ folder:

Code snippet
GEMINI_API_KEY=your_actual_gemini_api_key_here
Start the backend server:

Bash
uvicorn main:app --reload --port 8000
3. Frontend Setup
In a second terminal:

Bash
cd frontend
npm install
npm run dev
Open http://localhost:3000 in your browser, enter a repository owner and name (e.g., fastapi / fastapi), and click Analyze Codebase.
