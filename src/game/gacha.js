import { CHARACTERS, RARITIES } from '../data/characters.js'

export const PULL_COST = 100
export const DUPLICATE_REFUND = 20
export const MAX_STARS = 5

// Roll a rarity using the odds table. `minRarity` (e.g. 'rare') restricts the
// pool to that tier and above, with odds re-normalized — used by the day-7
// guaranteed Rare+ bonus.
export function rollRarity(minRarity = null, rng = Math.random) {
  const order = ['common', 'rare', 'super_rare', 'legendary']
  let pool = order
  if (minRarity) {
    pool = order.slice(order.indexOf(minRarity))
  }
  const total = pool.reduce((sum, key) => sum + RARITIES[key].odds, 0)
  let roll = rng() * total
  for (const key of pool) {
    roll -= RARITIES[key].odds
    if (roll <= 0) return key
  }
  return pool[pool.length - 1]
}

export function rollCharacter(minRarity = null, rng = Math.random) {
  const rarity = rollRarity(minRarity, rng)
  const candidates = CHARACTERS.filter((c) => c.rarity === rarity)
  return candidates[Math.floor(rng() * candidates.length)]
}
