import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-brand-100 bg-parchment py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-ink/60 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-700 text-gold-400">
            <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
              <path d="M16 6v20M9 13h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif font-semibold text-brand-900">{t('footer.tagline')}</span>
        </div>
        <p>© {new Date().getFullYear()} Parish On Mobile. parishonmobile.com</p>
      </div>
    </footer>
  )
}
