import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DishImage from './DishImage'
import AmbientParticles from './AmbientParticles'
import { useApp } from '../context/AppContext'

// Each intro "type" gets its own personality, per the brief:
// zoom-smoke -> hamburguesas / parrillas (big zoom + fade + smoke)
// slide-up   -> pepitos (giant image, then swipe up to reveal menu)
// smoke      -> alitas (smoke drifting across)
// bubbles    -> bebidas (rising bubbles)
// reveal     -> arepas (warm curtain reveal)
// fade       -> everything else (clean, quick fade)
const VARIANTS = {
  'zoom-smoke': {
    initial: { opacity: 0, scale: 1.25, filter: 'blur(8px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 1.1, filter: 'blur(10px)' },
    duration: 1.0,
  },
  'slide-up': {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: '-100%' },
    duration: 0.95,
  },
  smoke: {
    initial: { opacity: 0, scale: 1.1 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.02, filter: 'blur(14px)' },
    duration: 1.0,
  },
  bubbles: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    duration: 0.9,
  },
  reveal: {
    initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    animate: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
    exit: { opacity: 0, clipPath: 'inset(0 0 0% 100%)' },
    duration: 0.9,
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    duration: 0.7,
  },
}

export default function CategoryIntro({ category, onDone }) {
  const { lang } = useApp()
  const variant = VARIANTS[category.intro] || VARIANTS.fade

  useEffect(() => {
    const timer = setTimeout(onDone, variant.duration * 1000 + 550)
    return () => clearTimeout(timer)
  }, [category.id])

  return (
    <AnimatePresence>
      <motion.div
        key={category.id}
        className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-carbon overflow-hidden"
        initial={variant.initial}
        animate={variant.animate}
        exit={variant.exit}
        transition={{ duration: variant.duration, ease: [0.16, 1, 0.3, 1] }}
      >
        <AmbientParticles variant={category.bg} />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent" />

        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: variant.duration * 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[78vw] max-w-md aspect-square rounded-[2rem] overflow-hidden shadow-2xl"
        >
          <DishImage src={category.heroImage} emoji={category.emoji} alt={category.label[lang]} className="w-full h-full" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: variant.duration * 0.4, duration: 0.5 }}
          className="relative z-10 mt-6 font-display font-extrabold uppercase text-3xl sm:text-5xl text-gradient text-center px-6"
        >
          {category.label[lang]}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: variant.duration * 0.5, duration: 0.5 }}
          className="relative z-10 mt-1 text-cream/50 text-sm tracking-wide"
        >
          {category.hero[lang]}
        </motion.p>
      </motion.div>
    </AnimatePresence>
  )
}
