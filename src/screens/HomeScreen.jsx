import CharacterCard from '../components/CharacterCard.jsx'
import { getCharacter } from '../data/characters.js'

export default function HomeScreen({ state, dailyAvailable, onNavigate }) {
  const team = state.favoriteTeamIds.map(getCharacter).filter(Boolean)

  return (
    <div className="screen home-screen">
      <h1 className="app-title">
        🐴 Horse Girl <span>Collection</span>
      </h1>

      <div className="carrot-balance big">🥕 {state.carrots}</div>

      <div className="team-area">
        <h2>My Favorite Team</h2>
        {team.length === 0 ? (
          <p className="team-empty">
            No team yet! Pull some characters and pick favorites in the Album. 💖
          </p>
        ) : (
          <div className="team-row">
            {team.map((c) => (
              <CharacterCard
                key={c.id}
                character={c}
                starLevel={state.unlocked[c.id]?.starLevel ?? 0}
                small
              />
            ))}
          </div>
        )}
      </div>

      <div className="home-buttons">
        <button className="btn btn-race" onClick={() => onNavigate('race')}>
          🏁 Race
        </button>
        <button className="btn btn-pull" onClick={() => onNavigate('pull')}>
          🎁 Pull
        </button>
        <button className="btn btn-album" onClick={() => onNavigate('album')}>
          📖 Album
        </button>
        {dailyAvailable && (
          <button className="btn btn-daily" onClick={() => onNavigate('daily')}>
            🎉 Daily Bonus!
          </button>
        )}
      </div>
    </div>
  )
}
