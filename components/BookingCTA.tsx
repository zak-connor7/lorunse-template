'use client'

import { useState } from 'react'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function BookingCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [adults, setAdults] = useState('Adults')
  const [children, setChildren] = useState('Children')

  return (
    <section
      id="booking"
      ref={ref}
      className="relative min-h-[560px] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1400&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-navy/60" />

      {/* Booking card */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 flex justify-end">
        <motion.div
          className="bg-white w-full max-w-lg p-8 md:p-10"
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[10px] tracking-[0.22em] uppercase text-rust font-semibold mb-3">
            Choose Data to Search
          </p>
          <h2 className="font-display text-[34px] md:text-[42px] text-navy uppercase leading-tight mb-8">
            Book Your Stay
          </h2>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-[10px] tracking-[0.14em] uppercase text-muted font-medium block mb-1.5">
                Check In
              </label>
              <input
                type="text"
                placeholder="dd/mm/yyyy"
                className="w-full border border-border px-3 py-2.5 text-[13px] text-navy placeholder-muted focus:outline-none focus:border-rust"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.14em] uppercase text-muted font-medium block mb-1.5">
                Check Out
              </label>
              <input
                type="text"
                placeholder="dd/mm/yyyy"
                className="w-full border border-border px-3 py-2.5 text-[13px] text-navy placeholder-muted focus:outline-none focus:border-rust"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="relative">
              <select
                value={adults}
                onChange={e => setAdults(e.target.value)}
                className="w-full appearance-none border border-border px-3 py-2.5 text-[13px] text-navy focus:outline-none focus:border-rust bg-white"
              >
                <option>Adults</option>
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <option key={n} value={n}>{n} Adult{n > 1 ? 's' : ''}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            </div>
            <div className="relative">
              <select
                value={children}
                onChange={e => setChildren(e.target.value)}
                className="w-full appearance-none border border-border px-3 py-2.5 text-[13px] text-navy focus:outline-none focus:border-rust bg-white"
              >
                <option>Children</option>
                {[0, 1, 2, 3, 4].map(n => (
                  <option key={n} value={n}>{n} Child{n !== 1 ? 'ren' : ''}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            </div>
          </div>

          <button
            className="w-full py-3.5 text-[12px] tracking-[0.12em] font-semibold text-white uppercase transition-opacity hover:opacity-90"
            style={{ background: '#b8694e' }}
          >
            → Check Availability
          </button>

          <p className="text-[11px] text-muted text-center mt-4">
            Book through{' '}
            <a href="#" className="text-navy underline">example.com</a>
            {' '}&amp; get{' '}
            <span className="text-rust font-semibold">5% off</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
