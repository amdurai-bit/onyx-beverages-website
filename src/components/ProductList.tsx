import { products } from '../company'
import { dictionaries, type Lang } from '../i18n'
import type { Quantities } from '../lib/order'

interface Props {
  lang: Lang
  quantities: Quantities
  onAdd: (id: string) => void
}

export function ProductList({ lang, quantities, onAdd }: Props) {
  const t = dictionaries[lang].products
  return (
    <section className="products" id="products">
      <h2>{t.title}</h2>
      <ul>
        {products.map(({ id, name, description, images, color }) => (
          <li key={id} className={images.length > 2 ? 'product wide' : 'product'} style={{ background: color }}>
            <div className="bottles">
              {images.map((image) => <img key={image} src={image} alt="" loading="lazy" />)}
            </div>
            <div className="product-text">
              <h3>{name[lang]}</h3>
              <p>{description[lang]}</p>
              <a className="button dark" href="#order" onClick={() => onAdd(id)}>
                {quantities[id] > 0 ? t.added : t.add}
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p className="more">{t.more}</p>
    </section>
  )
}
