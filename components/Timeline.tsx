'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionDivider } from './About'

const steps = [
  {
    year: '1970',
    step: '01',
    heading: '1970 – The Beginning',
    body: 'Lorünse Hotel began its journey in 1970 as a small family-run retreat. Built with passion and a vision for warm hospitality, it quickly became known for its peaceful ambiance and personalised service that made every guest feel at home.',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=540&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=540&q=80',
    ],
  },
  {
    year: '1980',
    step: '02',
    heading: '1980 – A New Chapter',
    body: 'By 1980, Lorünse expanded into a modern boutique hotel. New suites, upgraded dining experiences, and improved amenities elevated the guest experience while maintaining the same warmth and personal touch that made us famous.',
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=540&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=540&q=80',
    ],
  },
]

function TimelineStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className="relative grid md:grid-cols-2 gap-10 lg:gap-20 items-start py-16 border-b border-border last:border-0">
      {/* Watermark year */}
      <div
        className="absolute inset-0 flex items-center justify-end pr-4 pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-display text-[200px] leading-none text-navy"
          style={{ opacity: 0.04, userSelect: 'none' }}
        >
          {step.year}
        </span>
      </div>

      {/* Images */}
      <motion.div
        className="flex flex-col gap-4 relative z-10"
        initial={{ opacity: 0, x: -24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {step.images.map((src, i) => (
          <div key={i} className="relative overflow-hidden rounded" style={{ aspectRatio: '4/3' }}>
            <Image src={src} alt={`${step.heading} ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </motion.div>

      {/* Text */}
      <motion.div
        className="relative z-10 md:pt-12"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.15 }}
      >
        <span className="text-[11px] tracking-[0.2em] text-muted font-medium uppercase block mb-4">
          {step.step}
        </span>
        <h3 className="font-display text-[34px] md:text-[42px] text-navy leading-tight uppercase mb-6">
          {step.heading}
        </h3>
        <p className="text-[14px] leading-relaxed text-muted max-w-md">
          {step.body}
        </p>
      </motion.div>
    </div>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <SectionDivider label="Growth Timeline" />
        <motion.h2
          className="font-display text-[38px] md:text-[52px] leading-[1.05] text-navy uppercase mb-4 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Discover Why Travelers Love Staying With Us
        </motion.h2>
        <div className="mt-12">
          {steps.map((step, i) => (
            <TimelineStep key={step.year} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
