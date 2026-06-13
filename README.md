# EduReach — Agentic College Chatbot Platform

> AI-powered college information platform with RAG chatbot and voice counseling

![EduReach](https://img.shields.io/badge/EduReach-Agentic%20Platform-maroon)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-v24-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![Groq](https://img.shields.io/badge/AI-Groq%20Llama%203.3-orange)

---

## What is EduReach?

EduReach is a full-stack agentic web platform that helps students get instant answers about college admissions, courses, fees, placements, and campus life — powered by AI.

**The Problem:** Students waste hours navigating college websites, waiting for callbacks, or visiting campus just to get basic information.

**The Solution:** EduReach provides a 24/7 AI counselor that knows everything about the college and can answer any question instantly.

---

## Live Demo

- **Frontend:** [edureach.vercel.app](https://edureach.vercel.app)
- **Backend API:** [edureach-api.onrender.com](https://edureach-api.onrender.com)

---

## Key Features

| Feature | Description |
|---------|-------------|
| **JWT Authentication** | Secure login/signup system |
| **Gated Content** | Premium content unlocks after signup |
| **AI RAG Chatbot** | Answers questions from college knowledge base |
| **AI Voice Counselor** | Outbound phone calls via Vapi AI |
| **Signup Popup** | Auto-triggers at Mentors section for visitors |
| **Responsive Design** | Works on mobile, tablet, and desktop |

---

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS v4
- React Router DOM
- Axios (HTTP client)
- React Hot Toast (notifications)
- Lucide React (icons)

### Backend
- Node.js v24 + Express
- TypeScript
- MongoDB Atlas + Mongoose
- JWT (JSON Web Tokens)
- bcryptjs (password hashing)
- CORS

### AI & Services
- **Groq** — Llama 3.3 70B model for RAG chatbot (free tier)
- **Vapi** — AI voice agent for outbound phone calls
- **Cloudinary** — Image hosting for campus photos
- **MongoDB Atlas** — Cloud database

---

## System Architecture

```
┌─────────────────────────────────────┐
│         FRONTEND (React + TS)        │
│  - Homepage with college info        │
│  - Login / Signup pages              │
│  - Chat drawer (floating button)     │
│  - Call popup (AI voice counselor)   │
└──────────────┬──────────────────────┘
               │ Axios (HTTP)
┌──────────────▼──────────────────────┐
│         BACKEND (Node + Express)     │
│  - /api/auth  (JWT auth)             │
│  - /api/chat  (RAG chatbot)          │
│  - /api/vapi  (voice calls)          │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│  MongoDB Atlas  │  Groq AI  │  Vapi  │
└─────────────────────────────────────┘
```

---

## Project Structure

```
edureach-platform/
├── client/                     # React Frontend
│   └── src/
│       ├── components/         # UI components
│       ├── pages/              # Login, Signup, Home
│       ├── context/            # AuthContext
│       ├── services/           # API calls
│       └── data/               # Static content
│
└── server/                     # Node.js Backend
    ├── knowledge-base/         # College info (.txt)
    └── src/
        ├── controllers/        # Route handlers
        ├── middleware/         # Auth, error handler
        ├── models/             # MongoDB schemas
        ├── routes/             # API routes
        ├── services/           # RAG, Vapi logic
        └── utils/              # JWT, password utils
```

---

## Getting Started

### Prerequisites
- Node.js v24
- MongoDB Atlas account
- Groq API key (free at console.groq.com)

### 1. Clone the repository
```bash
git clone https://github.com/DASARIABHILASH/EduReach-Nxt-full-stack-.git
cd edureach-platform
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/edureach_db
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GROQ_API_KEY=gsk_your_groq_key
VAPI_API_KEY=your_vapi_private_key
VAPI_ASSISTANT_ID=your_assistant_id
VAPI_PHONE_NUMBER_ID=your_phone_number_id
```

Run backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd client
npm install
npm run dev
```

### 4. Open in browser
```
http://localhost:5173
```

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Chat
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/message` | Send message to AI |

### Vapi (Voice)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/vapi/call` | Initiate AI phone call |

---

## Homepage Flow

```
Hero → About → Achievements → Courses → Quotes → Mentors
                                                      ↓
                                            [SIGNUP POPUP appears]
                                                      ↓
                              Logged in → Student Life, Events, Placements
                              Visitor  → "Sign Up to Unlock" teaser
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `GROQ_API_KEY` | Groq API key for Llama 3.3 70B |
| `VAPI_API_KEY` | Vapi private key (server-side) |
| `VAPI_ASSISTANT_ID` | Vapi AI assistant ID |
| `VAPI_PHONE_NUMBER_ID` | Vapi phone number ID |

---

## Deployment

### Frontend → Vercel
1. Push to GitHub
2. Import repo on vercel.com
3. Set root directory to `client`
4. Add environment variables

### Backend → Render
1. New Web Service on render.com
2. Connect GitHub repo
3. Set root directory to `server`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add all environment variables

---

## Known Limitations

- Voice calls require Vapi paid plan for international (India) numbers
- Free Groq tier has rate limits (generous for development)
- MongoDB Atlas free tier has 512MB storage limit

---

## Developer

**Crafted with ❤️ by Abhilash Dasari · 2026**

- GitHub: [@DASARIABHILASH](https://github.com/DASARIABHILASH)
- Email: dasariabhi014@gmail.com

---

## License

MIT License — free to use for learning and portfolio purposes.
