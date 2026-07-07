import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Copy, Check } from 'lucide-react'
import QRCode from 'qrcode'
import { useApp } from '../context/AppContext'

export default function ShareModal({ open, onClose }) {
  const { t } = useApp()
  const [qr, setQr] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    QRCode.toDataURL(window.location.href, {
      margin: 1,
      width: 240,
      color: { dark: '#121212', light: '#F8F5F0' },
    }).then(setQr)
  }, [open])

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed z-[91] left-1/2 top-1/2 w-[90vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-3xl glass border border-cream/10 p-7 text-center"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-cream/50 hover:text-cream">
              <X size={20} />
            </button>
            <h3 className="font-display font-bold text-lg uppercase tracking-wide mb-4">{t.shareTitle}</h3>

            {qr && (
              <div className="mx-auto w-fit rounded-2xl overflow-hidden border-4 border-gold/70 mb-5">
                <img src={qr} alt="QR" className="w-48 h-48" />
              </div>
            )}
            <p className="text-xs text-cream/50 mb-5">{t.scanQr}</p>

            <button
              onClick={copyLink}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold via-orange to-red text-carbon font-display font-bold text-sm py-3 uppercase tracking-wide"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? t.shareCopied : t.shareCopy}
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
