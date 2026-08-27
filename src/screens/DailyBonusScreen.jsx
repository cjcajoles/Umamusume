import { useState } from 'react'
import { PullReveal } from './PullScreen.jsx'
import { DAILY_REWARDS, cycleDay, nextStreak } from '../game/daily.js'

export default function DailyBonusScreen({ state, dailyAvailable, claimDaily, doPull, onNavigate }) {
  const [claimed, setClaimed] = useState(null)
  const [pullResult, setPullResult] = useState(null)

  // Which day of the 7-day cycle is up next (or was just claimed).
  const upcomingStreak = claimed
    ? claimed.streak
    : dailyAvailable
      ? nextStreak(state.lastLoginDate, state.loginStreak)
      : state.loginStreak
  const activeDay = cycleDay(Math.max(upcomingStreak, 1))

  const handleClaim = () => {
    const result = claimDaily()
    if (!result) return
    setClaimed(result)
    if (result.type === 'rare_pull') {
      setPullResult(doPull({ free: true, minRarity: 'rare' }))
    }
  }

  return (
    <div className="screen daily-screen">
      <h2>🎉 Daily Bonus</h2>
      <p className="daily-streak">
        Login streak: <strong>{claimed ? claimed.streak : state.loginStreak} day{(claimed ? claimed.streak : state.loginStreak) === 1 ? '' : 's'}</strong>
      </p>

      <div className="daily-calendar">
        {DAILY_REWARDS.map((reward, i) => {
          const day = i + 1
          const isPast = day < activeDay || (day === activeDay && (claimed || !dailyAvailable) && upcomingStreak > 0)
          const isActive = day === activeDay && dailyAvailable && !claimed
          return (
            <div
              key={day}
              className={`daily-cell ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
            >
              <div className="daily-cell-day">Day {day}</div>
              <div className="daily-cell-reward">
                {reward === 'rare_pull' ? '🎁 Rare+!' : `🥕 ${reward}`}
              </div>
              {isPast && <div className="daily-cell-check">✓</div>}
            </div>
          )
        })}
      </div>

      {pullResult ? (
        <PullReveal result={pullResult} onDone={() => setPullResult(null)} />
      ) : claimed ? (
        <div className="daily-claimed">
          {claimed.type === 'carrots' ? (
            <p>
              You got <strong>🥕 {claimed.amount}</strong>! See you tomorrow! 👋
            </p>
          ) : (
            <p>You got a free Rare+ pull! 🎊</p>
          )}
        </div>
      ) : dailyAvailable ? (
        <button className="btn btn-daily big" onClick={handleClaim}>
          Claim Day {activeDay} Bonus!
        </button>
      ) : (
        <p className="daily-comeback">Already claimed today — come back tomorrow! 🌙</p>
      )}

      <button className="btn btn-back" onClick={() => onNavigate('home')}>
        ← Back
      </button>
    </div>
  )
}
