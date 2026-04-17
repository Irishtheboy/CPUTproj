# HospiBridge 🏨

> **"We don't help students find jobs — we make them employable."**

HospiBridge is an AI-powered skill verification platform for the Tourism & Hospitality industry. Students complete real-world micro-tasks and challenges, get evaluated by AI, and build a verified digital CV that employers trust.

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd hospibridge
npm install
```

### 2. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password + Google
4. Create a **Firestore** database (start in test mode)
5. Copy your config to `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 3. Set up AI (Optional but recommended)

1. Sign up at [OpenRouter.ai](https://openrouter.ai) (free tier available)
2. Get your API key
3. Add to `.env.local`:

```env
OPENROUTER_API_KEY=sk-or-...
```

> Without an API key, the app uses a smart mock evaluator so you can demo everything.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Add all `.env.local` variables as **Environment Variables** in your Vercel project settings.

---

## 🏗️ Project Structure

```
hospibridge/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout + providers
│   ├── globals.css
│   ├── api/
│   │   └── evaluate/route.ts       # AI evaluation API
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── dashboard/
│   │   ├── student/page.tsx        # Student dashboard
│   │   └── employer/page.tsx       # Employer dashboard
│   ├── tasks/[id]/page.tsx         # Task submission + AI results
│   └── profile/page.tsx            # Digital CV
├── components/
│   ├── Navbar.tsx
│   ├── TaskCard.tsx
│   ├── StatCard.tsx
│   ├── SkillBadge.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── Card.tsx
├── context/
│   └── AuthContext.tsx             # Firebase auth context
└── lib/
    ├── firebase.ts                 # Firebase init
    ├── firestore.ts                # DB helpers
    ├── types.ts                    # TypeScript types
    └── sampleData.ts               # 6 sample tasks
```

---

## 🔥 Features

| Feature | Status |
|---|---|
| Email/Password Auth | ✅ |
| Google OAuth | ✅ |
| Role selection (Student/Employer) | ✅ |
| Student Dashboard | ✅ |
| 6 Real-world Hospitality Tasks | ✅ |
| AI Skill Evaluation (OpenRouter) | ✅ |
| Mock Evaluator (no API key needed) | ✅ |
| Digital CV / Profile Page | ✅ |
| Employer Dashboard | ✅ |
| Student Search & Filter | ✅ |
| Firestore Data Persistence | ✅ |
| Mobile Responsive | ✅ |
| Vercel Ready | ✅ |

---

## 🗂️ Firestore Structure

```
users/{uid}
  name, email, role, skills[], score, createdAt

tasks/{id}
  title, description, difficulty, type, createdAt

submissions/{id}
  userId, taskId, response, aiScore, feedback, skillsExtracted[], submittedAt
```

---

## 🤖 AI Evaluation

When a student submits a task, the app calls `/api/evaluate` which:

1. Sends the response to **OpenRouter** (Mistral 7B free model)
2. Prompts it to evaluate for: professionalism, problem-solving, communication, empathy
3. Returns JSON: `{ score, feedback, skills[] }`
4. Saves results to Firestore
5. Displays beautifully in the UI

---

## 📱 Pages

- `/` — Landing page with pitch, stats, features
- `/auth/register` — Sign up with role selection
- `/auth/login` — Sign in
- `/dashboard/student` — Task feed + stats + skills
- `/tasks/[id]` — Task detail + submission + AI results
- `/profile` — Digital CV with all verified skills
- `/dashboard/employer` — Browse & search students

---

Built with Next.js 15, Tailwind CSS, Firebase, and OpenRouter AI.
