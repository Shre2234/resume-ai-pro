# 🚀 Resume AI Pro

**Resume AI Pro** is an AI-powered resume analysis and job assistance platform that helps job seekers optimize their resumes, identify skill gaps, and prepare for interviews. Built with modern web technologies, the platform provides resume analysis, personalized recommendations, job tracking, and interview preparation in a clean, responsive interface.

---

## 📌 Features

- 📄 Upload resumes (PDF/DOCX)
- 🤖 AI-powered resume analysis
- 📊 Resume score and detailed feedback
- 🎯 Skill gap identification
- 💼 Job recommendations
- 📝 Resume management dashboard
- 🎤 AI Interview Preparation
- 👤 User Authentication
- ☁️ Secure cloud storage using Supabase
- 📱 Fully Responsive UI
- ⚡ Fast and Modern Interface

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- React Hook Form
- Axios
- React Icons
- Recharts

### Backend & Database

- Supabase Authentication
- Supabase Database
- Supabase Storage

### AI (Planned/Integrated)

- OpenAI API / LLM
- Resume Parsing
- Resume Scoring
- Skill Matching
- ATS Compatibility Analysis

---

## 📂 Project Structure

```
resume-ai-pro/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── DashboardPreview/
│   │   └── UI/
│   │
│   ├── context/
│   │   └── AuthProvider.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Upload.jsx
│   │   ├── Analysis.jsx
│   │   ├── Jobs.jsx
│   │   ├── Interview.jsx
│   │   └── Profile.jsx
│   │
│   ├── services/
│   │   └── supabase.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Shre2234/resume-ai-pro.git
```

Navigate into the project

```bash
cd resume-ai-pro
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open your browser

```
http://localhost:5173
```

---

## 🔑 Environment Variables

Create a `.env` file in the root directory.

```env
VITE_SUPABASE_URL=your_supabase_url

VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

VITE_OPENAI_API_KEY=your_openai_api_key
```

---

## 📊 Workflow

```
User
   │
   ▼
Login / Signup
   │
   ▼
Upload Resume
   │
   ▼
Resume Stored in Supabase
   │
   ▼
AI Resume Analysis
   │
   ├── Resume Score
   ├── ATS Score
   ├── Missing Skills
   ├── Recommendations
   └── Improvement Suggestions
   │
   ▼
Dashboard
   │
   ├── Resume History
   ├── Job Matches
   ├── Interview Preparation
   └── Profile
```

---

## ✨ Main Modules

### Authentication

- Secure Login
- User Registration
- Session Management
- Logout

### Resume Upload

- PDF Upload
- DOCX Upload
- Cloud Storage
- Resume History

### Resume Analysis

- ATS Compatibility
- Keyword Detection
- Resume Score
- Missing Skills
- Grammar Suggestions
- Formatting Review

### Job Recommendations

- Personalized Suggestions
- Role Matching
- Skill-Based Filtering

### Interview Preparation

- AI-generated Questions
- Technical Questions
- HR Questions
- Personalized Practice

---

## 📸 Screenshots

Add screenshots here.

```
screenshots/
├── home.png
├── dashboard.png
├── upload.png
├── analysis.png
├── jobs.png
└── interview.png
```

---

## 🚀 Future Enhancements

- AI Resume Builder
- Cover Letter Generator
- LinkedIn Profile Analyzer
- Mock Interview with Voice AI
- Recruiter Dashboard
- Resume Version Control
- Company-wise Interview Questions
- AI Career Roadmap
- Salary Prediction
- Resume PDF Generator
- GitHub Profile Analysis
- Portfolio Analysis

---

## 🧪 Testing

Run tests

```bash
npm test
```

Build project

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Shreyansh Singh**

- GitHub: https://github.com/Shre2234

---

## ⭐ Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub. It helps others discover the project and motivates future development.

---

## 💡 Project Status

🚧 **Currently Under Active Development**

Upcoming updates include:

- Advanced AI Resume Analysis
- ATS Optimization
- AI Career Coach
- Interview Copilot
- Real-Time Job Matching
- Multi-language Resume Support
