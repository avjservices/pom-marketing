import { useTranslation } from 'react-i18next'

interface TrustPoint {
  title: string
  description: string
}

export default function SecuritySection() {
  const { t } = useTranslation()
  const points = t('security.points', { returnObjects: true }) as TrustPoint[]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl font-bold text-brand-900 md:text-4xl">
          {t('security.heading')}
        </h2>
        <p className="mt-4 text-ink/70">{t('security.subheading')}</p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {points.map((point) => (
          <div key={point.title} className="rounded-xl border border-brand-100 bg-white p-6">
            <h3 className="font-semibold text-brand-900">{point.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{point.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
