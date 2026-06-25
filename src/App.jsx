import { useState, useEffect } from 'react'
import Lobby from './components/Lobby'
import WaitingRoom from './components/WaitingRoom'
import GameBoard from './components/GameBoard'
import { subscribeRoom } from './lib/room'
import { useToast } from './hooks/useToast'

export default function App() {
  const [session, setSession] = useState(null) // { playerId, playerName, roomCode, isHost }
  const [room, setRoom] = useState(null)
  const { toast, showToast } = useToast()

  useEffect(() => {
    if (!session) return
    const unsub = subscribeRoom(session.roomCode, setRoom)
    return unsub
  }, [session?.roomCode])

  function handleEnterRoom(sessionData) {
    setSession(sessionData)
  }

  function handleCopyCode() {
    navigator.clipboard.writeText(session.roomCode).then(() => {
      showToast('Room code copied!')
    })
  }

  let screen = 'lobby'
  if (session && room) {
    if (room.status === 'waiting') screen = 'waiting'
    else screen = 'game'
  } else if (session && !room) {
    screen = 'loading'
  }

  return (
    <>
      {screen === 'lobby' && <Lobby onEnterRoom={handleEnterRoom} />}

      {screen === 'loading' && (
        <div className="page" style={{ alignItems: 'center', justifyContent: 'center' }}>
          <span className="spinner" style={{ width: 28, height: 28 }} />
        </div>
      )}

      {screen === 'waiting' && (
        <WaitingRoom
          room={room}
          roomCode={session.roomCode}
          playerId={session.playerId}
          onCopy={handleCopyCode}
        />
      )}

      {screen === 'game' && (
        <GameBoard
          room={room}
          roomCode={session.roomCode}
          playerId={session.playerId}
          playerName={session.playerName}
          showToast={showToast}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
