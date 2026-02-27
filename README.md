# 🦆 Duck Hunt Remake

A modern web remake of the classic NES game **Duck Hunt**, built with React, Redux Toolkit, TypeScript, Canvas, and Socket.IO for real-time round spawning.

### Features

- Ducks spawn automatically every 10–30 seconds (random delay) **after pressing the Start button**
- Random flight direction (left ↔ right) and speed (3–7 seconds to cross the screen)
- Realistic red crosshair (mouse cursor replaced)
- Sounds: looping **quack** during flight + powerful **AWP-style gunshot** on hit
- Score display: **Hits / Rounds** (e.g. 7 / 12)
- Server-side round timing using Node.js + Socket.IO
- **Start button** required to begin gameplay and unlock audio (due to browser autoplay restrictions)

**Important note about audio**  
Modern browsers (Chrome, Firefox, Safari, etc.) block automatic sound playback until the user interacts with the page.  
That's why the game starts only after you click the **Start** button — this interaction unlocks audio so quack and shot sounds can play properly.

## Tech Stack

**Frontend**

- React 18 + TypeScript
- Vite (fast dev & build)
- Redux Toolkit (state management)
- HTML5 Canvas (duck rendering & crosshair)
- socket.io-client

**Backend**

- Node.js + Express
- socket.io
- TypeScript

## Installation & Launch

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd duck-hunt

# Backend
cd backend
npm install
cd ..

# Frontend
cd frontend
npm install
cd ..

cd backend
npm run dev

cd frontend
npm run dev
```
