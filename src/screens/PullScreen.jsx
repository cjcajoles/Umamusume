import { useState } from 'react'
import { CardArt, StarRow } from '../components/CharacterCard.jsx'
import { RARITIES } from '../data/characters.js'
import { PULL_COST } from '../game/gacha.js'

// Shared reveal card — also used by the day-7 daily bonus pull.
export function PullReveal({ result, onDone, doneLabel = 'Yay!' }) {
  const [flipped, setFlipped] = useState(false)
  const rarity = RARITIES[result.character.rarity]

  return (
    <div className="pull-reveal">
      {!flipped ? (
        <button
          type="button"
          className={`pull-card-back rarity-${result.character.rarity}`}
          style={{ '--rarity-color': rarity.color }}
          onClick={() => setFlipped(true)}
        >
          <span className="pull-card-glow" />
          <span className="pull-card-q">?</span>
          <span className="pull-tap-hint">Tap to reveal!</span>
        </button>
      ) : (
        <div
          className={`pull-card-front rarity-${result.character.rarity}`}
          style={{ '--rarity-color': rarity.color }}
        >
          <div className="pull-rarity-label">{rarity.label}</div>
          <CardArt character={result.character} />
          <div className="pull-char-name">{result.character.name}</div>
          {result.isDuplicate ? (
            <div className="pull-dup-info">
              {result.atMaxStars ? (
                <p>Already at max stars! +🥕 {result.refund} back</p>
              ) : (
                <p>
                  Duplicate! ⭐ Star up! <StarRow level={result.newStarLevel} /> +🥕 {result.refund} back
                </p>
              )}
            </div>
          ) : (
            <div className="pull-new-badge">NEW!</div>
          )}
          <button className="btn btn-pull" onClick={onDone}>
            {doneLabel}
          </button>
        </div>
      )}
    </div>
  )
}

export default function PullScreen({ state, doPull, onNavigate }) {
  const [result, setResult] = useState(null)
  const canAfford = state.carrots >= PULL_COST

  const handlePull = () => {
    const r = doPull()
    if (r) setResult(r)
  }

  return (
    <div className="screen pull-screen">
      <h2>🎁 Character Pull</h2>
      <div className="carrot-balance">🥕 {state.carrots}</div>

      {result ? (
        <PullReveal result={result} onDone={() => setResult(null)} />
      ) : (
        <div className="pull-center">
          <div className="pull-odds">
            {Object.values(RARITIES).map((r) => (
              <div key={r.key} className="pull-odds-row" style={{ color: r.color }}>
                <span>{r.label}</span>
                <span>{Math.round(r.odds * 100)}%</span>
              </div>
            ))}
          </div>
          <button className="btn btn-pull big" onClick={handlePull} disabled={!canAfford}>
            Pull! (🥕 {PULL_COST})
          </button>
          {!canAfford && (
            <p className="pull-need-more">
              Need more carrots! Go race to earn some! 🏁
            </p>
          )}
        </div>
      )}

      <button className="btn btn-back" onClick={() => onNavigate('home')}>
        ← Back
      </button>
    </div>
  )
}
