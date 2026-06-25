import { useState, useRef, useEffect, useCallback } from 'react'
import { judgeWord, getAIWord, getHint, judgeRuleGuess, generateRuleAndFirstWord } from '../lib/claude'
import { addWord, addAIWord, advanceTurn, useHint, addHintToLog, recordWin, resetGame } from '../lib/room'

export default function GameBoard({ room, roomCode, playerId, playerName, showToast }) {
  const [wordInput, setWordInput] = useState('')
  const [guessInput, setGuessInput] = useState('')
  const [aiThinking, setAiThinking] = useState(false)
  const [playerLoading, setPlayerLoading] = useState(false)
  const [restarting, setRestarting] = useState(false)
  const [showGuess, setShowGuess] = useState(false)
  const aiTurnRunning = useRef(false)
  const listEndRef = useRef(null)

  const words = room.words
    ? Object.entries(room.words).map(([id, v]) => ({ id, ...v })).sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0))
    : []

  const players = room.players ? Object.entries(room.players).map(([id, p]) => ({ id, ...p })) : []
  const playerIds = players.map(p => p.id)
  const turnOrder = room.turnOrder || ['ai', ...playerIds]
  const currentTurn = room.currentTurn
  const currentTurnIndex = room.currentTurnIndex ?? 0
  const isMyTurn = currentTurn === playerId
  const isAITurn = currentTurn === 'ai'
  const isFinished = room.status === 'finished'
  const hintsUsed = room.hintsUsed || 0
  const hintsLeft = (room.hintsMax || 3) - hintsUsed
  const isHost = room.hostId === playerId
  const allWords = words.filter(w => !w.isHint).map(w => w.word)

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [words.length])

  // AI turn: only host triggers it, use ref to prevent double-firing
  useEffect(() => {
    if (!isAITurn || isFinished || room.status !== 'playing' || !isHost) return
    if (aiTurnRunning.current) return
    aiTurnRunning.current = true

    const run = async () => {
      setAiThinking(true)
      try {
        // Pass fresh words directly from room state
        const usedWords = room.words
          ? Object.values(room.words).filter(w => !w.isHint).map(w => w.word)
          : []
        const { word } = await getAIWord(room.rule, usedWords)
        await addAIWord(roomCode, word)
        await advanceTurn(roomCode, turnOrder, currentTurnIndex)
      } catch (e) {
        showToast('AI error: ' + e.message)
      }
      setAiThinking(false)
      aiTurnRunning.current = false
    }

    run()
  }, [currentTurn, isFinished, room.status])

  async function handleSubmitWord() {
    const word = wordInput.trim()
    if (!word || playerLoading || !isMyTurn) return
    setWordInput('')
    setPlayerLoading(true)
    try {
      const { allowed, reaction } = await judgeWord(room.rule, word, allWords)
      await addWord(roomCode, playerId, playerName, word, allowed, reaction)
      await advanceTurn(roomCode, turnOrder, currentTurnIndex)
    } catch (e) {
      showToast('Error: ' + e.message)
    }
    setPlayerLoading(false)
  }

  async function handleHint() {
    if (hintsLeft <= 0 || playerLoading || aiThinking) return
    setPlayerLoading(true)
    try {
      const { hint } = await getHint(room.rule, hintsUsed, allWords)
      await useHint(roomCode, hintsUsed)
      await addHintToLog(roomCode, hint)
    } catch (e) {
      showToast('Error: ' + e.message)
    }
    setPlayerLoading(false)
  }

  async function handleGuessRule() {
    const guess = guessInput.trim()
    if (!guess || playerLoading) return
    setGuessInput('')
    setPlayerLoading(true)
    try {
      const { correct, response } = await judgeRuleGuess(room.rule, guess)
      if (correct) {
        await recordWin(roomCode, playerId, playerName)
        showToast('🎉 You got it!')
      } else {
        showToast('❌ ' + response)
      }
    } catch (e) {
      showToast('Error: ' + e.message)
    }
    setPlayerLoading(false)
    setShowGuess(false)
  }

  async function handlePlayAgain() {
    setRestarting(true)
    try {
      const { rule, category } = await generateRuleAndFirstWord()
      await resetGame(roomCode, rule, category, playerIds)
    } catch (e) {
      showToast('Error: ' + e.message)
    }
    setRestarting(false)
  }

  function getCurrentTurnName() {
    if (isAITurn) return '🤖 AI Host'
    const p = players.find(p => p.id === currentTurn)
    return p ? p.name : '?'
  }

  const anyLoading = playerLoading || aiThinking

  return (
    <div className="page" style={{ background: 'linear-gradient(180deg, #87CEEB 0%, #FFF8E7 60%)', minHeight: '100vh', paddingBottom: '2rem' }}>

      {/* Header */}
      <div style={{ width: '100%', maxWidth: 700, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow)', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <h2 style={{ margin: 0, color: 'var(--ocean)' }}>🏝️ Shiv's Island</h2>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
            Room <strong style={{ letterSpacing: '0.08em' }}>{roomCode}</strong>
            {room.ruleCategory && <span className="tag tag-sand" style={{ marginLeft: '8px' }}>{room.ruleCategory}</span>}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {players.map(p => (
            <div key={p.id} className={`player-chip ${p.id === currentTurn ? 'active-player' : ''}`}>
              <div className="player-avatar">{p.name.slice(0, 2).toUpperCase()}</div>
              {p.name}
              {p.score > 0 && <span className="tag tag-palm">🏆{p.score}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Turn indicator */}
      {!isFinished && (
        <div style={{
          width: '100%', maxWidth: 700, padding: '10px 16px', marginBottom: '10px',
          borderRadius: 'var(--radius)', textAlign: 'center', fontWeight: 600, fontSize: '14px',
          background: isMyTurn ? '#E0F4FF' : isAITurn ? '#FFF9DB' : 'white',
          border: `1px solid ${isMyTurn ? 'var(--ocean)' : isAITurn ? '#FFD60A' : 'var(--border)'}`,
        }}>
          {isAITurn
            ? <><span className="spinner" style={{ marginRight: 8 }} />AI Host is choosing a word…</>
            : isMyTurn
            ? '👉 Your turn! Say a word below.'
            : `⏳ Waiting for ${getCurrentTurnName()} to say a word…`
          }
        </div>
      )}

      {/* Words log */}
      <div className="card card-wide" style={{ padding: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minHeight: 180, maxHeight: 320, overflowY: 'auto' }}>
          {words.length === 0 && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', gap: '8px', padding: '2rem' }}>
              <span style={{ fontSize: '2rem' }}>🎒</span>
              <p style={{ fontSize: '14px' }}>Game starting…</p>
            </div>
          )}
          {words.map(w => (
            <div key={w.id} className={`item-row ${w.isHint ? 'hint-row' : w.isAiWord ? 'ai-word' : w.allowed ? 'allowed' : 'denied'}`}>
              <span style={{ fontSize: '20px', flexShrink: 0 }}>
                {w.isHint ? '💡' : w.isAiWord ? '🤖' : w.allowed ? '✅' : '❌'}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontWeight: 700, fontSize: '16px' }}>{w.word}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{w.playerName}</span>
                </div>
                {w.reaction && <p style={{ fontSize: '12px', color: 'var(--text-mid)', marginTop: '2px' }}>{w.reaction}</p>}
              </div>
            </div>
          ))}
          <div ref={listEndRef} />
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <span className="tag tag-palm">✅ {words.filter(w => !w.isHint && !w.isAiWord && w.allowed).length} match</span>
        <span className="tag tag-sunset">❌ {words.filter(w => !w.isHint && !w.isAiWord && !w.allowed).length} no match</span>
        <span className="tag tag-yellow">💡 {hintsLeft} hint{hintsLeft !== 1 ? 's' : ''} left</span>
      </div>

      {/* Finished */}
      {isFinished && (
        <div className="card" style={{ textAlign: 'center', marginBottom: '1rem', background: '#FFF9DB', border: '1px solid #FFD60A' }}>
          <p style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '4px' }}>🎉 {room.winnerName} won!</p>
          <p style={{ fontSize: '13px', color: 'var(--text-mid)', marginBottom: '1rem' }}>
            The secret rule was: <strong>{room.rule}</strong>
          </p>
          {isHost && (
            <button className="btn-primary" onClick={handlePlayAgain} disabled={restarting}>
              {restarting ? <><span className="spinner" /> Getting new rule…</> : '🔄 Play again'}
            </button>
          )}
          {!isHost && <p className="text-muted">Waiting for host to start a new round…</p>}
        </div>
      )}

      {/* Input area */}
      {!isFinished && (
        <div className="card card-wide" style={{ padding: '1rem' }}>

          {/* Word input — always visible but disabled when not your turn */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            <input
              type="text"
              placeholder={isMyTurn ? 'Say a word…' : `Waiting for ${getCurrentTurnName()}…`}
              value={wordInput}
              onChange={e => setWordInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSubmitWord() }}
              disabled={!isMyTurn || playerLoading}
              style={{ flex: 1, opacity: isMyTurn ? 1 : 0.5 }}
            />
            <button
              className="btn-primary"
              onClick={handleSubmitWord}
              disabled={!isMyTurn || playerLoading || !wordInput.trim()}
            >
              {playerLoading ? <span className="spinner" /> : 'Say it →'}
            </button>
          </div>

          {/* Hint + Guess buttons — always available */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className="btn-hint"
              onClick={handleHint}
              disabled={hintsLeft <= 0 || anyLoading}
            >
              💡 Hint ({hintsLeft} left)
            </button>
            <button
              className="btn-danger"
              onClick={() => setShowGuess(!showGuess)}
              disabled={anyLoading}
            >
              🎯 Guess the rule
            </button>
          </div>

          {/* Rule guess input */}
          {showGuess && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
              <input
                type="text"
                placeholder="What is the secret rule?"
                value={guessInput}
                onChange={e => setGuessInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleGuessRule() }}
                disabled={playerLoading}
                style={{ flex: 1 }}
                autoFocus
              />
              <button
                className="btn-danger"
                onClick={handleGuessRule}
                disabled={playerLoading || !guessInput.trim()}
              >
                {playerLoading ? <span className="spinner" /> : 'Guess!'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
