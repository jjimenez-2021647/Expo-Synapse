'use client'

import { useEffect, useState } from 'react'
import { Languages } from 'lucide-react'

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: {
      translate?: {
        TranslateElement: new (
          options: Record<string, unknown>,
          elementId: string,
        ) => unknown
      }
    }
  }
}

const STORAGE_KEY = 'synapse-language'
const SCRIPT_ID = 'google-translate-script'

function clearGoogleTranslateCookie() {
  const expires = 'expires=Thu, 01 Jan 1970 00:00:00 GMT'
  const host = window.location.hostname

  document.cookie = `googtrans=; path=/; ${expires}`
  document.cookie = `googtrans=; path=/; domain=${host}; ${expires}`

  const parts = host.split('.')
  if (parts.length > 1) {
    document.cookie = `googtrans=; path=/; domain=.${parts.slice(-2).join('.')}; ${expires}`
  }
}

function setGoogleTranslateCookie(value: string) {
  const host = window.location.hostname
  document.cookie = `googtrans=${value}; path=/`
  document.cookie = `googtrans=${value}; path=/; domain=${host}`
}

function loadGoogleTranslate() {
  if (document.getElementById(SCRIPT_ID)) return

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate) return

    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'es',
        includedLanguages: 'en,es',
        autoDisplay: false,
      },
      'google_translate_element',
    )
  }

  const script = document.createElement('script')
  script.id = SCRIPT_ID
  script.src =
    '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
  script.async = true
  document.body.appendChild(script)
}

export function LanguageToggle() {
  const [language, setLanguage] = useState<'es' | 'en'>('es')

  useEffect(() => {
    const storedLanguage = localStorage.getItem(STORAGE_KEY)
    const nextLanguage = storedLanguage === 'en' ? 'en' : 'es'

    setLanguage(nextLanguage)
    loadGoogleTranslate()
  }, [])

  const toggleLanguage = () => {
    const nextLanguage = language === 'en' ? 'es' : 'en'

    if (nextLanguage === 'en') {
      setGoogleTranslateCookie('/es/en')
      localStorage.setItem(STORAGE_KEY, 'en')
    } else {
      clearGoogleTranslateCookie()
      localStorage.setItem(STORAGE_KEY, 'es')
    }

    window.location.reload()
  }

  return (
    <>
      <div id="google_translate_element" className="hidden" />
      <button
        type="button"
        onClick={toggleLanguage}
        translate="no"
        className="notranslate inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-primary/35 bg-background/35 px-3 text-xs font-bold text-primary transition-all hover:border-primary/70 hover:bg-primary/10 hover:shadow-[0_0_20px_-10px_var(--neon-cyan)]"
        aria-label={language === 'en' ? 'Cambiar a español' : 'Translate to English'}
      >
        <Languages className="size-3.5" aria-hidden="true" />
        {language === 'en' ? 'ES' : 'EN'}
      </button>
    </>
  )
}
