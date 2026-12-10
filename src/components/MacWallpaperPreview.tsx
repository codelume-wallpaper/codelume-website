import { useEffect, useRef, useState } from 'react'
import { CircleArrowRight, Copy, Keyboard, Wifi } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { WallpaperDemoVideo } from './WallpaperDemoVideo'
import { MacLockClock } from './MacLockClock'
import './MacWallpaperPreview.css'

const poster = '/images/hero/fluffy-black-cat.webp'
const clip = 'https://storage.codelume.app/website/videos/b80fd1ba3837/fluffy-black-cat.mp4'
const demoBatteryPercent = 80
const dockApps = [
  ['finder', 'Finder'], ['safari', 'Safari'], ['mail', 'Mail'], ['messages', 'Messages'],
  ['photos', 'Photos'], ['music', 'Music'], ['app-store', 'App Store'], ['settings', 'System Settings'],
] as const

export function MacWallpaperPreview() {
  const { t, i18n } = useTranslation('hero')
  const [locked, setLocked] = useState(true)
  const [now, setNow] = useState(() => new Date())
  const unlockButton = useRef<HTMLButtonElement>(null)
  const lockButton = useRef<HTMLButtonElement>(null)
  const locale = i18n.resolvedLanguage || i18n.language
  const time = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  const date = now.toLocaleDateString(locale, { weekday: 'short', month: 'long', day: 'numeric' })
  const menuTitles = t('macPreview.menuTitles', { returnObjects: true }) as string[]
  const menuClock = now.toLocaleString(locale, {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })
  const wallpaper = t('macPreview.catWallpaper')

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  function unlock() {
    setLocked(false)
    requestAnimationFrame(() => lockButton.current?.focus({ preventScroll: true }))
  }

  function lock() {
    setLocked(true)
    requestAnimationFrame(() => unlockButton.current?.focus({ preventScroll: true }))
  }

  return (
    <section className="mac-preview" aria-label={t('macPreview.label')}>
      <div className="mac-preview__wallpaper" aria-hidden="true">
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 motion-reduce:hidden">
          <WallpaperDemoVideo src={clip} poster={poster} label={wallpaper} />
        </div>
      </div>
      {locked ? (
        <div className="mac-preview__lock">
          <div className="mac-preview__lock-status" aria-hidden="true">
            <Copy />
            <span className="mac-preview__input-source">ABC <Keyboard /></span>
            <span className="mac-preview__lock-battery">{demoBatteryPercent}</span><Wifi />
          </div>
          <div className="mac-preview__lock-clock">
            <span className="mac-preview__date">{date}</span>
            <MacLockClock time={time} />
          </div>
          <div className="mac-preview__identity">
            <img className="mac-preview__avatar" src="/codelume-icon.svg" alt={t('navigation:brand')} />
            <button ref={unlockButton} type="button" className="mac-preview__unlock-button" onClick={unlock}>
              {t('macPreview.unlock')}
              <span className="mac-preview__unlock-arrow" aria-hidden="true"><CircleArrowRight /></span>
            </button>
            <span className="mac-preview__unlock-hint">{t('macPreview.unlockHint')}</span>
          </div>
        </div>
      ) : (
        <div className="mac-preview__desktop" role="group" aria-label={t('macPreview.desktop')}>
          <div className="mac-preview__bar">
            <div className="mac-preview__menu-items">
              <button ref={lockButton} type="button" className="mac-preview__system"
                aria-label={t('macPreview.lock')} title={t('macPreview.lock')} onClick={lock}>
                <img src="/images/hero/status/apple.png" alt="" />
              </button>
              <span className="mac-preview__menu-title mac-preview__app-name">{t('navigation:brand')}</span>
              {menuTitles.map(title => <span className="mac-preview__menu-title" key={title}>{title}</span>)}
            </div>
            <div className="mac-preview__status">
              <img className="mac-preview__search" src="/images/hero/status/search.png" alt="" />
              <img className="mac-preview__control-center" src="/images/hero/status/control-center.png" alt="" />
              <img className="mac-preview__wifi" src="/images/hero/status/wifi.png" alt="" />
              <span className="mac-preview__battery">
                {new Intl.NumberFormat(locale, { style: 'percent' }).format(demoBatteryPercent / 100)}
                <img src="/images/hero/status/battery-75.png" alt="" />
              </span>
              <time className="mac-preview__bar-time" dateTime={now.toISOString()}>{menuClock}</time>
            </div>
          </div>
          <div className="mac-preview__dock" role="group" aria-label={t('macPreview.dock')}>
            {dockApps.map(([id, name]) => (
              <img key={id} src={`/images/hero/dock/${id}.png`} alt={name} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
