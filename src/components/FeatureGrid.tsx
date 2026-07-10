import { useTranslation } from 'react-i18next'

interface Feature {
  title: string
  description: string
}

interface FeatureGroup {
  heading: string
  intro: string
  features: Feature[]
}

export default function FeatureGrid() {
  const { t } = useTranslation()
  const featureGroups = t('featureGroups', { returnObjects: true }) as FeatureGroup[]

  return (
    <section id="features" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl font-bold text-brand-900 md:text-4xl">
            {t('featuresSection.heading')}
          </h2>
          <p className="mt-4 text-ink/70">{t('featuresSection.subheading')}</p>
        </div>

        <div className="mt-16 space-y-16">
          {featureGroups.map((group) => (
            <div key={group.heading}>
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-semibold text-brand-800">{group.heading}</h3>
                <p className="mt-1 text-ink/60">{group.intro}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-brand-100 bg-parchment/60 p-6 transition hover:border-brand-300 hover:shadow-md"
                  >
                    <h4 className="font-semibold text-brand-900">{feature.title}</h4>
                    <p className="mt-2 text-sm text-ink/70">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
