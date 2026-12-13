# 🌱 AgroTech AI

> AI-powered precision agriculture platform for smart crop recommendations, plant disease detection, soil health analysis, task scheduling, and farmer assistance.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-agrotech--ai--xi.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://agrotech-ai-xi.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend%20API-agrotech--ai--backend.vercel.app-0f172a?style=for-the-badge&logo=vercel&logoColor=white)](https://agrotech-ai-backend.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

---

## 🌐 Live Deployment

| Service | URL | Hosting |
| --- | --- | --- |
| **Frontend Web App** | https://agrotech-ai-xi.vercel.app | Vercel (Vite + React SPA) |
| **Backend REST API** | https://agrotech-ai-backend.vercel.app | Vercel Functions (Express + MongoDB Atlas) |

---

## ✨ Key Features

### 🤖 AI-Driven Agronomy (Google Gemini)
- **Crop Recommendation (`/crop`)** — Predicts the best crop from soil NPK values, temperature, humidity, pH, and rainfall, complete with yield and soil management guidance.
- **Crop Rotation Advisor (`/crop_recommendation`)** — Suggests optimal follow-up crops based on previous crop, soil type, moisture, and nutrient levels.
- **Fertilizer Recommendation (`/fertilizer`)** *(requires login)* — Computes tailored fertilizer plans and step-by-step application instructions.
- **Soil Quality Analysis (`/soil`)** *(requires login)* — Evaluates macro/micronutrients (`N, P, K, pH, EC, OC, S, Zn, Fe, Cu, Mn, B`) with interactive Mapbox integration.
- **Plant Disease Detection (`/disease`, `/DiseaseRecognition`, `/PaddyRecognition`, `/SugarcaneRecognition`)** *(requires login)* — Analyzes uploaded leaf/plant images to diagnose diseases, describe symptoms, and recommend treatments.
- **AgroTech AI Assistant (`/chatbot`)** — Conversational agricultural advisor powered by Gemini with quick-prompt suggestions and persistent local chat history, plus an embedded Chatbase assistant.

### 🌾 Field & Planning Tools
- **Soil Testing Centers Locator (`/soiltestingcentres`)** — Finds certified soil testing laboratories by location and plots them on an interactive Leaflet map.
- **Unified Task Reminder (`/TaskReminder`)** — Schedule crop and irrigation reminders with browser notifications and automated email alerts via the backend (`/api/send-email`).
- **Climate & Weather Insights (`/Climate`)** — Real-time weather tracking for farm planning.
- **Water Management (`/water-management`)** & **Best Practices (`/BestPractices`)** — Practical irrigation and sustainable farming guides.
- **Market Prices & Commodity Reports (`/prices`, `/reports`)** — Crop market insights and commodity predictions.
- **Multi-Language Support** — Integrated Google Translate widget for accessible regional language switching.

### 🔐 Accounts & Notifications
- **Authentication (`/login`)** — Account registration, login, and password reset backed by MongoDB Atlas (`customerdata` collection).
- **Email Notifications** — Automated HTML registration emails and task reminder emails sent via Nodemailer.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, Vite 5, React Router 6, Tailwind CSS, Material UI (`@mui/material`), Framer Motion, Three.js / `@react-three/fiber`, Chart.js, Leaflet, Mapbox GL, Axios |
| **Backend** | Node.js (ESM), Express 4, Mongoose 8, Nodemailer, CORS, Dotenv |
| **AI & Maps** | Google Generative AI SDK (`@google/generative-ai`), Mapbox GL, OpenStreetMap + Leaflet |
| **Database** | MongoDB Atlas |
| **Deployment** | Vercel (Frontend SPA + Express Serverless Backend) |

---

## 📁 Project Structure

```text
AgroTech AI/
├── backend/
│   ├── modules/
│   │   └── Customer.js          # Mongoose schema for user accounts
│   ├── app.js                   # Express app (auth, email, labs, chatbot) + Vercel handler
│   ├── fetch_models.js          # Helper script to inspect available Gemini models
│   ├── list_models.js           # Helper script using @google/generative-ai
│   └── package.json
├── frontend/
│   ├── public/                  # Static icons, redirects, intro media
│   ├── src/
│   │   ├── assets/              # Crop images, backgrounds, UI graphics
│   │   ├── components/
│   │   │   ├── help/            # Climate widget
│   │   │   ├── models/          # Crop, Fertilizer, Soil, Water, Prices, Reports, Mushroom
│   │   │   ├── tools/           # UnifiedTaskReminder, TaskReminder, PlantTaskReminder, GeminiChat
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Signin.jsx       # Login, Signup, Forgot Password views
│   │   │   └── SoilTestingCenters.jsx
│   │   ├── pages/               # Home, About, Products, ChatBot, Profile, Disease recognition
│   │   ├── utils/
│   │   │   └── gemini.js        # Gemini AI prompts & response parsers
│   │   ├── App.jsx
│   │   └── MainContent.jsx      # Route definitions & auth gating
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json              # SPA rewrite rules
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## 🔌 Backend API Reference

Base URL (Production): `https://agrotech-ai-backend.vercel.app` (or `http://localhost:5001` locally)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health check (`Hello World!`) |
| `POST` | `/signup` | Register a new user in MongoDB and send a confirmation email |
| `POST` | `/login` | Authenticate user credentials against MongoDB |
| `PUT` | `/forgot` | Update user password by registered email |
| `POST` | `/api/send-email` | Send task/irrigation reminder emails via Nodemailer |
| `POST` | `/api/find-labs` | Return soil testing laboratory coordinates and map links |
| `POST` | `/chatbot` | Backend chatbot response endpoint |

---

## 💻 Local Development Setup

### Prerequisites
- **Node.js** `18+` (recommended `20+` or `22+`) and **npm**
- A **MongoDB Atlas** connection string (or local MongoDB instance)
- A **Google Gemini API key** and **Mapbox access token**

### 1. Clone the Repository
```bash
git clone https://github.com/saipradeepvarry/AgroTech-AI.git
cd AgroTech-AI
```

### 2. Configure & Start the Backend
Create `backend/.env`:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5001
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

Install dependencies and start the server:
```bash
cd backend
npm install
npm start
```
The backend will run on `http://localhost:5001`.

### 3. Configure & Start the Frontend
Create `frontend/.env`:
```env
VITE_BACKEND_BASE_URL=http://localhost:5001
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_access_token
```

Install dependencies and start the Vite dev server:
```bash
cd ../frontend
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

---

## 🚀 Production Deployment (Vercel)

Both services are configured for Vercel:
- **Backend (`backend/`):** [backend/app.js](backend/app.js) caches the MongoDB connection across serverless invocations and exports the Express `app` as default. Set `MONGO_URI`, `EMAIL_USER`, and `EMAIL_PASS` in Vercel Environment Variables (and allow `0.0.0.0/0` in MongoDB Atlas Network Access).
- **Frontend (`frontend/`):** Uses [frontend/vercel.json](frontend/vercel.json) to rewrite SPA routes to `/index.html`. Set `VITE_BACKEND_BASE_URL`, `VITE_GEMINI_API_KEY`, and `VITE_MAPBOX_ACCESS_TOKEN` in Vercel Environment Variables before building (`npm run build`).
