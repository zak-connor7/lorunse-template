'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const partners = [
  { name: 'Avantis', mark: '◈' },
  { name: 'Logoipsum', mark: '⟳' },
  { name: 'Tempbix', mark: '◎' },
  { name: 'Vantara', mark: '⬡' },
]

export default function Partners() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section className="bg-white border-y border-border py-10" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center gap-12 md:gap-20 flex-wrap">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex items-center gap-2 text-muted hover:text-navy transition-colors"
            >
              <span className="text-2xl">{partner.mark}</span>
              <span className="font-semibold text-[13px] tracking-[0.08em] uppercase">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
