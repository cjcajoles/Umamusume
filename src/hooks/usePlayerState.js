import { useEffect, useState } from 'react'
import { PULL_COST, DUPLICATE_REFUND, MAX_STARS, rollCharacter } from '../game/gacha.js'
import { DAILY_REWARDS, canClaimDaily, cycleDay, nextStreak, todayString } from '../game/daily.js'

const SAVE_KEY = 'horse-girl-collection-save-v1'
const STARTING_CARROTS = 100

const defaultState = {
  carrots: STARTING_CARROTS,
  // { [characterId]: { starLevel: number } } — presence means unlocked
  unlocked: {},
  favoriteTeamIds: [],
  lastLoginDate: null,
  loginStreak: 0,
  totalPulls: 0,
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

export function usePlayerState() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state))
    } catch {
      // storage full or unavailable — play on without saving
    }
  }, [state])

  const addCarrots = (amount) => {
    setState((s) => ({ ...s, carrots: s.carrots + amount }))
  }

  // Performs one gacha pull. Returns the result object, or null if the
  // player can't afford it. `options.free` skips the cost (day-7 bonus),
  // `options.minRarity` guarantees a minimum tier.
  const doPull = (options = {}) => {
    const cost = options.free ? 0 : PULL_COST
    if (state.carrots < cost) return null

    const character = rollCharacter(options.minRarity)
    const owned = state.unlocked[character.id]
    const isDuplicate = Boolean(owned)
    const atMaxStars = isDuplicate && owned.starLevel >= MAX_STARS
    const newStarLevel = isDuplicate ? Math.min(owned.starLevel + 1, MAX_STARS) : 0
    const refund = isDuplicate ? DUPLICATE_REFUND : 0

    setState((s) => ({
      ...s,
      carrots: s.carrots - cost + refund,
      totalPulls: s.totalPulls + 1,
      unlocked: {
        ...s.unlocked,
        [character.id]: { starLevel: newStarLevel },
      },
    }))

    return { character, isDuplicate, atMaxStars, newStarLevel, refund }
  }

  const toggleFavorite = (characterId) => {
    setState((s) => {
      const ids = s.favoriteTeamIds
      if (ids.includes(characterId)) {
        return { ...s, favoriteTeamIds: ids.filter((id) => id !== characterId) }
      }
      if (ids.length >= 3) return s
      return { ...s, favoriteTeamIds: [...ids, characterId] }
    })
  }

  // Claims today's daily bonus. Returns a result describing the reward,
  // or null if already claimed today.
  const claimDaily = () => {
    if (!canClaimDaily(state.lastLoginDate)) return null

    const streak = nextStreak(state.lastLoginDate, state.loginStreak)
    const day = cycleDay(streak)
    const reward = DAILY_REWARDS[day - 1]

    setState((s) => ({
      ...s,
      lastLoginDate: todayString(),
      loginStreak: streak,
    }))

    if (reward === 'rare_pull') {
      return { type: 'rare_pull', day, streak }
    }
    addCarrots(reward)
    return { type: 'carrots', amount: reward, day, streak }
  }

  const dailyAvailable = canClaimDaily(state.lastLoginDate)

  return { state, addCarrots, doPull, toggleFavorite, claimDaily, dailyAvailable }
}
