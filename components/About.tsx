'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="flex gap-1.5 shrink-0">
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} className="w-[7px] h-[7px] rotate-45 bg-rust" />
        ))}
      </div>
      <div className="flex-1 border-b border-dashed border-border" />
      <span className="text-[10px] tracking-[0.22em] uppercase font-medium text-muted shrink-0">
        {label}
      </span>
    </div>
  )
}

export { SectionDivider }

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="bg-white py-20 lg:py-28" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionDivider label="About Us" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-[38px] md:text-[52px] leading-[1.05] text-navy uppercase mb-8">
              Discover a Sanctuary of Comfort and Sophistication Crafted to Elevate Your Travel Experience.
            </h2>
            <p className="text-[14px] leading-relaxed text-muted max-w-md mb-6">
              Nestled in the breathtaking landscape of Horrise, Switzerland, Lorünse Hotel has been welcoming discerning travellers since 1970. Every detail — from our hand-selected furnishings to our personalised service — is designed to create an experience that transcends the ordinary.
            </p>
            <p className="text-[14px] leading-relaxed text-muted max-w-md">
              We believe that true luxury lies not in extravagance, but in the warmth of a perfect welcome and the quiet confidence of knowing every need has been anticipated.
            </p>

            <a
              href="#rooms"
              className="inline-flex items-center gap-2 mt-10 text-[12px] tracking-[0.14em] font-semibold text-white uppercase px-7 py-3.5 bg-navy hover:bg-navy/90 transition-colors"
            >
              → Discover Our Rooms
            </a>
          </motion.div>

          {/* Right: pill image */}
          <motion.div
            className="flex justify-end"
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div
              className="relative overflow-hidden w-full max-w-[380px]"
              style={{ borderRadius: '9999px', aspectRatio: '3/4' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=760&q=80"
                alt="Lorünse hotel interior"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
