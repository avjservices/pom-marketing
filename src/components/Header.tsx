import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'
import { buildWhatsAppUrl } from '../constants/whatsapp'

export default function Header() {
  const { t } = useTranslation()

  const navLinks = [
    { href: '#features', label: t('nav.features') },
    { href: '#parishes', label: t('nav.parishes') },
    { href: '#dioceses', label: t('nav.dioceses') },
    { href: '#platform', label: t('nav.platform') },
    { href: '#pricing', label: t('nav.pricing') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-parchment/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-700 text-gold-400">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
              <path d="M16 6v20M9 13h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-serif text-lg font-semibold text-brand-900">Parish On Mobile</span>
        </a>
        <nav className="hidden gap-8 text-sm font-medium text-ink/80 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-brand-700">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href={buildWhatsAppUrl(t('cta.whatsappMessage'))}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-brand-700 px-4 py-2 text-sm font-semibold text-parchment transition hover:bg-brand-800 sm:inline-block"
          >
            {t('nav.demo')}
          </a>
        </div>
      </div>
    </header>
  )
}
