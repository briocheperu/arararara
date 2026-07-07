import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Star, Flame, ChefHat } from 'lucide-react'
import DishImage from './DishImage'
import { useApp } from '../context/AppContext'

const TAG_META = {
  bestseller: { icon: Star, key: 'bestseller', className: 'bg-gold text-carbon' },
  new: { icon: Flame, key: 'new', className: 'bg-red text-cream' },
  chef: { icon: ChefHat, key: 'chef', className: 'bg-orange text-carbon' },
}

export default function ProductCard({ item, categoryEmoji, index, onOpen }) {
  const { lang, t } = useApp()
  const cardRef = useRef(null)

  function handleMouseMove(e) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(700px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`
  }
  function resetTilt() {
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return (
    <motion.button
      ref={cardRef}
      onClick={() => onOpen(item)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      initial={{ opacity: 0, y: 34, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.4), ease: [0.16, 1, 0.3, 1] }}
      className="group relative text-left rounded-3xl overflow-hidden bg-carbon2 border border-cream/8 will-change-transform transition-shadow duration-300 hover:shadow-2xl hover:border-gold/30"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <DishImage
          src={item.image}
          emoji={categoryEmoji}
          alt={item.name[lang]}
          className="w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon2 via-transparent to-transparent opacity-90" />

        {item.tags?.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {item.tags.map((tagKey) => {
              const meta = TAG_META[tagKey]
              if (!meta) return null
              const Icon = meta.icon
              return (
                <span
                  key={tagKey}
                  className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${meta.className}`}
                >
                  <Icon size={11} /> {t[meta.key]}
                </span>
              )
            })}
          </div>
        )}

        {item.people && (
          <span className="absolute top-3 right-3 text-[10px] font-display font-bold uppercase bg-carbon/80 border border-cream/20 px-2 py-1 rounded-full">
            {t.people} {item.people[lang]}
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-display font-bold text-base leading-tight">{item.name[lang]}</h3>
        <p className="mt-1 text-xs text-cream/50 line-clamp-2 leading-relaxed">{item.desc?.[lang]}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-display font-extrabold text-xl text-gradient">S/ {item.price.toFixed(2)}</span>
          <span className="text-[11px] text-cream/40 uppercase tracking-wide group-hover:text-gold transition-colors">
            {lang === 'es' ? 'Ver más' : 'View more'} →
          </span>
        </div>
      </div>
    </motion.button>
  )
}
