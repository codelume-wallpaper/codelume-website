import { motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { LanguageSwitcher } from './LanguageSwitcher'

export function SiteNavigation({ onHeightChange }: { onHeightChange?: (height: number) => void }) {
  const { t } = useTranslation(['hero', 'navigation', 'footer', 'portfolio'])
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 50)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const darkHeader = isScrolled || isMobileMenuOpen
  const menuLabel = t('navigation:menu', { defaultValue: 'Navigation menu' })
  const links = [
    { to: '/#app-preview', label: t('navigation:appPreview') },
    { to: '/#wallpaper-modes', label: t('portfolio:wallpaperModes.title') },
    { to: '/#system-wallpapers', label: t('portfolio:systemWallpapers.title') },
    { to: '/pricing', label: t('navigation:plans') },
  ]

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav || !onHeightChange) return

    const measure = () => onHeightChange(nav.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [onHeightChange])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useLayoutEffect(() => {
    if (menuPanelRef.current) menuPanelRef.current.inert = !isMobileMenuOpen
    if (!isMobileMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previousOverflow }
  }, [isMobileMenuOpen])

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="fixed top-0 left-0 right-0 w-full z-[110]"
      >
        <div
          className={`w-full px-5 sm:px-8 lg:px-12 py-4 transition-all duration-300 ease-out ${
            darkHeader
              ? 'bg-black/80 text-white backdrop-blur-xl border-b border-white/10'
              : 'text-foreground'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* 徽标 */}
            <Link
              to="/"
              aria-label={t('navigation:brand')}
              className="flex items-center transition-transform hover:scale-105"
              onClick={() => {
                setIsMobileMenuOpen(false)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <img src="/codelume-icon.svg" alt="" className="h-7 w-7" />
                <span className="hidden min-[380px]:inline font-bagel bg-[linear-gradient(110deg,#FBB453,#FA884E_24%,#F85374_46%,#8B58F4_73%,#5D9DF6)] bg-clip-text text-base tracking-wider text-transparent sm:text-xl forced-colors:text-[CanvasText]">{t('footer:brand')}</span>
              </div>
            </Link>

            {/* 导航菜单 */}
            <div className="hidden xl:flex items-center gap-4 2xl:gap-8">
              {links.map(({ to, label }) => (
                <Link key={to} to={to} className="hover:opacity-80 font-medium gentle-animation hover:scale-105">
                  {label}
                </Link>
              ))}
            </div>

            {/* 右侧 - 语言切换 + 下载按钮 + 移动菜单 */}
            <div className="relative flex items-center gap-2 sm:gap-3">
              {/* 语言切换 */}
              <LanguageSwitcher variant={darkHeader ? 'onDarkVideo' : 'onSurface'} />

              <Link to="/download"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-4 sm:text-sm ${
                  darkHeader ? 'border-white/40 bg-black/35 text-white backdrop-blur-sm hover:bg-black/60' : 'border-border bg-card text-foreground hover:bg-muted'
                }`}
              >
                <Download size={15} className="shrink-0" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">{t('hero:cta.download')}</span>
              </Link>

              {/* 移动端汉堡菜单按钮 */}
              <button
                ref={menuToggleRef}
                aria-label={menuLabel}
                aria-expanded={isMobileMenuOpen}
                aria-controls="site-mobile-menu"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden glass-effect p-3 rounded-full hover:bg-white/20 active:bg-white/30 gentle-animation cursor-pointer z-[120] relative"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* 移动端菜单遮罩 */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="xl:hidden fixed inset-0 bg-black/50 backdrop-blur-md z-[80] cursor-pointer"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* 移动端菜单面板 */}
      <motion.div
        id="site-mobile-menu"
        ref={menuPanelRef}
        initial={{ x: '100%' }}
        animate={{ x: isMobileMenuOpen ? '0%' : '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="xl:hidden fixed top-0 right-0 h-full w-72 max-w-[85vw] bg-black/90 backdrop-blur-xl border-l border-white/10 z-[90] mobile-menu-panel pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end p-4">
          <button
            aria-label={menuLabel}
            aria-expanded="true"
            aria-controls="site-mobile-menu"
            onClick={() => {
              setIsMobileMenuOpen(false)
              menuToggleRef.current?.focus({ preventScroll: true })
            }}
            className="glass-effect rounded-full p-3 text-white gentle-animation hover:bg-white/20 active:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col px-6 pb-6">
          {/* 移动端导航链接 */}
          <div className="flex flex-col space-y-4 text-white">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="mobile-menu-link px-4 py-3 hover:text-white/80 hover:bg-white/10 rounded-lg gentle-animation font-medium text-lg active:bg-white/20"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  )
}
