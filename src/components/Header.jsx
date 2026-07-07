import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, Share2, Languages } from 'lucide-react'
import { useApp } from '../context/AppContext'
import SearchBar from './SearchBar'
import ShareModal from './ShareModal'

export default function Header({ onSelectSearchResult }) {
  const { lang, toggleLang, theme, toggleTheme, t } = useApp()
  const [shareOpen, setShareOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="sticky top-0 z-40 glass border-b border-cream/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold via-orange to-red flex items-center justify-center">
              <span className="text-carbon font-display font-extrabold text-sm">A</span>
            </div>
            <span className="hidden md:block font-display font-bold text-sm tracking-wide uppercase">
              Arepitas <span className="text-gold">NC</span>
            </span>
          </div>

          <div className="flex-1 hidden sm:block">
            <SearchBar onSelect={onSelectSearchResult} />
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            <button
              onClick={toggleLang}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-cream/10 hover:border-gold/60 hover:text-gold transition-colors text-xs font-display font-bold"
              aria-label="Language"
              title={lang === 'es' ? 'English' : 'Español'}
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-cream/10 hover:border-gold/60 hover:text-gold transition-colors"
              aria-label="Theme"
              title={theme === 'dark' ? t.lightMode : t.darkMode}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setShareOpen(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-cream/10 hover:border-gold/60 hover:text-gold transition-colors"
              aria-label="Share"
              title={t.share}
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        <div className="sm:hidden px-4 pb-3">
          <SearchBar onSelect={onSelectSearchResult} compact />
        </div>
      </motion.header>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
    </>
  )
}
