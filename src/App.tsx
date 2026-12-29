import { useState } from 'react'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OrderForm } from './components/OrderForm'
import { ProductList } from './components/ProductList'
import { Quality } from './components/Quality'
import { useLanguage } from './lib/language'
import { emptyQuantities, MAX_CRATES } from './lib/order'

export function App() {
  const [lang, setLang] = useLanguage()
  const [quantities, setQuantities] = useState(emptyQuantities)

  const setQuantity = (id: string, value: number) =>
    setQuantities((current) => ({ ...current, [id]: Math.min(MAX_CRATES, Math.max(0, value)) }))

  return (
    <>
      <Header lang={lang} onLanguageChange={setLang} />
      <main>
        <Hero lang={lang} />
        <ProductList
          lang={lang}
          quantities={quantities}
          onAdd={(id) => setQuantity(id, Math.max(1, quantities[id]))}
        />
        <Quality lang={lang} />
        <OrderForm lang={lang} quantities={quantities} onQuantityChange={setQuantity} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
