import { company } from '../company'
import { dictionaries, type Lang } from '../i18n'
import { formatPhone } from '../lib/order'

const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${company.place.en}, ${company.state.en}`,
)}`

export function Contact({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].contact
  return (
    <section className="contact" id="contact">
      <h2>{t.title}</h2>
      <dl>
        <div>
          <dt>{t.call}</dt>
          {company.phones.map((phone) => (
            <dd key={phone}><a className="big" href={`tel:+${phone}`}>{formatPhone(phone)}</a></dd>
          ))}
        </div>
        <div>
          <dt>{t.whatsapp}</dt>
          <dd>
            <a className="big" href={`https://wa.me/${company.orderNumber}`} target="_blank" rel="noopener noreferrer">
              {formatPhone(company.orderNumber)}
            </a>
          </dd>
          {company.email && (
            <>
              <dt>{t.email}</dt>
              <dd><a href={`mailto:${company.email}`}>{company.email}</a></dd>
            </>
          )}
        </div>
        <div>
          <dt>{t.address}</dt>
          <dd className="big">{company.place[lang]}</dd>
          <dd>{company.state[lang]}</dd>
          <dd><a href={mapLink} target="_blank" rel="noopener noreferrer">{t.map}</a></dd>
        </div>
      </dl>
    </section>
  )
}
