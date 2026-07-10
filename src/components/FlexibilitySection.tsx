import { useTranslation } from 'react-i18next'

interface FlexibilityPoint {
  title: string
  description: string
}

const icons = [
  <svg key="tune" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13M21 18h-1" />
    <circle cx="16" cy="6" r="2" />
    <circle cx="8" cy="12" r="2" />
    <circle cx="16" cy="18" r="2" />
  </svg>,
  <svg key="tag" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.828 8.828a2 2 0 0 0 2.828 0l7.172-7.172a2 2 0 0 0 0-2.828l-8.828-8.828Z"
    />
    <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>,
]

export default function FlexibilitySection() {
  const { t } = useTranslation()
  const points = t('flexibility.points', { returnObjects: true }) as FlexibilityPoint[]

  return (
    <section id="pricing" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-brand-900 md:text-4xl">
            {t('flexibility.heading')}
          </h2>
          <p className="mt-4 text-ink/70">{t('flexibility.subheading')}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {points.map((point, index) => (
            <div
              key={point.title}
              className="rounded-2xl border border-brand-100 bg-parchment/60 p-8 transition hover:border-gold-500/60 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-600">
                {icons[index % icons.length]}
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-brand-900">{point.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
