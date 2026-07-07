import React from 'react'
import { motion } from 'framer-motion'
import AmbientParticles from './AmbientParticles'
import { useApp } from '../context/AppContext'

export default function Hero({ onEnter }) {
  const { t } = useApp()

  return (
    <motion.section
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-carbon"
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(245,124,0,0.12),transparent_55%)]" />
      <AmbientParticles variant="embers" />

      <motion.div
        className="relative z-10 flex flex-col items-center px-6 text-center"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold via-orange to-red flex items-center justify-center shadow-glow mb-6"
        >
          <span className="text-3xl font-display font-extrabold text-carbon">A</span>
        </motion.div>

        <motion.h1
          variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold uppercase leading-[0.95] text-[13vw] sm:text-6xl md:text-7xl"
        >
          Arepitas
          <br />
          <span className="text-gradient">Nuevo Chimbote</span>
        </motion.h1>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8 }}
          className="mt-5 text-cream/60 font-body text-sm sm:text-base tracking-wide max-w-xs sm:max-w-sm"
        >
          {t.tagline}
        </motion.p>

        <motion.button
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8 }}
          onClick={onEnter}
          whileHover={{ scale: 1.045, boxShadow: '0 0 50px rgba(244,180,0,0.35)' }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 px-10 py-4 rounded-full bg-gradient-to-r from-gold via-orange to-red text-carbon font-display font-bold uppercase tracking-wider text-sm shadow-glow"
        >
          {t.seeMenu}
        </motion.button>
      </motion.div>

      <motion.div
        className="absolute bottom-8 text-[11px] tracking-[0.3em] uppercase text-cream/30 font-display"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        Desliza
      </motion.div>
    </motion.section>
  )
}
