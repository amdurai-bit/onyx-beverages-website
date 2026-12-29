import { useRef, useState, type MouseEvent } from 'react'
import { company, cratesImage, products } from '../company'
import { dictionaries, type Lang } from '../i18n'
import {
  emptyDetails, findErrors, formatPhone, MAX_CRATES, orderLinks, orderMessage,
  type OrderDetails, type OrderField, type Quantities,
} from '../lib/order'

interface Props {
  lang: Lang
  quantities: Quantities
  onQuantityChange: (id: string, value: number) => void
}

const fields = [
  { name: 'shop', type: 'text', autoComplete: 'organization' },
  { name: 'place', type: 'text', autoComplete: 'address-level2' },
  { name: 'phone', type: 'tel', autoComplete: 'tel' },
] as const

export function OrderForm({ lang, quantities, onQuantityChange }: Props) {
  const t = dictionaries[lang].order
  const form = useRef<HTMLFormElement>(null)
  const [details, setDetails] = useState(emptyDetails)
  const [checked, setChecked] = useState(false)
  const [opened, setOpened] = useState(false)

  const errors = findErrors(quantities, details)
  const links = orderLinks(lang, orderMessage(lang, quantities, details))
  const showError = (field: OrderField) => checked && errors.includes(field)

  const update = (name: keyof OrderDetails, value: string) => {
    setOpened(false)
    setDetails((current) => ({ ...current, [name]: value }))
  }

  const changeQuantity = (id: string, value: number) => {
    setOpened(false)
    onQuantityChange(id, value)
  }

  /** The send buttons are plain links, stopped here while the order is incomplete. */
  const send = (event: MouseEvent) => {
    setChecked(true)
    if (errors.length === 0) {
      setOpened(true)
      return
    }
    event.preventDefault()
    const target = errors[0] === 'items' ? `quantity-${products[0].id}` : errors[0]
    form.current?.querySelector<HTMLInputElement>(`#${target}`)?.focus()
  }

  return (
    <section className="order" id="order">
      <div className="order-intro">
        <h2>{t.title}</h2>
        <p>{t.intro}</p>
        <p>
          {t.prefer}{' '}
          <a href={`tel:+${company.phones[0]}`}>{formatPhone(company.phones[0])}</a>
        </p>
        <img src={cratesImage} alt={t.cratesPicture} width="329" height="702" loading="lazy" />
      </div>

      <form ref={form} noValidate onSubmit={(event) => event.preventDefault()}>
        <fieldset aria-describedby={showError('items') ? 'items-error' : undefined}>
          <legend>{t.drinks}</legend>
          {products.map(({ id, name }) => (
            <div className="quantity" key={id}>
              <label htmlFor={`quantity-${id}`}>{name[lang]}</label>
              <button
                type="button"
                aria-label={`${name[lang]}: ${t.less}`}
                disabled={quantities[id] === 0}
                onClick={() => changeQuantity(id, quantities[id] - 1)}
              >
                −
              </button>
              <input
                id={`quantity-${id}`}
                inputMode="numeric"
                autoComplete="off"
                maxLength={3}
                value={quantities[id]}
                onFocus={(event) => event.target.select()}
                onChange={(event) => changeQuantity(id, Number(event.target.value.replace(/\D/g, '')))}
              />
              <button
                type="button"
                aria-label={`${name[lang]}: ${t.moreCrates}`}
                disabled={quantities[id] === MAX_CRATES}
                onClick={() => changeQuantity(id, quantities[id] + 1)}
              >
                +
              </button>
            </div>
          ))}
          {showError('items') && <p className="error" id="items-error">{t.errors.items}</p>}
        </fieldset>

        {fields.map(({ name, type, autoComplete }) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{t[name]}</label>
            <input
              id={name}
              type={type}
              autoComplete={autoComplete}
              maxLength={80}
              value={details[name]}
              aria-invalid={showError(name)}
              aria-describedby={showError(name) ? `${name}-error` : undefined}
              onChange={(event) => update(name, event.target.value)}
            />
            {showError(name) && <p className="error" id={`${name}-error`}>{t.errors[name]}</p>}
          </div>
        ))}
        <div className="field">
          <label htmlFor="notes">{t.notes}</label>
          <textarea
            id="notes"
            rows={2}
            maxLength={300}
            value={details.notes}
            onChange={(event) => update('notes', event.target.value)}
          />
        </div>

        <div className="actions">
          <a className="button primary" href={links.whatsapp} target="_blank" rel="noopener noreferrer" onClick={send}>
            {t.whatsapp}
          </a>
          <a className="button light" href={links.sms} onClick={send}>{t.sms}</a>
          {links.email && <a className="button light" href={links.email} onClick={send}>{t.email}</a>}
        </div>
        <p className="status" role="status">{opened && t.opened}</p>
      </form>
    </section>
  )
}
