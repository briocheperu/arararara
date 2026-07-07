import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { UI } from '../data/translations'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('anc-lang') || 'es')
  const [theme, setTheme] = useState(() => localStorage.getItem('anc-theme') || 'dark')

  useEffect(() => {
    localStorage.setItem('anc-lang', lang)
  }, [lang])

  useEffect(() => {
    localStorage.setItem('anc-theme', theme)
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.remove('dark')
      root.classList.add('light')
    }
  }, [theme])

  const t = useMemo(() => UI[lang], [lang])

  const value = {
    lang,
    toggleLang: () => setLang((l) => (l === 'es' ? 'en' : 'es')),
    theme,
    toggleTheme: () => setTheme((th) => (th === 'dark' ? 'light' : 'dark')),
    t,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
