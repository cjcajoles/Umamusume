import { useState } from 'react'
import { RARITIES } from '../data/characters.js'

export function StarRow({ level }) {
  if (level <= 0) return null
  return (
    <div className="star-row" aria-label={`${level} stars`}>
      {'★'.repeat(level)}
    </div>
  )
}

// Card art: tries the character's imageAsset first (so real art can be
// dropped into public/art/ later), falls back to a colored placeholder.
export function CardArt({ character, locked = false }) {
  const [imgFailed, setImgFailed] = useState(false)
  const rarity = RARITIES[character.rarity]

  if (locked) {
    return (
      <div className="card-art card-art-locked">
        <span className="card-silhouette">🐴</span>
        <span className="card-locked-q">?</span>
      </div>
    )
  }

  if (!imgFailed) {
    return (
      <div className="card-art" style={{ '--rarity-color': rarity.color }}>
        <img
          src={character.imageAsset}
          alt={character.name}
          onError={() => setImgFailed(true)}
        />
      </div>
    )
  }

  return (
    <div className="card-art card-art-placeholder" style={{ '--rarity-color': rarity.color }}>
      <span className="card-emoji">{character.emoji}</span>
    </div>
  )
}

export default function CharacterCard({ character, starLevel = 0, locked = false, onClick, small = false }) {
  const rarity = RARITIES[character.rarity]
  return (
    <button
      type="button"
      className={`char-card rarity-${character.rarity} ${locked ? 'locked' : ''} ${small ? 'small' : ''}`}
      style={{ '--rarity-color': rarity.color }}
      onClick={onClick}
      disabled={!onClick}
    >
      <CardArt character={character} locked={locked} />
      <div className="char-card-name">{locked ? '???' : character.name}</div>
      {!locked && <div className="char-card-rarity">{rarity.label}</div>}
      {!locked && <StarRow level={starLevel} />}
    </button>
  )
}
