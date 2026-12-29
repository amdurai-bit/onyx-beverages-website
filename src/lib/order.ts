import { company, products } from '../company'
import { dictionaries, type Lang } from '../i18n'

export type Quantities = Record<string, number>

export interface OrderDetails {
  shop: string
  place: string
  phone: string
  notes: string
}

export type OrderField = 'items' | 'shop' | 'place' | 'phone'

export const MAX_CRATES = 999
export const emptyQuantities: Quantities = Object.fromEntries(products.map(({ id }) => [id, 0]))
export const emptyDetails: OrderDetails = { shop: '', place: '', phone: '', notes: '' }

/** Returns the 10-digit Indian mobile number, or null when it is not valid. */
export function parseMobile(input: string): string | null {
  const digits = input.replace(/\D/g, '').replace(/^(?:0|91)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

export function findErrors(quantities: Quantities, details: OrderDetails): OrderField[] {
  const errors: OrderField[] = []
  if (!products.some(({ id }) => quantities[id] > 0)) errors.push('items')
  if (!details.shop.trim()) errors.push('shop')
  if (!details.place.trim()) errors.push('place')
  if (!parseMobile(details.phone)) errors.push('phone')
  return errors
}

export function orderMessage(lang: Lang, quantities: Quantities, details: OrderDetails): string {
  const t = dictionaries[lang].order
  const items = products
    .filter(({ id }) => quantities[id] > 0)
    .map(({ id, name }) => `- ${name[lang]}: ${quantities[id]} ${t.unit}`)
  const lines = [
    t.message.heading,
    '',
    ...items,
    '',
    `${t.shop}: ${details.shop.trim()}`,
    `${t.place}: ${details.place.trim()}`,
    `${t.message.phone}: ${parseMobile(details.phone) ?? details.phone.trim()}`,
  ]
  if (details.notes.trim()) lines.push(`${t.message.notes}: ${details.notes.trim()}`)
  return lines.join('\n')
}

export function orderLinks(lang: Lang, message: string) {
  const body = encodeURIComponent(message)
  const subject = encodeURIComponent(dictionaries[lang].order.message.heading)
  return {
    whatsapp: `https://wa.me/${company.orderNumber}?text=${body}`,
    sms: `sms:+${company.orderNumber}?body=${body}`,
    email: company.email && `mailto:${company.email}?subject=${subject}&body=${body}`,
  }
}

/** 918807290169 -> +91 88072 90169 */
export const formatPhone = (number: string) =>
  number.replace(/^91(\d{5})(\d{5})$/, '+91 $1 $2')
