import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AppWaveBackground } from '@/components/AppWaveBackground'
import { Hero } from '@/components/Hero'
import { AppPreview } from '@/components/AppPreview'
import { WallpaperModes } from '@/components/WallpaperModes'
import { SystemWallpapers } from '@/components/SystemWallpapers'
import { Footer } from '@/components/Footer'

export function HomePage() {
  const location = useLocation()

  useLayoutEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [location])

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground" style={{ overflow: 'visible' }}>
      <AppWaveBackground />
      <main className="relative" role="main" style={{ overflow: 'visible' }}>
        <section id="hero" aria-label="Hero section">
          <Hero />
        </section>
        <AppPreview />
        <WallpaperModes />
        <SystemWallpapers />
      </main>
      <Footer />
    </div>
  )
}
