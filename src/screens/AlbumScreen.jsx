import { useState } from 'react'
import CharacterCard, { CardArt, StarRow } from '../components/CharacterCard.jsx'
import { CHARACTERS, RARITIES } from '../data/characters.js'

function CharacterDetail({ character, starLevel, isFavorite, favoritesFull, onToggleFavorite, onClose }) {
  const rarity = RARITIES[character.rarity]
  return (
    <div className="detail-overlay" onClick={onClose}>
      <div
        className={`detail-card rarity-${character.rarity}`}
        style={{ '--rarity-color': rarity.color }}
        onClick={(e) => e.stopPropagation()}
      >
        <CardArt character={character} />
        <h3>{character.name}</h3>
        <div className="detail-rarity" style={{ color: rarity.color }}>
          {rarity.label}
        </div>
        <StarRow level={starLevel} />
        <p className="detail-bio">{character.bio}</p>
        <p className="detail-fact">
          <strong>🐎 Real horse fun fact:</strong> {character.realHorseFact}
        </p>
        <button
          className={`btn ${isFavorite ? 'btn-fav-on' : 'btn-fav-off'}`}
          onClick={() => onToggleFavorite(character.id)}
          disabled={!isFavorite && favoritesFull}
        >
          {isFavorite ? '💖 On Favorite Team' : favoritesFull ? 'Team is full (3 max)' : '🤍 Add to Favorite Team'}
        </button>
        <button className="btn btn-back" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

export default function AlbumScreen({ state, toggleFavorite, onNavigate }) {
  const [selectedId, setSelectedId] = useState(null)
  const unlockedCount = CHARACTERS.filter((c) => state.unlocked[c.id]).length
  const selected = CHARACTERS.find((c) => c.id === selectedId)

  return (
    <div className="screen album-screen">
      <h2>📖 Album</h2>
      <p className="album-progress">
        Collected: {unlockedCount} / {CHARACTERS.length}
      </p>

      <div className="album-grid">
        {CHARACTERS.map((c) => {
          const owned = state.unlocked[c.id]
          return (
            <CharacterCard
              key={c.id}
              character={c}
              locked={!owned}
              starLevel={owned?.starLevel ?? 0}
              onClick={owned ? () => setSelectedId(c.id) : undefined}
            />
          )
        })}
      </div>

      {selected && (
        <CharacterDetail
          character={selected}
          starLevel={state.unlocked[selected.id]?.starLevel ?? 0}
          isFavorite={state.favoriteTeamIds.includes(selected.id)}
          favoritesFull={state.favoriteTeamIds.length >= 3}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedId(null)}
        />
      )}

      <button className="btn btn-back" onClick={() => onNavigate('home')}>
        ← Back
      </button>
    </div>
  )
}
