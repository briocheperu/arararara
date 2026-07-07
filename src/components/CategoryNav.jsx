import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { CATEGORIES } from '../data/menu'
import { useApp } from '../context/AppContext'

export default function CategoryNav({ active, onSelect }) {
  const { lang } = useApp()
  const scrollerRef = useRef(null)
  const buttonRefs = useRef({})

  // GSAP-powered smooth auto-scroll so the active pill glides into view
  // (Netflix-style horizontal rail) instead of snapping instantly.
  useEffect(() => {
    const scroller = scrollerRef.current
    const btn = buttonRefs.current[active]
    if (!scroller || !btn) return
    const target = btn.offsetLeft - scroller.clientWidth / 2 + btn.clientWidth / 2
    gsap.to(scroller, { scrollLeft: Math.max(0, target), duration: 0.6, ease: 'power3.out' })
  }, [active])

  return (
    <nav className="sticky top-[57px] sm:top-[65px] z-30 glass border-b border-cream/10">
      <div ref={scrollerRef} className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex gap-2.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = active === cat.id
          return (
            <motion.button
              key={cat.id}
              ref={(el) => (buttonRefs.current[cat.id] = el)}
              onClick={() => onSelect(cat.id)}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`relative shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition-colors duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-gold via-orange to-red text-carbon border-transparent font-display font-bold'
                  : 'border-cream/12 text-cream/70 hover:text-gold hover:border-gold/50'
              }`}
            >
              <span className="text-base leading-none">{cat.emoji}</span>
              {cat.label[lang]}
              {isActive && (
                <motion.div
                  layoutId="active-pill-glow"
                  className="absolute inset-0 rounded-full -z-10 blur-md bg-gold/40"
                  transition={{ duration: 0.4 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
