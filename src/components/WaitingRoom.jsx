import { useState } from 'react'
import { generateRuleAndFirstWord } from '../lib/claude'
import { startGame } from '../lib/room'

export default function WaitingRoom({ room, roomCode, playerId, onCopy }) {
  const [starting, setStarting] = useState(false)
  const players = room.players ? Object.entries(room.players) : []
  const isHost = room.hostId === playerId

  async function handleStart() {
    setStarting(true)
    try {
      const { rule, category } = await generateRuleAndFirstWord()
      const playerIds = players.map(([id]) => id)
      await startGame(roomCode, rule, category, playerIds)
    } catch (e) {
      alert('Failed to start: ' + e.message)
      setStarting(false)
    }
  }

  return (
    <div className="page" style={{ background: 'linear-gradient(180deg, #87CEEB 0%, #FFF8E7 60%)', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '1.5rem', marginTop: '1rem' }}>
        <div style={{ fontSize: '2.5rem' }}>🏝️</div>
        <h2>Shiv's Island</h2>
        <p className="text-muted" style={{ marginTop: '4px' }}>Waiting for players to join…</p>
      </div>

      <div className="card">
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <p className="text-muted" style={{ marginBottom: '8px' }}>Share this room code with friends</p>
          <div onClick={onCopy} title="Click to copy" style={{ fontSize: '2.4rem', fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: '0.18em', color: 'var(--ocean)', cursor: 'pointer' }}>
            {roomCode}
          </div>
          <button className="btn-ghost btn-sm" style={{ marginTop: '8px' }} onClick={onCopy}>📋 Copy code</button>
        </div>

        <div className="divider" />

        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '10px' }}>Players in room ({players.length})</p>
        <div className="flex" style={{ flexWrap: 'wrap', gap: '8px' }}>
          {players.map(([pid, p]) => (
            <div key={pid} className="player-chip">
              <div className="player-avatar">{p.name.slice(0, 2).toUpperCase()}</div>
              {p.name}
              {pid === room.hostId && <span className="tag tag-ocean" style={{ marginLeft: '2px' }}>host</span>}
            </div>
          ))}
        </div>

        {isHost && (
          <>
            <div className="divider" />
            <div style={{ background: 'var(--ocean-light)', borderRadius: 'var(--radius)', padding: '12px', marginBottom: '12px', fontSize: '13px', color: 'var(--ocean)' }}>
              <strong>How to play:</strong> AI says a word → each player says a word → AI judges ✅/❌ → use hints 💡 wisely → guess the secret rule to win!
            </div>
            <button className="btn-primary btn-full" onClick={handleStart} disabled={starting}>
              {starting ? <><span className="spinner" /> AI is picking a rule…</> : `🚀 Start game (${players.length} player${players.length !== 1 ? 's' : ''})`}
            </button>
          </>
        )}
        {!isHost && <p className="text-muted" style={{ textAlign: 'center', marginTop: '1rem' }}>Waiting for the host to start…</p>}
      </div>
    </div>
  )
}
