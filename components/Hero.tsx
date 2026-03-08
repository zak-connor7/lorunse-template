'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" className="pt-[72px] bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Mobile: stack vertically. Desktop: side by side */}
        <div
          className="flex flex-col md:flex-row md:items-start gap-6 pt-6 pb-0"
          style={{ minHeight: 'calc(100vh - 120px)' }}
        >
          {/* Left: brand name + tagline */}
          <motion.div
            className="flex-1 min-w-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1
              className="font-display leading-[0.86] text-navy select-none"
              style={{ fontSize: 'clamp(56px, 15vw, 215px)', letterSpacing: '-0.02em' }}
            >
              LORÜNSE
            </h1>
            <p className="mt-4 text-[14px] text-muted max-w-[260px] leading-relaxed">
              Welcome to a world where luxury meets serenity.
            </p>
          </motion.div>

          {/* Right: location + pill image */}
          <div className="flex flex-col items-end gap-4 pt-1 shrink-0">
            <motion.p
              className="text-[11px] tracking-[0.18em] uppercase text-muted font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Heart of Horrise, Switzerland
            </motion.p>

            <motion.div
              className="relative overflow-hidden"
              style={{
                borderRadius: '9999px',
                width: 'clamp(200px, 50vw, 360px)',
                aspectRatio: '2/3',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <Image
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=720&q=80"
                alt="Luxury hotel suite"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
