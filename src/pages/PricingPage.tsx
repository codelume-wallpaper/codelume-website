import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppWaveBackground } from '@/components/AppWaveBackground'
import { Footer } from '@/components/Footer'
import { SiteNavigation } from '@/components/SiteNavigation'
import { normalizeLanguage, type SupportedLanguage } from '../i18n/config'
import { initializePaddle, loadPaddle } from '../lib/paddle'

const markets = {
  zh: ['CN', 'CNY'], 'zh-TW': ['TW', 'TWD'], en: ['US', 'USD'],
  ja: ['JP', 'JPY'], ko: ['KR', 'KRW'], fr: ['FR', 'EUR'],
  de: ['DE', 'EUR'], es: ['ES', 'EUR'], 'pt-BR': ['BR', 'BRL'],
} as const satisfies Record<SupportedLanguage, readonly [string, string]>

export function PricingPage() {
  const { t, i18n } = useTranslation('portfolio')
  const heading = useRef<HTMLHeadingElement>(null)
  const language = normalizeLanguage(i18n.resolvedLanguage || i18n.language)
  const [countryCode, currencyCode] = markets[language as SupportedLanguage] ?? markets.en
  const [quote, setQuote] = useState<{ country: string; total: string }>()
  const price = quote?.country === countryCode ? quote.total : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    heading.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const priceId = import.meta.env.VITE_PADDLE_PRO_PRICE_ID
    if (!priceId || new URLSearchParams(window.location.search).has('_ptxn')) return
    let active = true
    async function preview() {
      const paddle = await loadPaddle()
      if (!active) return
      initializePaddle(paddle)
      const result = await paddle.PricePreview({
        items: [{ priceId, quantity: 1 }],
        address: { countryCode },
        currencyCode,
      })
      const total = result.data.details.lineItems[0]?.formattedTotals.total
      if (active && total) setQuote({ country: countryCode, total })
    }
    preview().catch(() => { if (active) setQuote(undefined) })
    return () => { active = false }
  }, [countryCode, currencyCode])

  return (
    <div className="relative isolate flex min-h-[100svh] flex-col bg-background text-foreground">
      <AppWaveBackground />
      <SiteNavigation />
      <main aria-labelledby="pricing-title" className="mx-auto w-full max-w-6xl flex-1 px-5 pb-16 pt-24 sm:px-8 sm:pb-24 sm:pt-32">
        <h1 ref={heading} tabIndex={-1} id="pricing-title" className="mb-6 text-3xl font-semibold tracking-tight outline-none sm:mb-8 sm:text-4xl">
          {t('pricing.title')}
        </h1>
        <div className="grid gap-4 md:grid-cols-2">
          {(['standard', 'pro'] as const).map(plan => (
            <article key={plan} className={`min-w-0 rounded-3xl border p-6 text-[#332b2c] sm:p-8 ${plan === 'pro' ? 'card-surface-lavender' : 'card-surface-peach'}`}>
              <h2 className="text-lg font-semibold">{t(`pricing.${plan}.title`)}</h2>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <strong className="text-3xl font-semibold tracking-tight">{plan === 'pro' ? price ?? t('pricing.pro.billing') : t('pricing.standard.price')}</strong>
                {plan === 'pro' && price && <span className="text-sm">{t('pricing.pro.billing')}</span>}
              </p>
              <p className="mt-4 leading-relaxed">{t(`pricing.${plan}.description`)}</p>
              {plan === 'pro' && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t('pricing.pro.checkoutNote')}</p>
              )}
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
