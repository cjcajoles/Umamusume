import { useEffect, useRef, useState } from 'react'

const ROUNDS = 3
const SPEED = 90 // marker speed, % of bar per second
const PERFECT_BONUS = 5 // extra carrots per perfect tap

// Accuracy from marker position: 1.0 at the center of the bar, 0 at the edges.
const accuracyAt = (pos) => 1 - Math.min(Math.abs(pos - 50) / 50, 1)

const ratingFor = (acc) => {
  if (acc >= 0.9) return { label: 'PERFECT!', cls: 'perfect' }
  if (acc >= 0.7) return { label: 'GREAT!', cls: 'great' }
  if (acc >= 0.4) return { label: 'GOOD!', cls: 'good' }
  return { label: 'NICE TRY!', cls: 'ok' }
}

export default function RaceScreen({ addCarrots, onNavigate }) {
  const [phase, setPhase] = useState('ready') // ready | running | between | done
  const [round, setRound] = useState(0)
  const [taps, setTaps] = useState([]) // accuracy per round
  const [lastRating, setLastRating] = useState(null)
  const [payout, setPayout] = useState(0)

  const posRef = useRef(0)
  const dirRef = useRef(1)
  const markerRef = useRef(null)
  const rafRef = useRef(null)
  const rewardedRef = useRef(false)

  // Animate the marker with rAF, writing straight to the DOM so the
  // ping-pong motion stays smooth without re-rendering every frame.
  useEffect(() => {
    if (phase !== 'running') return
    let prev = performance.now()
    const step = (now) => {
      const dt = (now - prev) / 1000
      prev = now
      let pos = posRef.current + dirRef.current * SPEED * dt
      if (pos >= 100) {
        pos = 100 - (pos - 100)
        dirRef.current = -1
      } else if (pos <= 0) {
        pos = -pos
        dirRef.current = 1
      }
      posRef.current = pos
      if (markerRef.current) {
        markerRef.current.style.left = `${pos}%`
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [phase])

  const startRound = () => {
    posRef.current = 0
    dirRef.current = 1
    setLastRating(null)
    setPhase('running')
  }

  const handleTap = () => {
    if (phase !== 'running') return
    cancelAnimationFrame(rafRef.current)
    const acc = accuracyAt(posRef.current)
    const newTaps = [...taps, acc]
    setTaps(newTaps)
    setLastRating(ratingFor(acc))

    if (newTaps.length >= ROUNDS) {
      // Payout: 10-50 carrots based on average accuracy, plus a small
      // bonus per perfect tap. There is no fail state — minimum is 10.
      const avg = newTaps.reduce((a, b) => a + b, 0) / newTaps.length
      const perfects = newTaps.filter((a) => a >= 0.9).length
      const carrots = Math.round(10 + avg * 40) + perfects * PERFECT_BONUS
      setPayout(carrots)
      if (!rewardedRef.current) {
        rewardedRef.current = true
        addCarrots(carrots)
      }
      setPhase('done')
    } else {
      setRound(newTaps.length)
      setPhase('between')
    }
  }

  const playAgain = () => {
    rewardedRef.current = false
    setTaps([])
    setRound(0)
    setPayout(0)
    setLastRating(null)
    setPhase('ready')
  }

  return (
    <div className="screen race-screen">
      <h2>🏁 Race Time!</h2>
      <p className="race-round-label">Round {Math.min(taps.length + 1, ROUNDS)} of {ROUNDS}</p>

      {phase === 'ready' && (
        <div className="race-center">
          <p className="race-help">
            Tap when the runner 🐴 is in the <strong>golden zone</strong> in the middle!
          </p>
          <button className="btn btn-race" onClick={startRound}>
            Start Round 1!
          </button>
        </div>
      )}

      {(phase === 'running' || phase === 'between' || phase === 'done') && (
        <div
          className="race-track-wrap"
          onPointerDown={phase === 'running' ? handleTap : undefined}
        >
          <div className="race-bar">
            <div className="race-zone-good" />
            <div className="race-zone-perfect" />
            <div className="race-marker" ref={markerRef}>
              🐴
            </div>
          </div>
          {phase === 'running' && <p className="race-tap-hint">TAP!</p>}
          {lastRating && (
            <p className={`race-rating ${lastRating.cls}`}>{lastRating.label}</p>
          )}
        </div>
      )}

      {phase === 'between' && (
        <div className="race-center">
          <button className="btn btn-race" onClick={startRound}>
            Start Round {round + 1}!
          </button>
        </div>
      )}

      {phase === 'done' && (
        <div className="race-center race-results">
          <h3>Race finished! 🎉</h3>
          <p className="race-payout">
            You earned <strong>🥕 {payout}</strong>!
          </p>
          <button className="btn btn-race" onClick={playAgain}>
            Race Again!
          </button>
          <button className="btn btn-home" onClick={() => onNavigate('home')}>
            🏠 Home
          </button>
        </div>
      )}

      {phase !== 'done' && (
        <button className="btn btn-back" onClick={() => onNavigate('home')}>
          ← Back
        </button>
      )}
    </div>
  )
}
