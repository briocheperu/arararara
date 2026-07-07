import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Loader from './components/Loader'
import Hero from './components/Hero'
import Header from './components/Header'
import CategoryNav from './components/CategoryNav'
import CategoryIntro from './components/CategoryIntro'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import AmbientParticles from './components/AmbientParticles'
import { CATEGORIES, PRODUCTS } from './data/menu'

const BG_TEXT = {
  embers: 'from-carbon via-[#1a1210] to-carbon',
  smoke: 'from-carbon via-[#171717] to-carbon',
  warm: 'from-carbon via-[#1d1509] to-carbon',
  'orange-dark': 'from-carbon via-[#1f1206] to-carbon',
  bubbles: 'from-carbon via-[#0f171a] to-carbon',
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [entered, setEntered] = useState(false)
  const [activeCatId, setActiveCatId] = useState(CATEGORIES[0].id)
  const [showIntro, setShowIntro] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const activeCategory = CATEGORIES.find((c) => c.id === activeCatId)
  const activeProducts = PRODUCTS[activeCatId] || []

  function handleEnter() {
    setEntered(true)
    setShowIntro(true)
  }

  function handleSelectCategory(catId) {
    if (catId === activeCatId) return
    setActiveCatId(catId)
    setShowIntro(true)
  }

  function handleSearchSelect(item) {
    setActiveCatId(item.catId)
    setShowIntro(false)
    setTimeout(() => setSelectedProduct(item), 150)
  }

  function openProduct(item) {
    setSelectedProduct(item)
  }

  return (
    <div className="min-h-screen relative">
      <Loader visible={loading} />

      <AnimatePresence mode="wait">
        {!entered && !loading && <Hero key="hero" onEnter={handleEnter} />}
      </AnimatePresence>

      {entered && (
        <div className="relative">
          <div className={`fixed inset-0 -z-10 bg-gradient-to-b ${BG_TEXT[activeCategory.bg]} transition-all duration-700`} />
          <div className="fixed inset-0 -z-10 opacity-40">
            <AmbientParticles variant={activeCategory.bg} />
          </div>

          <Header onSelectSearchResult={handleSearchSelect} />
          <CategoryNav active={activeCatId} onSelect={handleSelectCategory} />

          <AnimatePresence mode="wait">
            {!showIntro && (
              <ProductGrid
                key={activeCatId}
                category={activeCategory}
                items={activeProducts}
                onOpen={openProduct}
              />
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showIntro && entered && (
          <CategoryIntro category={activeCategory} onDone={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <ProductModal
        item={selectedProduct}
        categoryEmoji={CATEGORIES.find((c) => c.id === selectedProduct?.catId)?.emoji || activeCategory.emoji}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  )
}
