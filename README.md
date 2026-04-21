# 3AROMA — Neo-Cairo Runner 🌃

A full-stack cyberpunk browser RPG set in Neo-Cairo 2077. Built with React + Node.js + MongoDB + Socket.io.

## Features
- 🎮 4 playable characters (Phantom, Nova, Vex, Raze) with unique stats
- ⚔️ 9 missions across 4 difficulty tiers (easy → legendary)
- 📈 XP/Level system with rank progression (Rookie → Legend)
- 💰 Credits economy + item drops with rarity system
- 💬 Real-time global chat and live activity feed via Socket.io
- 🏆 Leaderboard with top 20 runners
- 🔐 JWT authentication with protected routes
- 🐳 Docker Compose for one-command deployment

---

## Quick Start (Local)

### Requirements
- Node.js 18+
- MongoDB running locally **or** use Docker

### 1. Clone & install
```bash
git clone https://github.com/YOUR_USERNAME/3aroma.git
cd 3aroma
npm run install:all
```

### 2. Configure environment
```bash
cp server/.env.example server/.env
```
Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/3aroma
JWT_SECRET=pick_something_random_and_long_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start dev servers
```bash
npm run dev
```
This starts both the backend (port 5000) and frontend (port 5173) concurrently.

### 4. Seed missions
```bash
npm run seed
```
Or visit: `POST http://localhost:5000/api/missions/seed`

Open: **http://localhost:5173**

---

## Docker (Recommended for Production)

```bash
# Copy env example
cp server/.env.example server/.env
# Edit JWT_SECRET in server/.env

# Start everything (MongoDB + Server + Client)
docker compose up -d

# Seed missions
curl -X POST http://localhost:5000/api/missions/seed
```

Open: **http://localhost:5173**

---

## Project Structure

```
3AROMA/
├── client/               # React Frontend (Vite)
│   ├── src/
│   │   ├── components/   # Navbar, XPBar, MissionCard, Toast...
│   │   ├── pages/        # Landing, Login, Register, Dashboard, Missions, Profile, Leaderboard
│   │   ├── context/      # AuthContext (global user state)
│   │   ├── services/     # api.js (axios), socket.js (socket.io-client)
│   │   └── utils/        # constants (characters, rarities, etc)
│   ├── Dockerfile
│   └── nginx.conf
├── server/               # Node.js Backend (Express)
│   ├── controllers/      # authController, missionController, userController
│   ├── models/           # User.js, Mission.js
│   ├── routes/           # auth, missions, user
│   ├── middleware/       # auth (JWT), errorHandler
│   ├── socket/           # gameSocket.js (Socket.io)
│   ├── utils/            # db.js (MongoDB connection)
│   └── Dockerfile
├── scripts/
│   └── seed.js           # Seed missions to DB
├── docker-compose.yml
├── .gitignore
└── package.json          # Root: runs both with concurrently
```

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new runner |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (auth required) |
| POST | `/api/auth/logout` | Logout |

### Missions
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/missions` | Get all missions for user's level |
| POST | `/api/missions/:id/start` | Start a mission |
| POST | `/api/missions/:id/complete` | Complete active mission |
| POST | `/api/missions/abandon` | Abandon active mission |
| POST | `/api/missions/seed` | Seed default missions |

### Users
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/users/leaderboard` | Top 20 runners |
| GET | `/api/users/online` | Online user count |
| PUT | `/api/users/bio` | Update bio |
| GET | `/api/users/:id` | Get user profile |

---

## Characters

| Character | Class | Specialty |
|-----------|-------|-----------|
| 👻 Phantom | Ghost Operative | Stealth 16, Agility 14 |
| ⚡ Nova | Netrunner | Hacking 18, Strength 12 |
| 🔥 Vex | Street Enforcer | Strength 16, Stealth 14 |
| 💥 Raze | Heavy Breacher | Strength 18, Agility 16 |

---

## Tech Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router v6, Socket.io-client, Axios  
**Backend:** Node.js, Express, Mongoose, JWT, Socket.io, bcryptjs  
**Database:** MongoDB  
**DevOps:** Docker, Docker Compose, Nginx

---

*Stay in the shadows, runner.* 🌃
