import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Star, Flame, ChefHat } from 'lucide-react'
import DishImage from './DishImage'
import { useApp } from '../context/AppContext'

const TAG_META = {
  bestseller: { icon: Star, key: 'bestseller', className: 'bg-gold text-carbon' },
  new: { icon: Flame, key: 'new', className: 'bg-red text-cream' },
  chef: { icon: ChefHat, key: 'chef', className: 'bg-orange text-carbon' },
}

export default function ProductModal({ item, categoryEmoji, onClose }) {
  const { lang, t } = useApp()
  const [imgIndex, setImgIndex] = useState(0)
  const imgWrapRef = useRef(null)

  if (!item) return null

  const gallery = item.gallery?.length ? item.gallery : [item.image]

  function handleMouseMove(e) {
    const el = imgWrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`
  }
  function resetTilt() {
    if (imgWrapRef.current) imgWrapRef.current.style.transform = ''
  }

  function next() {
    setImgIndex((i) => (i + 1) % gallery.length)
  }
  function prev() {
    setImgIndex((i) => (i - 1 + gallery.length) % gallery.length)
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full sm:max-w-2xl max-h-[92svh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-carbon2 border border-cream/10"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 backdrop-blur flex items-center justify-center hover:bg-black/70"
            aria-label={t.close}
          >
            <X size={18} />
          </button>

          <div
            ref={imgWrapRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden transition-transform duration-300 ease-out"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <DishImage src={gallery[imgIndex]} emoji={categoryEmoji} alt={item.name[lang]} className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon2 via-transparent to-transparent" />

            {gallery.length > 1 && (
              <>
                <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur flex items-center justify-center hover:bg-black/60">
                  <ChevronLeft size={18} />
                </button>
                <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur flex items-center justify-center hover:bg-black/60">
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {gallery.map((_, i) => (
                    <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === imgIndex ? 'bg-gold' : 'bg-cream/30'}`} />
                  ))}
                </div>
              </>
            )}

            {item.tags?.length > 0 && (
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {item.tags.map((tagKey) => {
                  const meta = TAG_META[tagKey]
                  if (!meta) return null
                  const Icon = meta.icon
                  return (
                    <span key={tagKey} className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${meta.className}`}>
                      <Icon size={11} /> {t[meta.key]}
                    </span>
                  )
                })}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase leading-tight">{item.name[lang]}</h2>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-gradient shrink-0">S/ {item.price.toFixed(2)}</span>
            </div>

            {item.people && (
              <p className="mt-1 text-xs uppercase tracking-wide text-gold/80 font-display">{t.people} {item.people[lang]}</p>
            )}

            <p className="mt-4 text-sm text-cream/60 leading-relaxed">{item.desc?.[lang]}</p>

            {item.ingredients?.[lang]?.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-cream/40 font-display mb-3">{t.ingredients}</h3>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients[lang].map((ing) => (
                    <span key={ing} className="text-xs px-3 py-1.5 rounded-full border border-cream/12 text-cream/70">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
