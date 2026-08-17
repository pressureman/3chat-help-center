import { HeroUIProvider } from '@heroui/react'
import HelpCentrePage from './components/HelpCentrePage'
import './index.css'

function App() {
  return (
    <HeroUIProvider>
      <HelpCentrePage />
    </HeroUIProvider>
  )
}

export default App
