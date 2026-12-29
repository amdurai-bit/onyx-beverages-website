import { company } from '../company'
import { dictionaries, type Lang } from '../i18n'

export function Quality({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].quality
  return (
    <section className="quality" id="quality">
      <h2>{t.title}</h2>
      <ul>
        {t.points.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      {company.fssaiLicence && (
        <p className="licence">{t.licence}: <strong>{company.fssaiLicence}</strong></p>
      )}
    </section>
  )
}
