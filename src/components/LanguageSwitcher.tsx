import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'ml', label: 'മല' },
] as const

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()

  return (
    <div className="flex items-center rounded-full border border-brand-200 bg-white p-0.5 text-xs font-semibold">
      {languages.map((lang) => {
        const active = i18n.resolvedLanguage === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => i18n.changeLanguage(lang.code)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 transition ${
              active ? 'bg-brand-700 text-parchment' : 'text-brand-700 hover:bg-brand-50'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
