# HN Reader — MERN Stack Assignment

A full-stack web application that scrapes HackerNews top stories, stores them in MongoDB, and presents them in a clean React frontend with JWT authentication and bookmarking.

## Features

- **Web Scraper** — Scrapes top 10 HN stories on server start & via API
- **JWT Authentication** — Register / Login with secure token-based auth
- **Story Feed** — Sorted by points, with pagination (bonus)
- **Bookmarks** — Toggle & persist bookmarks per user (protected route)
- **React Context API** — Global auth state management

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router v6, Axios, Context API |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Scraping | Axios + Cheerio |
| Auth | JWT + bcryptjs |

---

## Project Structure

```
hn-app/
├── backend/
│   ├── config/        # DB connection
│   ├── controllers/   # authController, storyController, scrapeController
│   ├── middleware/    # JWT auth middleware
│   ├── models/        # User, Story schemas
│   ├── routes/        # authRoutes, storyRoutes, scrapeRoutes
│   ├── server.js
│   └── .env.example
└── frontend/
    └── src/
        ├── components/ # Navbar, StoryCard, Pagination
        ├── context/    # AuthContext
        ├── pages/      # HomePage, LoginPage, RegisterPage, BookmarksPage
        └── services/   # api.js (Axios instance)
```

---

## Setup Instructions

### Prerequisites

- Node.js v16+
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd hn-app
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
# Edit .env with your values
npm install
npm run dev
```

### 3. Frontend setup

```bash
cd frontend
cp .env.example .env
# Edit REACT_APP_API_URL if backend is not on port 5000
npm install
npm start
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/hn-scraper` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_secret_key` |
| `JWT_EXPIRES_IN` | Token expiry duration | `7d` |
| `NODE_ENV` | Environment | `development` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API base URL | `http://localhost:5000/api` |

---

## API Reference

### Auth

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register a new user |
| POST | `/api/auth/login` | No | Login, returns JWT token |
| GET | `/api/auth/me` | Yes | Get current user info |

### Stories

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/stories` | Optional | All stories, sorted by points desc |
| GET | `/api/stories?page=1&limit=10` | Optional | Paginated stories (bonus) |
| GET | `/api/stories/:id` | Optional | Single story by ID |
| POST | `/api/stories/:id/bookmark` | Required | Toggle bookmark |
| GET | `/api/stories/bookmarked` | Required | Get all bookmarked stories |

### Scraper

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/scrape` | No | Trigger manual scrape |

---

## Running Locally (Quick Start)

```bash
# Terminal 1 — Backend
cd backend && npm install && cp .env.example .env && npm run dev

# Terminal 2 — Frontend
cd frontend && npm install && cp .env.example .env && npm start
```

App will be available at **http://localhost:3000**

---

## Bonus Features Implemented

- [x] Pagination: `GET /api/stories?page=1&limit=10`
- [x] Optional auth on story endpoints (bookmark status shown when logged in)
- [x] Upsert logic in scraper (no duplicate stories)
- [ ] Deployment (see note below)

### Deployment

- **Backend**: Deploy to [Render](https://render.com) or [Railway](https://railway.app) — set env variables in dashboard
- **Frontend**: Deploy to [Vercel](https://vercel.com) — set `REACT_APP_API_URL` to your backend URL
