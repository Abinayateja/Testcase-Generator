# Testcase Generator

Full-stack AI-powered test case generation platform built from `client/specs.md`.

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Zustand
- Backend: Node.js, Express, MongoDB, Mongoose, JWT
- AI: Groq API through an OpenAI-compatible SDK
- Memory: MongoDB-stored local embeddings for generation retrieval

## Environment

Create `server/.env` from `server/.env.example`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/testcase-generator
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
GROQ_API_KEY=your-groq-api-key
GROQ_BASE_URL=https://api.groq.com/openai/v1
GROQ_MODEL=llama-3.3-70b-versatile
MAX_UPLOAD_MB=25
```

Create `client/.env` from `client/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

All API keys, database URLs, and runtime secrets belong in `.env` files.

## Run Locally

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Implemented Features

- Signup, login, JWT protected routes, persistent frontend session
- Project creation and dashboard statistics
- ZIP repository upload and GitHub repository import
- Repository scanning for technologies, routes, models, services, and folder structure
- AI test generation and regeneration through Groq
- Deterministic fallback generation when `GROQ_API_KEY` is absent
- Embedding memory stored in MongoDB for similar historical retrieval
- Generation feedback with approve, reject, and rating
- Project-aware AI chat
- Markdown, PDF, JSON, and copy-latest exports
- Responsive dark-mode frontend with loading and empty states
