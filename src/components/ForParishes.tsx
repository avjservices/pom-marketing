import { useTranslation } from 'react-i18next'

function PointList({ items }: { readonly items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm text-ink/75">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-gold-600">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ForParishes() {
  const { t } = useTranslation()
  const parishPoints = t('forParishes.parishPoints', { returnObjects: true }) as string[]
  const diocesePoints = t('forParishes.diocesePoints', { returnObjects: true }) as string[]

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        <div id="parishes" className="rounded-2xl border border-brand-100 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            {t('forParishes.parishBadge')}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-bold text-brand-900">
            {t('forParishes.parishTitle')}
          </h3>
          <PointList items={parishPoints} />
        </div>
        <div id="dioceses" className="rounded-2xl border border-brand-100 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            {t('forParishes.dioceseBadge')}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-bold text-brand-900">
            {t('forParishes.dioceseTitle')}
          </h3>
          <PointList items={diocesePoints} />
        </div>
      </div>
    </section>
  )
}
