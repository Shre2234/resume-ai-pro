# ResumeAI Pro

A resume analysis platform that parses an uploaded resume, extracts technical skills, scores it against a target-role skill profile, and compares it to a pasted job description to surface gaps. React front end, FastAPI back end, Supabase for authentication.

![React](https://img.shields.io/badge/React-19-61DAFB.svg)
![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.139-009688.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4.svg)
![Supabase](https://img.shields.io/badge/Supabase-Auth-3ECF8E.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

---

## Status

Working today:

- PDF resume upload and text extraction (PyMuPDF)
- Skill extraction against a curated dictionary of ~50 technical skills
- **ATS score** — coverage of a target-role skill profile (Python, SQL, Git, FastAPI, React, Docker, AWS, TensorFlow, and others), returned with matched skills, missing skills, and improvement recommendations
- **Job match** — pastes in a job description, extracts its skills, and returns a match percentage plus the specific skills your resume is missing
- **Dashboard** — persists the latest analysis and serves it back on load
- Supabase email/password auth with protected routes

Not yet implemented (front-end routes exist, back end does not):

- LLM-based resume rewriting or feedback generation
- Interview question generation
- Job recommendations from a live job source
- Grammar and formatting review
- DOCX parsing (PDF only right now)

> The scoring is deterministic rule-based matching, not an LLM. That's a reasonable v1 — it's fast, free to run, and fully explainable — and it's stated plainly here rather than described as AI it isn't. The LLM layer is the next milestone.

---

## Architecture

```
React (Vite) ──axios──▶ FastAPI (localhost:8000)
     │                        │
     │                        ├── POST /upload     PDF → PyMuPDF text → skill extraction
     │                        │                    → ATS scoring → analysis/latest_analysis.json
     │                        ├── POST /job-match  resume text + JD → match %, matched/missing skills
     │                        └── GET  /dashboard  latest persisted analysis
     │
     └──supabase-js──▶ Supabase Auth (sessions, protected routes)
```

### API

| Method | Endpoint | Body | Returns |
|---|---|---|---|
| `GET` | `/` | — | Health check |
| `POST` | `/upload` | `multipart/form-data` file | Extracted text, skills, ATS score, matched/missing skills, recommendations |
| `POST` | `/job-match` | `{ resume_text, job_description }` | `match_score`, `matched_skills`, `missing_skills`, recommendations |
| `GET` | `/dashboard` | — | Latest analysis snapshot, or zeroed defaults if none |

---

## Tech stack

| Layer | Technology |
|---|---|
| Front end | React 19, Vite 8, React Router 7 |
| Styling | Tailwind CSS 4, Framer Motion |
| Forms / UI | React Hook Form, React Icons, Sonner (toasts), Recharts |
| HTTP | Axios |
| Back end | FastAPI, Uvicorn, Pydantic |
| PDF parsing | PyMuPDF (`fitz`) |
| Auth | Supabase Auth (`@supabase/supabase-js`) |
| Lint | oxlint |

---

## Project structure

```
resume-ai-pro/
├── src/
│   ├── pages/            # Home, Login, Signup, Auth, Dashboard, Upload,
│   │                     # Analysis, Jobs, JobMatch, Interview, Profile
│   ├── components/
│   │   ├── ProtectedRoute.jsx
│   │   ├── dashboard/  layout/  ui/
│   ├── context/          # Auth provider
│   ├── services/         # Supabase client, API calls
│   ├── hooks/  lib/  utils/  constants/  layouts/
│   ├── theme.js
│   └── App.jsx
│
├── backend/
│   ├── app.py            # FastAPI app: /upload, /job-match, /dashboard
│   ├── resume_parser.py  # PyMuPDF text extraction
│   ├── skills.py         # KNOWN_SKILLS dictionary + regex extraction
│   ├── ats_engine.py     # Target-role coverage scoring
│   ├── job_match.py      # Resume ↔ job-description skill overlap
│   ├── uploads/          # Stored resumes (gitignore this)
│   └── analysis/         # latest_analysis.json (gitignore this)
│
├── requirements.txt      # Backend Python dependencies
├── package.json
└── vite.config.js
```

---

## Getting started

### Prerequisites

- Node.js 18+
- Python 3.10+
- A Supabase project (free tier)

### 1. Back end

```bash
python -m venv venv
source venv/bin/activate        # Windows: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt

cd backend
uvicorn app:app --reload --port 8000
```

API docs at `http://localhost:8000/docs`.

### 2. Front end

```bash
npm install
npm run dev                     # http://localhost:5173
```

CORS on the back end is currently pinned to `http://localhost:5173` — update `allow_origins` in `backend/app.py` before deploying.

### 3. Environment variables

Create `.env` in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=http://localhost:8000
```

> **Do not commit `.env`.** Commit a `.env.example` with empty values instead, and make sure `.env`, `backend/uploads/`, `backend/analysis/`, and `backend/__pycache__/` are all listed in `.gitignore`. The Supabase anon key is publishable by design, but it is only safe with Row Level Security enabled on every table — and a committed `.env` is the first thing a reviewer notices.

---

## How the scoring works

**Skill extraction** (`skills.py`) — matches resume text against a curated dictionary of technical skills with word-boundary regex, case-insensitive.

**ATS score** (`ats_engine.py`) — the target profile is a fixed list of skills for a software/AI engineering role. Score is the percentage of that profile present in the resume, returned alongside the specific missing skills and generic improvement suggestions (quantify achievements, expand project descriptions, highlight measurable impact).

**Job match** (`job_match.py`) — runs the same extractor over the pasted job description, then computes `|resume ∩ job| / |job|` and lists every skill the job asks for that the resume doesn't mention.

### Known limitations

- Dictionary-based extraction misses skills not in the list and can't recognise synonyms or abbreviations (`sklearn` vs `scikit-learn`)
- No context awareness — a skill listed once in an interests section counts the same as one used across three projects
- The ATS target profile is hardcoded to a single role, so scores aren't meaningful for non-engineering resumes
- Analysis is stored in a single JSON file, so it's effectively single-user
- Resumes are written to local disk, which won't survive a containerised or serverless deploy

---

## Roadmap

1. Embedding-based skill matching to replace exact dictionary lookups
2. Per-user analysis history in Supabase Postgres instead of a single JSON file
3. Role-selectable ATS profiles (frontend, data, DevOps, ML) rather than one hardcoded list
4. LLM layer for bullet-point rewriting and targeted feedback
5. DOCX support
6. Interview question generation from the resume and target role
7. Move resume storage to Supabase Storage

---

## Author

**Shreyansh Singh** · [GitHub](https://github.com/Shre2234)
