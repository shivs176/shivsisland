# 🏝️ Island Game

A multiplayer word-pattern game where Claude is the secret host. Players collaborate to figure out the hidden rule by suggesting items and guessing patterns.

## How to play

1. One player creates a room and shares the code
2. Friends join with the code
3. Claude picks a secret rule (e.g. *"items whose names are also verbs"*)
4. Players suggest items — Claude says ✅ or ❌ with cryptic hints
5. First player to correctly guess the rule wins!

---

## Setup (one-time)

### 1. Get an Anthropic API key
- Go to [console.anthropic.com](https://console.anthropic.com)
- Create an account → API Keys → Create key
- Copy the key (starts with `sk-ant-...`)

### 2. Set up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **Add project** → name it `island-game` → Create
3. In the left sidebar, click **Build → Realtime Database**
4. Click **Create Database** → choose a region → start in **test mode** (you can add security rules later)
5. Click the ⚙️ gear icon → **Project settings**
6. Scroll to **Your apps** → click `</>` (Web) → Register app → copy the `firebaseConfig` object

### 3. Install and configure

```bash
# Clone / download this project, then:
npm install

# Copy the env template
cp .env.example .env.local

# Fill in your keys in .env.local
```

Open `.env.local` and fill in your values:

```
VITE_ANTHROPIC_API_KEY=sk-ant-your-key-here

VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Deploy to Vercel (free)

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → import your repo
3. In **Environment Variables**, add all the variables from `.env.local`
4. Click **Deploy** ✅

That's it — your game is live at a free `.vercel.app` URL!

---

## Firebase Security Rules (for production)

In the Firebase console → Realtime Database → Rules, replace the default with:

```json
{
  "rules": {
    "rooms": {
      "$roomCode": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

For a production app, tighten these to require authentication.

---

## Project structure

```
src/
  components/
    Lobby.jsx       — create or join a room
    WaitingRoom.jsx — room lobby before game starts
    GameBoard.jsx   — main game interface
  hooks/
    useToast.js     — toast notification hook
  lib/
    claude.js       — Anthropic API calls (generate rule, judge items, judge guesses)
    firebase.js     — Firebase initialization
    room.js         — room creation, joining, real-time sync
  App.jsx           — root component, screen routing
  main.jsx          — React entry point
  index.css         — global styles
```

## Cost

- **Firebase**: free tier supports ~1GB data, 10GB/month transfer — plenty for this game
- **Anthropic API**: ~$0.003 per game round (a few cents per 100 games)
- **Vercel hosting**: free for personal projects
