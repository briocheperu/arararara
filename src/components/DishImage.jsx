import React, { useState } from 'react'

// Renders the dish photo if it loads correctly; otherwise falls back to a
// tasteful gradient + emoji placeholder so the layout never breaks while
// the restaurant is still adding real photography.
export default function DishImage({ src, emoji = '🍽️', alt = '', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-orange/30 via-carbon2 to-carbon ${className}`}>
        <span className="text-5xl opacity-70 select-none">{emoji}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
