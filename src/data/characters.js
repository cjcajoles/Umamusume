// Character roster — all names are original (no official Umamusume content).
// To swap in real art later: drop image files into public/art/ using the
// imageAsset paths below. No code changes needed — the app automatically
// shows the image if the file exists, or the colored placeholder if not.

export const RARITIES = {
  common: { key: 'common', label: 'Common', color: '#8a94a6', odds: 0.6 },
  rare: { key: 'rare', label: 'Rare', color: '#4a90d9', odds: 0.3 },
  super_rare: { key: 'super_rare', label: 'Super Rare', color: '#9b59d0', odds: 0.08 },
  legendary: { key: 'legendary', label: 'Legendary', color: '#e6a817', odds: 0.02 },
}

export const CHARACTERS = [
  // ----- Commons (7) -----
  {
    id: 'clover-trot',
    name: 'Clover Trot',
    rarity: 'common',
    emoji: '🍀',
    bio: 'A cheerful runner who believes every race is lucky if you smile the whole way.',
    realHorseFact: 'Horses can sleep both standing up and lying down!',
    imageAsset: 'art/clover-trot.png',
  },
  {
    id: 'maple-canter',
    name: 'Maple Canter',
    rarity: 'common',
    emoji: '🍁',
    bio: 'Loves autumn mornings and warm pancakes. Runs best after a big breakfast.',
    realHorseFact: 'A horse’s heart weighs about 9 or 10 pounds — as much as a bowling ball!',
    imageAsset: 'art/maple-canter.png',
  },
  {
    id: 'pebble-hop',
    name: 'Pebble Hop',
    rarity: 'common',
    emoji: '🪨',
    bio: 'The smallest racer on the team, but she never ever gives up.',
    realHorseFact: 'The smallest horse breed, the Falabella, can be under 3 feet tall.',
    imageAsset: 'art/pebble-hop.png',
  },
  {
    id: 'daisy-gallop',
    name: 'Daisy Gallop',
    rarity: 'common',
    emoji: '🌼',
    bio: 'Stops to smell every flower on the track — and still finishes with a grin.',
    realHorseFact: 'Horses can’t breathe through their mouths — only their noses!',
    imageAsset: 'art/daisy-gallop.png',
  },
  {
    id: 'breezy-stride',
    name: 'Breezy Stride',
    rarity: 'common',
    emoji: '🌬️',
    bio: 'Says the wind whispers racing tips to her. Nobody can prove it doesn’t.',
    realHorseFact: 'Horses use their ears, eyes, and nostrils to show their mood.',
    imageAsset: 'art/breezy-stride.png',
  },
  {
    id: 'cocoa-dash',
    name: 'Cocoa Dash',
    rarity: 'common',
    emoji: '🍫',
    bio: 'Fueled by hot cocoa and big dreams. Famous for her super-fast starts.',
    realHorseFact: 'Real chocolate is not safe for horses — they get carrots instead!',
    imageAsset: 'art/cocoa-dash.png',
  },
  {
    id: 'sunny-lap',
    name: 'Sunny Lap',
    rarity: 'common',
    emoji: '☀️',
    bio: 'Always first to practice and last to leave. Her smile powers the whole team.',
    realHorseFact: 'Horses have nearly 360-degree vision because their eyes are on the sides of their head.',
    imageAsset: 'art/sunny-lap.png',
  },

  // ----- Rares (5) -----
  {
    id: 'silver-comet',
    name: 'Silver Comet',
    rarity: 'rare',
    emoji: '☄️',
    bio: 'Cool and quiet, but on the final stretch she blazes past everyone like a comet.',
    realHorseFact: 'Racehorses can gallop over 40 miles per hour!',
    imageAsset: 'art/silver-comet.png',
  },
  {
    id: 'luna-sprint',
    name: 'Luna Sprint',
    rarity: 'rare',
    emoji: '🌙',
    bio: 'Trains at night under the moon. Her rivals say she almost glows on the track.',
    realHorseFact: 'Horses can see better at night than humans can.',
    imageAsset: 'art/luna-sprint.png',
  },
  {
    id: 'ember-rush',
    name: 'Ember Rush',
    rarity: 'rare',
    emoji: '🔥',
    bio: 'Fiery and bold — she declares she’ll win before every single race. Sometimes she’s right!',
    realHorseFact: 'A horse’s hooves are made of keratin — the same stuff as your fingernails.',
    imageAsset: 'art/ember-rush.png',
  },
  {
    id: 'ivy-swift',
    name: 'Ivy Swift',
    rarity: 'rare',
    emoji: '🌿',
    bio: 'A strategy genius who memorizes every bump and turn of the track.',
    realHorseFact: 'Horses have amazing memories and can remember friends after years apart.',
    imageAsset: 'art/ivy-swift.png',
  },
  {
    id: 'coral-blaze',
    name: 'Coral Blaze',
    rarity: 'rare',
    emoji: '🐚',
    bio: 'Grew up racing on beach sand, so a normal track feels easy-peasy.',
    realHorseFact: 'Some horses love swimming — it’s great exercise for them!',
    imageAsset: 'art/coral-blaze.png',
  },

  // ----- Super Rares (2) -----
  {
    id: 'aurora-vale',
    name: 'Aurora Vale',
    rarity: 'super_rare',
    emoji: '🌌',
    bio: 'Elegant and mysterious. They say the northern lights danced the night she was born.',
    realHorseFact: 'Horses communicate with more than 17 different facial expressions.',
    imageAsset: 'art/aurora-vale.png',
  },
  {
    id: 'tempest-crown',
    name: 'Tempest Crown',
    rarity: 'super_rare',
    emoji: '⚡',
    bio: 'The reigning champion of stormy-weather races. Thunder just makes her run faster.',
    realHorseFact: 'A galloping horse can cover more than 20 feet in a single stride.',
    imageAsset: 'art/tempest-crown.png',
  },

  // ----- Legendary (1) -----
  {
    id: 'stellaria',
    name: 'Stellaria',
    rarity: 'legendary',
    emoji: '⭐',
    bio: 'The legendary undefeated racer. Meeting her is said to bring a lifetime of good luck.',
    realHorseFact: 'The famous racehorse Secretariat won the 1973 Belmont Stakes by an incredible 31 lengths.',
    imageAsset: 'art/stellaria.png',
  },
]

export const getCharacter = (id) => CHARACTERS.find((c) => c.id === id)
