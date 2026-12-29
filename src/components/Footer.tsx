import { company } from '../company'
import type { Lang } from '../i18n'

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {company.name[lang]}, {company.place[lang]}</p>
    </footer>
  )
}
