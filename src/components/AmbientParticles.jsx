import React, { useEffect, useRef } from 'react'

// Lightweight canvas particle field. Variants: 'embers' | 'smoke' | 'bubbles' | 'warm' | 'orange-dark'
// Kept intentionally subtle — this is atmosphere, not the main event.
export default function AmbientParticles({ variant = 'embers', className = '' }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width, height
    let particles = []

    const palette = {
      embers: ['#F4B400', '#F57C00', '#D62828'],
      smoke: ['#3a3a3a', '#4a4a4a'],
      bubbles: ['#F4B400', '#F8F5F0'],
      warm: ['#F57C00', '#F4B400'],
      'orange-dark': ['#F57C00', '#D62828'],
    }[variant] || ['#F4B400']

    const count = variant === 'smoke' ? 14 : variant === 'bubbles' ? 22 : 26

    function resize() {
      width = canvas.width = canvas.offsetWidth * devicePixelRatio
      height = canvas.height = canvas.offsetHeight * devicePixelRatio
    }

    function makeParticle() {
      const isBubble = variant === 'bubbles'
      const isSmoke = variant === 'smoke'
      return {
        x: Math.random() * width,
        y: height + Math.random() * 100,
        r: (isSmoke ? Math.random() * 40 + 20 : Math.random() * 3 + 1.5) * devicePixelRatio,
        speed: (isSmoke ? Math.random() * 0.4 + 0.15 : Math.random() * 0.8 + 0.3) * devicePixelRatio,
        drift: (Math.random() - 0.5) * (isBubble ? 0.6 : 0.3) * devicePixelRatio,
        color: palette[Math.floor(Math.random() * palette.length)],
        alphaBase: isSmoke ? Math.random() * 0.06 + 0.02 : Math.random() * 0.5 + 0.2,
        life: Math.random() * 1,
      }
    }

    function init() {
      resize()
      particles = Array.from({ length: count }, makeParticle)
    }

    function tick() {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.y -= p.speed
        p.x += p.drift
        p.life += 0.004
        const fade = Math.sin(p.life * Math.PI)
        ctx.beginPath()
        ctx.fillStyle = p.color
        ctx.globalAlpha = Math.max(0, p.alphaBase * fade)
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        if (p.y < -60 || p.life >= 1) {
          Object.assign(p, makeParticle(), { y: height + Math.random() * 60 })
        }
      })
      ctx.globalAlpha = 1
      rafRef.current = requestAnimationFrame(tick)
    }

    init()
    tick()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [variant])

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 w-full h-full ${className}`} aria-hidden="true" />
}
