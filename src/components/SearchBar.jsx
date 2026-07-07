import React, { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '../data/menu'
import { useApp } from '../context/AppContext'
import DishImage from './DishImage'

const ALL_ITEMS = Object.entries(PRODUCTS).flatMap(([catId, items]) =>
  items.map((item) => ({ ...item, catId }))
)

export default function SearchBar({ onSelect, compact = false }) {
  const { lang, t } = useApp()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef(null)

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.trim().toLowerCase()
    return ALL_ITEMS.filter((item) => {
      const name = item.name[lang].toLowerCase()
      const desc = (item.desc?.[lang] || '').toLowerCase()
      return name.includes(q) || desc.includes(q)
    }).slice(0, 7)
  }, [query, lang])

  function categoryLabel(catId) {
    const cat = CATEGORIES.find((c) => c.id === catId)
    return cat ? cat.label[lang] : ''
  }

  return (
    <div className={`relative ${compact ? 'w-full' : 'w-full max-w-md'}`}>
      <div className="flex items-center gap-2 rounded-full glass border border-cream/10 px-4 py-2.5">
        <Search size={16} className="text-cream/50 shrink-0" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder={t.search}
          className="bg-transparent outline-none text-sm w-full placeholder:text-cream/35"
        />
        {query && (
          <button onClick={() => { setQuery(''); inputRef.current?.focus() }} aria-label={t.close}>
            <X size={15} className="text-cream/40 hover:text-cream transition-colors" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-0 right-0 glass border border-cream/10 rounded-2xl overflow-hidden shadow-2xl z-50 max-h-[60vh] overflow-y-auto"
          >
            {results.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-cream/40">{t.noResults}</div>
            ) : (
              results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelect(item)
                    setOpen(false)
                    setQuery('')
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-cream/5 transition-colors text-left"
                >
                  <DishImage src={item.image} emoji="🍽️" className="w-11 h-11 rounded-lg shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{item.name[lang]}</p>
                    <p className="text-[11px] text-gold/80 uppercase tracking-wide">{categoryLabel(item.catId)}</p>
                  </div>
                  <span className="ml-auto text-sm font-display text-gold shrink-0">S/ {item.price.toFixed(2)}</span>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {open && (
        <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
      )}
    </div>
  )
}
