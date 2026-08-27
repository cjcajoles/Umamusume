// Daily bonus: days 1-6 give growing carrot rewards, day 7 gives a
// guaranteed Rare-or-better pull. After day 7 the cycle repeats but the
// streak keeps counting up.

export const DAILY_REWARDS = [30, 40, 50, 60, 70, 80, 'rare_pull']

export const todayString = () => {
  const d = new Date()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

const dateFromString = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function canClaimDaily(lastLoginDate) {
  return lastLoginDate !== todayString()
}

// Returns the streak the player will be on after claiming today.
export function nextStreak(lastLoginDate, loginStreak) {
  if (!lastLoginDate) return 1
  const last = dateFromString(lastLoginDate)
  const today = dateFromString(todayString())
  const diffDays = Math.round((today - last) / 86400000)
  if (diffDays === 1) return loginStreak + 1
  if (diffDays === 0) return loginStreak
  return 1 // missed a day — streak resets
}

// Day within the 7-day cycle (1..7) for a given streak count.
export const cycleDay = (streak) => ((streak - 1) % 7) + 1
