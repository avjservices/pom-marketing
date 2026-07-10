import { useTranslation } from 'react-i18next'
import { buildWhatsAppUrl } from '../constants/whatsapp'

export default function Hero() {
  const { t } = useTranslation()

  const stats = [
    { label: t('hero.dashboard.stats.parishes'), value: '12' },
    { label: t('hero.dashboard.stats.families'), value: '3,480' },
    { label: t('hero.dashboard.stats.members'), value: '11,204' },
    { label: t('hero.dashboard.stats.sacraments'), value: '9,972' },
  ]

  const units = [
    { name: t('hero.dashboard.units.unit1'), pct: 92 },
    { name: t('hero.dashboard.units.unit2'), pct: 74 },
    { name: t('hero.dashboard.units.unit3'), pct: 58 },
  ]

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            {t('hero.badge')}
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-brand-900 md:text-5xl">
            {t('hero.title')}
          </h1>
          <p className="mt-6 text-lg text-ink/75">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={buildWhatsAppUrl(t('cta.whatsappMessage'))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-brand-700 px-6 py-3 text-sm font-semibold text-parchment transition hover:bg-brand-800"
            >
              {t('hero.ctaDemo')}
            </a>
            <a
              href="#features"
              className="rounded-md border border-brand-300 px-6 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
            >
              {t('hero.ctaFeatures')}
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-xl shadow-brand-900/5">
            <div className="mb-4 flex items-center justify-between border-b border-brand-100 pb-3">
              <span className="font-serif text-sm font-semibold text-brand-800">
                {t('hero.dashboard.title')}
              </span>
              <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-medium text-brand-600">
                {t('hero.dashboard.live')}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg bg-brand-50/60 p-4">
                  <p className="text-2xl font-bold text-brand-800">{stat.value}</p>
                  <p className="text-xs text-ink/60">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-2">
              {units.map((unit) => (
                <div key={unit.name}>
                  <div className="flex justify-between text-xs text-ink/60">
                    <span>{unit.name}</span>
                    <span>{unit.pct}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-brand-100">
                    <div
                      className="h-2 rounded-full bg-gold-500"
                      style={{ width: `${unit.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
