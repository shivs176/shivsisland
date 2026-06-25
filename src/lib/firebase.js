import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const required = [
  'VITE_GROQ_API_KEY',
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_DATABASE_URL',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

const missing = required.filter(k => !import.meta.env[k])
if (missing.length > 0) {
  document.body.innerHTML = `
    <div style="font-family:monospace;padding:2rem;max-width:600px;margin:2rem auto;background:#fff3cd;border:1px solid #ffc107;border-radius:8px;">
      <h2 style="margin:0 0 1rem">⚠️ Missing .env.local file</h2>
      <p>The following environment variables are missing:</p>
      <ul style="margin:1rem 0">${missing.map(k => `<li><code>${k}</code></li>`).join('')}</ul>
      <p>Make sure you have a <strong>.env.local</strong> file inside the <strong>island-game</strong> folder with all your keys, then restart <code>npm run dev</code>.</p>
    </div>
  `
  throw new Error('Missing environment variables: ' + missing.join(', '))
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
