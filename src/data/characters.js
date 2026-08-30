// Character roster — named after the real, famous Japanese racehorses that
// Umamusume characters are based on. Real horse names are historical facts
// and not copyrighted; bios and facts below are our own kid-friendly
// writing about the actual horses. No official Cygames art or character
// designs are used — art is placeholder emoji.
//
// To add art later: drop image files into public/art/ using the imageAsset
// paths below (fan-made or hand-drawn art for personal use only). The app
// shows the image automatically, or the colored placeholder if missing.

export const RARITIES = {
  common: { key: 'common', label: 'Common', color: '#8a94a6', odds: 0.6 },
  rare: { key: 'rare', label: 'Rare', color: '#4a90d9', odds: 0.3 },
  super_rare: { key: 'super_rare', label: 'Super Rare', color: '#9b59d0', odds: 0.08 },
  legendary: { key: 'legendary', label: 'Legendary', color: '#e6a817', odds: 0.02 },
}

export const CHARACTERS = [
  // ----- Commons (7) -----
  {
    id: 'haru-urara',
    name: 'Haru Urara',
    rarity: 'common',
    emoji: '🌸',
    bio: 'The lovable underdog who never gives up, no matter what! Everyone cheers for her big smile.',
    realHorseFact: 'The real Haru Urara lost over 100 races in a row — and became one of the most beloved horses in Japan for never quitting!',
    imageAsset: 'art/haru-urara.png',
  },
  {
    id: 'king-halo',
    name: 'King Halo',
    rarity: 'common',
    emoji: '👑',
    bio: 'A proud princess-type who insists she is destined for greatness. Sometimes she even proves it!',
    realHorseFact: 'The real King Halo had super-star parents and finally won a big Grade 1 race after many tries.',
    imageAsset: 'art/king-halo.png',
  },
  {
    id: 'nice-nature',
    name: 'Nice Nature',
    rarity: 'common',
    emoji: '🍀',
    bio: 'Always finishing third, always trying her best. The queen of "almost there!"',
    realHorseFact: 'The real Nice Nature finished third in Japan\'s biggest year-end race three years in a row!',
    imageAsset: 'art/nice-nature.png',
  },
  {
    id: 'matikanefukukitaru',
    name: 'Matikanefukukitaru',
    rarity: 'common',
    emoji: '🔮',
    bio: 'Obsessed with fortune-telling and lucky charms. Her name means "good fortune is coming"!',
    realHorseFact: 'The real Matikanefukukitaru surprised everyone by winning the Kikuka-sho, one of Japan\'s classic races.',
    imageAsset: 'art/matikanefukukitaru.png',
  },
  {
    id: 'sakura-bakushin-o',
    name: 'Sakura Bakushin O',
    rarity: 'common',
    emoji: '🚄',
    bio: 'FULL SPEED AHEAD! The class president who solves every problem by running faster.',
    realHorseFact: 'The real Sakura Bakushin O was a sprint champion — nearly unbeatable in short, super-fast races.',
    imageAsset: 'art/sakura-bakushin-o.png',
  },
  {
    id: 'ikuno-dictus',
    name: 'Ikuno Dictus',
    rarity: 'common',
    emoji: '📚',
    bio: 'The calm, clever big-sister type who always has a plan and a book nearby.',
    realHorseFact: 'The real Ikuno Dictus was a tough mare who kept racing strong against the boys.',
    imageAsset: 'art/ikuno-dictus.png',
  },
  {
    id: 'twin-turbo',
    name: 'Twin Turbo',
    rarity: 'common',
    emoji: '🌪️',
    bio: 'Rockets to the front the moment the race starts and never looks back. Zoom zoom!',
    realHorseFact: 'The real Twin Turbo was famous for sprinting to huge early leads — fans loved his wild front-running style.',
    imageAsset: 'art/twin-turbo.png',
  },

  // ----- Rares (5) -----
  {
    id: 'oguri-cap',
    name: 'Oguri Cap',
    rarity: 'rare',
    emoji: '🍙',
    bio: 'A quiet gray ace with a giant appetite. Came from a small town to beat the very best.',
    realHorseFact: 'The real Oguri Cap started at a tiny local track and became a national superstar — his farewell race win made fans cry with joy.',
    imageAsset: 'art/oguri-cap.png',
  },
  {
    id: 'gold-ship',
    name: 'Gold Ship',
    rarity: 'rare',
    emoji: '🚢',
    bio: 'Totally unpredictable and a little mischievous. Nobody ever knows what she\'ll do next!',
    realHorseFact: 'The real Gold Ship was famously quirky — brilliant one day, stubborn the next, and beloved for it.',
    imageAsset: 'art/gold-ship.png',
  },
  {
    id: 'mejiro-mcqueen',
    name: 'Mejiro McQueen',
    rarity: 'rare',
    emoji: '🎩',
    bio: 'An elegant, well-mannered racer from a famous family who shines in the longest races.',
    realHorseFact: 'The real Mejiro McQueen won the Tenno Sho (Spring), one of Japan\'s longest and toughest races, two years in a row.',
    imageAsset: 'art/mejiro-mcqueen.png',
  },
  {
    id: 'daiwa-scarlet',
    name: 'Daiwa Scarlet',
    rarity: 'rare',
    emoji: '🎀',
    bio: 'Confident and competitive — she leads from the front and hates losing to anyone.',
    realHorseFact: 'The real Daiwa Scarlet never finished worse than second place in her entire career!',
    imageAsset: 'art/daiwa-scarlet.png',
  },
  {
    id: 'grass-wonder',
    name: 'Grass Wonder',
    rarity: 'rare',
    emoji: '🌿',
    bio: 'Gentle and graceful, but flips a switch on race day and becomes unstoppable.',
    realHorseFact: 'The real Grass Wonder came from America to Japan and won the Arima Kinen grand prix twice.',
    imageAsset: 'art/grass-wonder.png',
  },

  // ----- Super Rares (2) -----
  {
    id: 'silence-suzuka',
    name: 'Silence Suzuka',
    rarity: 'super_rare',
    emoji: '💨',
    bio: 'The beautiful runner who races way out in front, light as the wind, chasing her own perfect run.',
    realHorseFact: 'The real Silence Suzuka led races by huge distances with a smooth, silent stride fans never forgot.',
    imageAsset: 'art/silence-suzuka.png',
  },
  {
    id: 'tokai-teio',
    name: 'Tokai Teio',
    rarity: 'super_rare',
    emoji: '🏆',
    bio: 'A cheerful star with a bouncy step who always comes back stronger, no matter what.',
    realHorseFact: 'The real Tokai Teio made one of racing\'s greatest comebacks — winning the Arima Kinen after a whole year away.',
    imageAsset: 'art/tokai-teio.png',
  },

  // ----- Legendary (1) -----
  {
    id: 'special-week',
    name: 'Special Week',
    rarity: 'legendary',
    emoji: '⭐',
    bio: 'A country girl with a huge heart, dreaming of becoming the best racer in all of Japan!',
    realHorseFact: 'The real Special Week won the Japanese Derby and the Japan Cup, earning more prize money than almost any horse of his time.',
    imageAsset: 'art/special-week.png',
  },
]

export const getCharacter = (id) => CHARACTERS.find((c) => c.id === id)
