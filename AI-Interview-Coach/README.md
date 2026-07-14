# AI Interview Coach

A full-stack, voice-enabled mock interview platform. Upload a resume, get AI-generated
technical / HR / resume-based questions from Gemini, answer by voice or text, and receive
scored feedback (overall, communication, technical, confidence) with a dashboard that
tracks progress over time.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + React Router + Recharts
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT
- **AI:** Google Gemini API (`gemini-1.5-flash`)
- **Voice:** Web Speech API (SpeechRecognition + SpeechSynthesis) — Chrome/Edge recommended

## Folder Structure
```
AI-Interview-Coach/
├── client/                # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Navbar, ScoreCard, ProgressChart, Waveform, ProtectedRoute
│   │   ├── pages/         # Home, Login, Signup, Dashboard, UploadResume,
│   │   │                  # StartInterview, AIInterview, Result, Profile
│   │   ├── context/       # AuthContext, ThemeContext (dark mode)
│   │   └── services/      # api.js (axios), speech.js (Web Speech API wrapper)
│   └── ...
├── server/                 # Express backend
│   ├── controllers/        # auth, resume, interview, result
│   ├── routes/
│   ├── models/              # User, Resume, Interview, Question, Result
│   ├── middleware/          # auth (JWT), upload (multer)
│   ├── config/              # db.js (Mongo), gemini.js (Gemini client + JSON helper)
│   └── utils/pdfParser.js   # PDF text extraction + fallback keyword skill matcher
└── README.md
```

## API Endpoints
| Method | Endpoint                       | Description                              |
|--------|--------------------------------|-------------------------------------------|
| POST   | `/api/auth/signup`             | Create account                            |
| POST   | `/api/auth/login`              | Log in, returns JWT                       |
| GET    | `/api/auth/profile`            | Get logged-in user profile                |
| PUT    | `/api/auth/profile`            | Update profile (name, role, level)        |
| POST   | `/api/resume/upload`           | Upload PDF resume, parse skills via Gemini|
| GET    | `/api/resume`                  | List my resumes                           |
| GET    | `/api/resume/latest`           | Get most recent resume                    |
| POST   | `/api/interview/generate/questions` | Create interview + AI-generated questions |
| GET    | `/api/interview/:id/questions` | Get questions for an interview            |
| POST   | `/api/interview/submit/answer` | Save an answer to a question              |
| POST   | `/api/interview/:id/complete`  | Score the interview, generate feedback    |
| GET    | `/api/interview/history`       | List past interviews                      |
| GET    | `/api/result/:interviewId`     | Get detailed result for one interview     |
| GET    | `/api/result/dashboard`        | Aggregated dashboard stats                |

## Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
# Fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm run dev
```

### 2. Frontend
```bash
cd client
npm install
cp .env.example .env
# Set VITE_API_URL if backend isn't on localhost:5000
npm run dev
```

Visit `http://localhost:5173`.

## Getting a Gemini API key
Create one at https://aistudio.google.com/app/apikey and put it in `server/.env` as `GEMINI_API_KEY`.

## Deployment
- **Frontend (Vercel):** import the `client` folder as the project root, set `VITE_API_URL` to your deployed backend URL in Vercel env vars.
- **Backend (Render):** import the `server` folder as the project root (Web Service, Node), set `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `CLIENT_URL` (your Vercel URL) in Render env vars. Start command: `npm start`.

## Notes
- Voice mode requires a Chromium-based browser (Chrome/Edge) — Web Speech API's `SpeechRecognition` isn't supported in Firefox/Safari. Text mode always works as a fallback.
- Gemini calls are prompted to return strict JSON; if parsing fails, resume skill extraction falls back to a keyword matcher (`utils/pdfParser.js`).
- Uploaded resumes are stored in `server/uploads/` and referenced in MongoDB — for production, swap this for S3/Cloudinary storage.
