import { company, heroImages } from '../company'
import { dictionaries, type Lang } from '../i18n'

const bubbles = [
  [70, 150, 12], [120, 70, 7], [52, 290, 8], [560, 110, 15], [600, 210, 8],
  [520, 50, 7], [330, 30, 9], [596, 330, 11], [215, 48, 6],
]

export function Hero({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].hero
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <div className="actions">
          <a className="button primary" href="#order">{t.order}</a>
          <a className="button outline" href={`tel:+${company.phones[0]}`}>{t.call}</a>
        </div>
      </div>
      <div className="hero-picture" role="img" aria-label={t.picture}>
        <svg viewBox="0 0 640 600" aria-hidden="true">
          <circle cx="320" cy="320" r="280" fill="#12727b" />
          <circle cx="320" cy="320" r="205" fill="#1c8a92" />
          {bubbles.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="none" stroke="#a9e6e0" strokeWidth="3" />
          ))}
          <path d="M24 540H616Q640 540 640 564V600H0V564Q0 540 24 540Z" fill="#ffc62b" />
        </svg>
        <div className="hero-bottles">
          {heroImages.map((image) => <img key={image} src={image} alt="" />)}
        </div>
      </div>
    </section>
  )
}
