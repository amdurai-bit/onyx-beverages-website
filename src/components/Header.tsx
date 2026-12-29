import { company } from '../company'
import { dictionaries, type Lang } from '../i18n'

interface Props {
  lang: Lang
  onLanguageChange: (lang: Lang) => void
}

const languages: { code: Lang; label: string }[] = [
  { code: 'ta', label: 'தமிழ்' },
  { code: 'en', label: 'English' },
]

export function Header({ lang, onLanguageChange }: Props) {
  const t = dictionaries[lang]
  return (
    <header className="header">
      <a className="brand" href="#top">
        <img src="./favicon.svg" alt="" width="36" height="36" />
        {company.name[lang]}
      </a>
      <nav aria-label={t.menuLabel}>
        <a href="#products">{t.nav.products}</a>
        <a href="#quality">{t.nav.quality}</a>
        <a href="#order">{t.nav.order}</a>
        <a href="#contact">{t.nav.contact}</a>
      </nav>
      <div className="languages" role="group" aria-label={t.languageLabel}>
        {languages.map(({ code, label }) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={lang === code}
            onClick={() => onLanguageChange(code)}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  )
}
