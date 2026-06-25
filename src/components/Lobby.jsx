import { useState } from 'react'
import { createRoom, joinRoom, generatePlayerId } from '../lib/room'

function IslandScene() {
  return (
    <svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 500, marginBottom: '0.5rem' }}>
      {/* Sky */}
      <rect width="500" height="220" fill="#87CEEB"/>
      {/* Sun */}
      <circle cx="430" cy="45" r="32" fill="#FFD60A" opacity="0.95"/>
      <circle cx="430" cy="45" r="24" fill="#FFE44D"/>
      {/* Clouds */}
      <ellipse cx="80" cy="40" rx="38" ry="18" fill="white" opacity="0.9"/>
      <ellipse cx="110" cy="32" rx="28" ry="16" fill="white" opacity="0.9"/>
      <ellipse cx="55" cy="38" rx="22" ry="13" fill="white" opacity="0.9"/>
      <ellipse cx="290" cy="55" rx="30" ry="14" fill="white" opacity="0.8"/>
      <ellipse cx="315" cy="48" rx="22" ry="12" fill="white" opacity="0.8"/>
      {/* Ocean */}
      <ellipse cx="250" cy="185" rx="240" ry="55" fill="#0077B6"/>
      <ellipse cx="250" cy="180" rx="230" ry="48" fill="#00B4D8"/>
      {/* Island */}
      <ellipse cx="250" cy="175" rx="155" ry="38" fill="#F5C842"/>
      <ellipse cx="250" cy="170" rx="145" ry="30" fill="#FFD60A"/>
      {/* Palm tree left */}
      <rect x="130" y="105" width="9" height="72" rx="4" fill="#8B5E3C"/>
      <ellipse cx="134" cy="100" rx="32" ry="18" fill="#2D6A35" transform="rotate(-15 134 100)"/>
      <ellipse cx="110" cy="108" rx="28" ry="12" fill="#3A8A42" transform="rotate(-30 110 108)"/>
      <ellipse cx="158" cy="108" rx="28" ry="12" fill="#3A8A42" transform="rotate(20 158 108)"/>
      <ellipse cx="134" cy="95" rx="20" ry="10" fill="#48A852"/>
      {/* Palm tree right */}
      <rect x="355" y="100" width="9" height="78" rx="4" fill="#8B5E3C"/>
      <ellipse cx="359" cy="95" rx="32" ry="18" fill="#2D6A35" transform="rotate(10 359 95)"/>
      <ellipse cx="335" cy="103" rx="28" ry="12" fill="#3A8A42" transform="rotate(-20 335 103)"/>
      <ellipse cx="383" cy="103" rx="28" ry="12" fill="#3A8A42" transform="rotate(30 383 103)"/>
      <ellipse cx="359" cy="90" rx="20" ry="10" fill="#48A852"/>

      {/* === MINION LEFT === */}
      {/* Body */}
      <ellipse cx="178" cy="158" rx="22" ry="26" fill="#FFD60A"/>
      {/* Overalls */}
      <rect x="162" y="162" width="32" height="20" rx="4" fill="#3B5BA5"/>
      <rect x="168" y="155" width="8" height="10" rx="2" fill="#3B5BA5"/>
      <rect x="182" y="155" width="8" height="10" rx="2" fill="#3B5BA5"/>
      {/* Buckles */}
      <rect x="170" y="156" width="4" height="3" rx="1" fill="#FFD60A"/>
      <rect x="184" y="156" width="4" height="3" rx="1" fill="#FFD60A"/>
      {/* Head */}
      <ellipse cx="178" cy="133" rx="20" ry="22" fill="#FFD60A"/>
      {/* Goggles strap */}
      <rect x="158" y="128" width="40" height="10" rx="5" fill="#888"/>
      {/* Goggles */}
      <circle cx="178" cy="133" r="11" fill="white" stroke="#888" strokeWidth="2"/>
      <circle cx="178" cy="133" r="7" fill="#6EC6F5"/>
      <circle cx="178" cy="133" r="4" fill="#1A1A2E"/>
      <circle cx="180" cy="131" r="1.5" fill="white"/>
      {/* Smile */}
      <path d="M171 143 Q178 150 185 143" stroke="#8B5E3C" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Arms */}
      <ellipse cx="155" cy="162" rx="7" ry="12" fill="#FFD60A" transform="rotate(20 155 162)"/>
      <ellipse cx="201" cy="162" rx="7" ry="12" fill="#FFD60A" transform="rotate(-20 201 162)"/>
      {/* Hands wave */}
      <circle cx="150" cy="152" r="6" fill="#FFD60A"/>
      {/* Legs */}
      <rect x="166" y="178" width="10" height="14" rx="4" fill="#3B5BA5"/>
      <rect x="180" y="178" width="10" height="14" rx="4" fill="#3B5BA5"/>
      {/* Shoes */}
      <ellipse cx="171" cy="193" rx="8" ry="5" fill="#1A1A2E"/>
      <ellipse cx="185" cy="193" rx="8" ry="5" fill="#1A1A2E"/>

      {/* === MINION RIGHT === */}
      <ellipse cx="322" cy="160" rx="20" ry="24" fill="#FFD60A"/>
      <rect x="308" y="163" width="28" height="18" rx="4" fill="#3B5BA5"/>
      <rect x="313" y="157" width="7" height="9" rx="2" fill="#3B5BA5"/>
      <rect x="326" y="157" width="7" height="9" rx="2" fill="#3B5BA5"/>
      <rect x="315" y="158" width="4" height="3" rx="1" fill="#FFD60A"/>
      <rect x="327" y="158" width="4" height="3" rx="1" fill="#FFD60A"/>
      <ellipse cx="322" cy="136" rx="18" ry="20" fill="#FFD60A"/>
      <rect x="304" y="131" width="36" height="9" rx="4" fill="#888"/>
      {/* Two eyes goggles */}
      <ellipse cx="316" cy="135" rx="8" ry="8" fill="white" stroke="#888" strokeWidth="2"/>
      <ellipse cx="330" cy="135" rx="8" ry="8" fill="white" stroke="#888" strokeWidth="2"/>
      <circle cx="316" cy="135" r="5" fill="#6EC6F5"/>
      <circle cx="330" cy="135" r="5" fill="#6EC6F5"/>
      <circle cx="316" cy="135" r="3" fill="#1A1A2E"/>
      <circle cx="330" cy="135" r="3" fill="#1A1A2E"/>
      <circle cx="317" cy="134" r="1" fill="white"/>
      <circle cx="331" cy="134" r="1" fill="white"/>
      <path d="M315 145 Q322 151 329 145" stroke="#8B5E3C" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <ellipse cx="301" cy="163" rx="6" ry="11" fill="#FFD60A" transform="rotate(20 301 163)"/>
      <ellipse cx="343" cy="160" rx="6" ry="11" fill="#FFD60A" transform="rotate(-25 343 160)"/>
      <circle cx="345" cy="150" r="5" fill="#FFD60A"/>
      <rect x="311" y="179" width="9" height="12" rx="4" fill="#3B5BA5"/>
      <rect x="324" y="179" width="9" height="12" rx="4" fill="#3B5BA5"/>
      <ellipse cx="315" cy="192" rx="7" ry="4" fill="#1A1A2E"/>
      <ellipse cx="329" cy="192" rx="7" ry="4" fill="#1A1A2E"/>

      {/* === MONKEY === */}
      <ellipse cx="230" cy="108" rx="14" ry="16" fill="#A0522D"/>
      <ellipse cx="230" cy="102" rx="12" ry="12" fill="#A0522D"/>
      <ellipse cx="230" cy="106" rx="8" ry="7" fill="#D2956A"/>
      <circle cx="225" cy="100" r="4" fill="#A0522D"/>
      <circle cx="235" cy="100" r="4" fill="#A0522D"/>
      <circle cx="225" cy="100" r="2.5" fill="#D2956A"/>
      <circle cx="235" cy="100" r="2.5" fill="#D2956A"/>
      <circle cx="225" cy="101" r="1.5" fill="#1A1A2E"/>
      <circle cx="235" cy="101" r="1.5" fill="#1A1A2E"/>
      <path d="M226 109 Q230 112 234 109" stroke="#8B4513" strokeWidth="1.5" fill="none"/>
      <ellipse cx="218" cy="100" rx="5" ry="6" fill="#D2956A"/>
      <ellipse cx="242" cy="100" rx="5" ry="6" fill="#D2956A"/>
      {/* Tail */}
      <path d="M244 118 Q260 110 255 98 Q250 88 242 92" stroke="#A0522D" strokeWidth="4" fill="none" strokeLinecap="round"/>
      {/* Arms holding coconut */}
      <ellipse cx="218" cy="116" rx="5" ry="10" fill="#A0522D" transform="rotate(30 218 116)"/>
      <ellipse cx="242" cy="116" rx="5" ry="10" fill="#A0522D" transform="rotate(-30 242 116)"/>
      <circle cx="230" cy="122" r="8" fill="#8B5E3C"/>
      <circle cx="230" cy="122" r="5" fill="#6B3F2A"/>

      {/* === PANDA === */}
      <ellipse cx="270" cy="155" rx="18" ry="20" fill="white"/>
      <ellipse cx="270" cy="142" rx="16" ry="15" fill="white"/>
      <ellipse cx="261" cy="139" rx="8" ry="8" fill="#1A1A2E"/>
      <ellipse cx="279" cy="139" rx="8" ry="8" fill="#1A1A2E"/>
      <circle cx="261" cy="139" r="4" fill="white"/>
      <circle cx="279" cy="139" r="4" fill="white"/>
      <circle cx="261" cy="140" r="2.5" fill="#1A1A2E"/>
      <circle cx="279" cy="140" r="2.5" fill="#1A1A2E"/>
      <circle cx="262" cy="139" r="1" fill="white"/>
      <circle cx="280" cy="139" r="1" fill="white"/>
      <ellipse cx="270" cy="148" rx="6" ry="5" fill="#FFB6C1"/>
      <circle cx="267" cy="147" r="1.5" fill="#1A1A2E"/>
      <circle cx="273" cy="147" r="1.5" fill="#1A1A2E"/>
      <path d="M266 151 Q270 155 274 151" stroke="#888" strokeWidth="1.5" fill="none"/>
      <ellipse cx="256" cy="137" rx="6" ry="6" fill="#1A1A2E"/>
      <ellipse cx="284" cy="137" rx="6" ry="6" fill="#1A1A2E"/>
      <ellipse cx="256" cy="162" rx="8" ry="6" fill="#1A1A2E" transform="rotate(-20 256 162)"/>
      <ellipse cx="284" cy="162" rx="8" ry="6" fill="#1A1A2E" transform="rotate(20 284 162)"/>
      <ellipse cx="252" cy="158" rx="10" ry="7" fill="white"/>
      <ellipse cx="288" cy="158" rx="10" ry="7" fill="white"/>
      <ellipse cx="265" cy="172" rx="7" ry="5" fill="#1A1A2E"/>
      <ellipse cx="275" cy="172" rx="7" ry="5" fill="#1A1A2E"/>

      {/* Stars / sparkles */}
      <text x="68" y="85" fontSize="14" fill="#FFD60A">✦</text>
      <text x="420" y="100" fontSize="12" fill="#FFD60A">✦</text>
      <text x="390" y="65" fontSize="10" fill="white">★</text>
    </svg>
  )
}

export default function Lobby({ onEnterRoom }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [mode, setMode] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleCreate() {
    if (!name.trim()) { setError('Enter your name first.'); return }
    setLoading(true); setError('')
    try {
      const playerId = generatePlayerId()
      const roomCode = await createRoom(playerId, name.trim())
      onEnterRoom({ playerId, playerName: name.trim(), roomCode, isHost: true })
    } catch (e) { setError(e.message) }
    setLoading(false)
  }

  async function handleJoin() {
    if (!name.trim()) { setError('Enter your name first.'); return }
    if (!code.trim()) { setError('Enter a room code.'); return }
    setLoading(true); setError('')
    try {
      const playerId = generatePlayerId()
      await joinRoom(code.trim().toUpperCase(), playerId, name.trim())
      onEnterRoom({ playerId, playerName: name.trim(), roomCode: code.trim().toUpperCase(), isHost: false })
    } catch (e) { setError(e.message) }
    setLoading(false)
  }

  return (
    <div className="page" style={{ background: 'linear-gradient(180deg, #87CEEB 0%, #FFF8E7 60%)', minHeight: '100vh' }}>
      <IslandScene />
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.4rem', color: '#0077B6', textShadow: '2px 2px 0px #FFD60A' }}>
          🏝️ Shiv's Island
        </h1>
        <p style={{ color: '#5A5549', fontSize: '15px', marginTop: '4px' }}>
          Welcome! Find the secret rule to win 🎉
        </p>
      </div>

      <div className="card">
        <div className="flex-col" style={{ gap: '10px' }}>
          <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Your name</label>
          <input type="text" placeholder="What's your name?" value={name} onChange={e => setName(e.target.value)} maxLength={20} autoFocus onKeyDown={e => { if (e.key === 'Enter' && mode === 'create') handleCreate(); if (e.key === 'Enter' && mode === 'join') handleJoin() }} />
        </div>

        {!mode && (
          <div className="flex-col mt-lg" style={{ gap: '10px' }}>
            <button className="btn-primary btn-full" onClick={() => setMode('create')}>🎮 Create a room</button>
            <button className="btn-secondary btn-full" onClick={() => setMode('join')}>🚪 Join a room</button>
          </div>
        )}

        {mode === 'create' && (
          <div className="flex-col mt-lg" style={{ gap: '10px' }}>
            <button className="btn-primary btn-full" onClick={handleCreate} disabled={loading}>
              {loading ? <><span className="spinner" /> Creating…</> : '🎮 Create room & start'}
            </button>
            <button className="btn-ghost btn-full btn-sm" onClick={() => setMode(null)}>← Back</button>
          </div>
        )}

        {mode === 'join' && (
          <div className="flex-col mt-lg" style={{ gap: '10px' }}>
            <input type="text" placeholder="Room code (e.g. XK7R2)" value={code} onChange={e => setCode(e.target.value.toUpperCase())} maxLength={5} style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: '600', textAlign: 'center', fontSize: '1.2rem' }} onKeyDown={e => { if (e.key === 'Enter') handleJoin() }} />
            <button className="btn-primary btn-full" onClick={handleJoin} disabled={loading}>
              {loading ? <><span className="spinner" /> Joining…</> : '🚪 Join game'}
            </button>
            <button className="btn-ghost btn-full btn-sm" onClick={() => setMode(null)}>← Back</button>
          </div>
        )}

        {error && <p style={{ color: 'var(--sunset)', fontSize: '13px', marginTop: '10px', textAlign: 'center' }}>{error}</p>}
      </div>

      <p className="text-muted" style={{ marginTop: '1rem', fontSize: '12px', textAlign: 'center' }}>
        Free to play · AI-powered · Multiplayer 🐒🐼
      </p>
    </div>
  )
}
