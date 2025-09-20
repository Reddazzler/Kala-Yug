import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import StorytellingStudio from './pages/StorytellingStudio'
import CraftDesigner from './pages/CraftDesigner'
import CraftMentor from './pages/CraftMentor'
import DigitalHaat from './pages/DigitalHaat'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/storytelling" element={<StorytellingStudio />} />
          <Route path="/designer" element={<CraftDesigner />} />
          <Route path="/mentor" element={<CraftMentor />} />
          <Route path="/haat" element={<DigitalHaat />} />
        </Routes>
      </main>
    </div>
  )
}

export default App