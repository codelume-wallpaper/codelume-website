import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AppleLogo } from './AppleLogo'
import { MacWallpaperPreview } from './MacWallpaperPreview'
import { SiteNavigation } from './SiteNavigation'

export function Hero() {
  const { t } = useTranslation(['hero', 'navigation'])
  const [navHeight, setNavHeight] = useState(76)

  return (
    <>
      <div className="home-preview-stage" style={{ '--nav-height': `${navHeight}px` } as CSSProperties}>
        <div className="home-preview-viewport">
          <MacWallpaperPreview />
        </div>
        <div className="w-full max-w-2xl flex-none text-center">
          <h1 className="text-balance font-sans text-[clamp(1.75rem,min(4.2vw,5.4dvh),3rem)] font-semibold leading-[1.14] tracking-tight text-foreground">
            {t('hero:title')}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-balance text-base leading-relaxed text-zinc-800 dark:text-zinc-100">
            {t('hero:subtitle')}
          </p>
        </div>
        <div className="home-preview-actions">
          <Link to="/download"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-[linear-gradient(110deg,var(--brand-gradient-start),#954064_52%,var(--brand-gradient-end))] px-3 min-[360px]:px-5 text-center text-sm font-semibold text-white shadow-[0_4px_16px_#1d102c55] transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:px-6"
          >
            <AppleLogo size={18} />
            <span>{t('hero:cta.download')}</span>
          </Link>
          <a href="#app-preview"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/30 px-3 min-[360px]:px-5 text-center text-sm font-semibold text-foreground transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:px-6 dark:border-white/40 dark:hover:bg-white/10"
          >
            {t('navigation:appPreview')}
          </a>
        </div>
      </div>
      <SiteNavigation onHeightChange={setNavHeight} />
    </>
  )
}
