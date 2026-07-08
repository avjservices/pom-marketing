import { useTranslation } from 'react-i18next'

export default function PlatformSection() {
  const { t } = useTranslation()
  const webPoints = t('platform.web.points', { returnObjects: true }) as string[]
  const mobilePoints = t('platform.mobile.points', { returnObjects: true }) as string[]

  return (
    <section id="platform" className="bg-brand-900 py-20 text-parchment">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">{t('platform.heading')}</h2>
          <p className="mt-4 text-parchment/70">{t('platform.subheading')}</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-800/60 p-8">
            <h3 className="font-serif text-xl font-semibold text-gold-400">{t('platform.web.title')}</h3>
            <p className="mt-3 text-sm text-parchment/70">{t('platform.web.description')}</p>
            <ul className="mt-5 space-y-2 text-sm text-parchment/80">
              {webPoints.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-800/60 p-8">
            <h3 className="font-serif text-xl font-semibold text-gold-400">{t('platform.mobile.title')}</h3>
            <p className="mt-3 text-sm text-parchment/70">{t('platform.mobile.description')}</p>
            <ul className="mt-5 space-y-2 text-sm text-parchment/80">
              {mobilePoints.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
