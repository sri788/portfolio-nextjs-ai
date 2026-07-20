# AI Freelancer Proposal Generator Dashboard

A full-stack, responsive web application built with Next.js App Router and integrated with the Google Gemini API. It allows freelance developers to generate highly customized, professional project proposals/pitches in seconds.

## 🚀 Key Features
- **Modern Next.js Architecture:** Built on Next.js 14 utilizing Client Components, Route Handlers (API endpoints), and modern React state patterns.
- **Google Gemini API Integration:** Employs the official `@google/generative-ai` SDK and leverages `gemini-2.5-flash` for super-fast generation and low latency.
- **Premium UI/UX:** Styled using high-fidelity dark-mode variables, modern typography (Plus Jakarta Sans), responsive CSS Grid structure, and active state transitions.
- **Client Helper Features:** Integrates dynamic state tracking and a single-click clipboard copier to streamline operations.

## 🛠️ Tech Stack
- **Framework:** Next.js (React)
- **AI Engine:** Google Gemini 2.5 Flash API
- **Styling:** Premium Custom Vanilla CSS
- **Deployment:** Optimized for Vercel / Netlify

## 📂 Project Structure
```text
.
├── src/
│   └── app/
│       ├── api/generate/route.js # Gemini API Integration
│       ├── global.css            # Styles, layout, and theme tokens
│       ├── layout.js             # Root layout and metadata header
│       └── page.js               # Frontend interactive dashboard UI
├── .env.local.example            # Environment configurations reference
├── package.json                  # Dependencies configurations
└── README.md                     # Project documentation
```

## ⚙️ Quick Start (Local Setup)

### Step 1: Install Dependencies
Run npm install in the root of the project to retrieve Next.js, React, and Google Gen AI packages:
```bash
npm install
```

### Step 2: Configure Environment Variables
Rename the environment variable sample:
```bash
cp .env.local.example .env.local
```
Open `.env.local` and paste your Google Gemini API Key:
```text
GEMINI_API_KEY=AIzaSy...yourkey...
```
*Note: You can generate an API key for free in [Google AI Studio](https://aistudio.google.com/).*

### Step 3: Run the Development Server
Launch the development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to interact with the application.

## ⚡ Deployment (Vercel)
This app is fully optimized for one-click deployment to **Vercel**:
1. Push your repository to GitHub.
2. Link your GitHub account to [Vercel](https://vercel.com).
3. Import the project and add `GEMINI_API_KEY` under the **Environment Variables** settings.
4. Click Deploy.
