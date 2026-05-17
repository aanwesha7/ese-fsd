# AI Candidate Shortlisting System

A premium, modern, full-stack web application designed for recruiters to manage, match, and AI-shortlist candidates using the OpenRouter API (GPT-5.2).

## Features

- **Candidate Management**: Add, view, delete, and manage candidate profiles.
- **Basic Job Matching**: Find candidates based on required/preferred skills and experience.
- **AI Shortlisting**: Use OpenAI models via OpenRouter to semantically analyze candidate profiles against job requirements and generate a ranked list with explanations.
- **Dashboard Analytics**: Beautiful Recharts-based dashboard showing experience histograms and skill distributions.
- **Modern UI**: Dark navy theme, glassmorphism, responsive design with Tailwind CSS.

## Setup Instructions

### 1. MongoDB Setup
Ensure you have MongoDB running locally (`mongodb://127.0.0.1:27017`) or have a MongoDB Atlas connection string.

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your details:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ai-shortlist
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```
4. Start the server:
   ```bash
   npm run dev
   # or node server.js
   ```

### 3. Frontend Setup
1. Open another terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

### 4. Usage
- Go to `http://localhost:5173` in your browser.
- Add some candidates in the "Add Candidate" tab.
- Go to "AI Shortlist", enter a job description, required skills, and click "Run AI Analysis" to see the magic happen!

## Future Improvements
- Implement User Authentication (JWT) for recruiters.
- Add Resume Parsing (PDF to Text) feature before saving to the database.
- Send automated emails to shortlisted candidates.
