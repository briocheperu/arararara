import React from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { useApp } from '../context/AppContext'

export default function ProductGrid({ category, items, onOpen }) {
  const { lang } = useApp()

  return (
    <motion.section
      key={category.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 pt-6"
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-gold/80 font-display">{category.hero[lang]}</p>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase mt-1">{category.label[lang]}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <ProductCard
            key={item.id}
            item={item}
            categoryEmoji={category.emoji}
            index={i}
            onOpen={(it) => onOpen({ ...it, catId: category.id })}
          />
        ))}
      </div>
    </motion.section>
  )
}
