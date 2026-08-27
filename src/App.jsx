import { useState } from 'react'
import { usePlayerState } from './hooks/usePlayerState.js'
import HomeScreen from './screens/HomeScreen.jsx'
import RaceScreen from './screens/RaceScreen.jsx'
import PullScreen from './screens/PullScreen.jsx'
import AlbumScreen from './screens/AlbumScreen.jsx'
import DailyBonusScreen from './screens/DailyBonusScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('home')
  const player = usePlayerState()

  const props = { ...player, onNavigate: setScreen }

  return (
    <div className="app">
      {screen === 'home' && <HomeScreen {...props} />}
      {screen === 'race' && <RaceScreen {...props} />}
      {screen === 'pull' && <PullScreen {...props} />}
      {screen === 'album' && <AlbumScreen {...props} />}
      {screen === 'daily' && <DailyBonusScreen {...props} />}
    </div>
  )
}
