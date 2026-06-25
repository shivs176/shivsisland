import { db } from './firebase'
import { ref, set, get, push, update, onValue, serverTimestamp, off } from 'firebase/database'

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export function generatePlayerId() {
  return Math.random().toString(36).slice(2, 10)
}

export async function createRoom(playerId, playerName) {
  const code = generateRoomCode()
  await set(ref(db, `rooms/${code}`), {
    code, status: 'waiting', createdAt: serverTimestamp(),
    hostId: playerId, rule: null, ruleCategory: null,
    currentTurn: 'ai', turnOrder: [], hintsUsed: 0, hintsMax: 3,
    winner: null, winnerName: null, words: {},
    players: { [playerId]: { name: playerName, joinedAt: serverTimestamp(), score: 0, isHost: true } },
  })
  return code
}

export async function joinRoom(code, playerId, playerName) {
  const snap = await get(ref(db, `rooms/${code}`))
  if (!snap.exists()) throw new Error('Room not found. Check the code and try again.')
  const room = snap.val()
  if (room.status === 'finished') throw new Error('This game has already ended.')
  await update(ref(db, `rooms/${code}/players/${playerId}`), { name: playerName, joinedAt: serverTimestamp(), score: 0, isHost: false })
  return room
}

// No firstWord here — GameBoard's useEffect handles the AI's first word automatically
export async function startGame(code, rule, ruleCategory, playerIds) {
  const turnOrder = ['ai', ...playerIds]
  await update(ref(db, `rooms/${code}`), {
    status: 'playing', rule, ruleCategory,
    currentTurn: 'ai', currentTurnIndex: 0,
    turnOrder, hintsUsed: 0, startedAt: serverTimestamp(),
    words: {}, winner: null, winnerName: null,
  })
}

export async function addWord(code, playerId, playerName, word, allowed, reaction) {
  await push(ref(db, `rooms/${code}/words`), {
    playerId, playerName, word, allowed, reaction,
    isAiWord: false, timestamp: serverTimestamp(),
  })
}

export async function addAIWord(code, word) {
  await push(ref(db, `rooms/${code}/words`), {
    playerId: 'ai', playerName: '🤖 AI Host',
    word, allowed: true, reaction: 'Watch closely…',
    isAiWord: true, timestamp: serverTimestamp(),
  })
}

export async function advanceTurn(code, turnOrder, currentTurnIndex) {
  const nextIndex = (currentTurnIndex + 1) % turnOrder.length
  const nextTurn = turnOrder[nextIndex]
  await update(ref(db, `rooms/${code}`), { currentTurn: nextTurn, currentTurnIndex: nextIndex })
}

export async function useHint(code, hintsUsed) {
  await update(ref(db, `rooms/${code}`), { hintsUsed: hintsUsed + 1 })
}

export async function addHintToLog(code, hint) {
  await push(ref(db, `rooms/${code}/words`), {
    playerId: 'hint', playerName: '💡 Hint', word: hint,
    allowed: null, reaction: '', isHint: true, timestamp: serverTimestamp(),
  })
}

export async function recordWin(code, playerId, playerName) {
  await update(ref(db, `rooms/${code}`), { status: 'finished', winner: playerId, winnerName: playerName, finishedAt: serverTimestamp() })
  const scoreRef = ref(db, `rooms/${code}/players/${playerId}/score`)
  const snap = await get(scoreRef)
  await set(scoreRef, (snap.val() || 0) + 1)
}

// No firstWord here either — same reason
export async function resetGame(code, rule, ruleCategory, playerIds) {
  const turnOrder = ['ai', ...playerIds]
  await update(ref(db, `rooms/${code}`), {
    status: 'playing', rule, ruleCategory,
    currentTurn: 'ai', currentTurnIndex: 0,
    turnOrder, hintsUsed: 0, startedAt: serverTimestamp(),
    words: {}, winner: null, winnerName: null,
  })
}

export function subscribeRoom(code, callback) {
  const roomRef = ref(db, `rooms/${code}`)
  onValue(roomRef, snap => { if (snap.exists()) callback(snap.val()) })
  return () => off(roomRef)
}
