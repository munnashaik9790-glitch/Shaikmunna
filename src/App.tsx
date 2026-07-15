import { useEffect, useState } from 'react'
import { AmbientBackground } from './components/AmbientBackground'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { useLenis } from './hooks/useLenis'
import { Home } from './pages/Home'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1600)
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <>
      <Loader visible={loading} />
      <CustomCursor />
      <AmbientBackground />
      <Navbar />
      <Home />
      <Footer />
    </>
  )
}
