import { useState, useCallback } from 'react'
import SplashScreen from './components/SplashScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [blurred, setBlurred] = useState(true)

  const handleBlurStart = useCallback(() => setBlurred(false), [])
  const handleDone = useCallback(() => setShowSplash(false), [])

  return (
    <>
      {showSplash && (
        <SplashScreen onBlurStart={handleBlurStart} onDone={handleDone} />
      )}

      <div
        className="bg-black text-[#e5e5e5] font-sans content-blur-in"
        style={{ filter: blurred ? 'blur(20px)' : 'blur(0px)' }}
      >
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 pt-14">
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </>
  )
}
