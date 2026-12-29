import { useEffect, useState } from 'react'
import type { Lang } from '../i18n'

const STORAGE_KEY = 'onyx-language'

const isLang = (value: string | null): value is Lang => value === 'en' || value === 'ta'

function savedLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

/** Order of choice: ?lang=ta in the link, the last language used, the phone's language. */
function initialLanguage(): Lang {
  const fromLink = new URLSearchParams(location.search).get('lang')
  if (isLang(fromLink)) return fromLink
  const saved = savedLanguage()
  if (isLang(saved)) return saved
  return navigator.language.toLowerCase().startsWith('ta') ? 'ta' : 'en'
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Private browsing can block storage; the switch still works for this visit.
    }
  }, [lang])

  return [lang, setLang] as const
}
