'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionDivider } from './About'

const reviews = [
  {
    name: 'Michael J.',
    platform: 'X',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80',
    quote: 'Every guest is treated as a personal guest of honor — with experiences crafted around their preferences and passions.',
    source: 'Logoipsum',
    date: 'Sep 5, 2022',
  },
  {
    name: 'David S.',
    platform: 'F',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80',
    quote: 'We treat each visitor as a distinguished guest, crafting unique experiences that reflect their personal preferences.',
    source: 'Logoipsum',
    date: 'Feb 12, 2023',
  },
  {
    name: 'William B.',
    platform: 'in',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80',
    quote: 'Every guest is treated as a personal guest of honor — with experiences crafted around their preferences and passions.',
    source: 'Logoipsum',
    date: 'Apr 01, 2023',
  },
  {
    name: 'Matthew W.',
    platform: 'G',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&q=80',
    quote: 'At our hotel, no two stays are the same — every guest enjoys a bespoke experience, from custom dining options.',
    source: 'Logoipsum',
    date: 'Feb 10, 2020',
  },
  {
    name: 'Joshua M.',
    platform: 'X',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&q=80',
    quote: 'From arrival to departure, our guests are immersed in personalized luxury, with thoughtful touches an expectations.',
    source: 'Logoipsum',
    date: 'July 29, 2022',
  },
  {
    name: 'Daniel T.',
    platform: 'F',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&q=80',
    quote: 'Our team anticipates your every need, offering curated experiences and exclusive amenities that transform every stay.',
    source: 'Logoipsum',
    date: 'Apr 01, 2023',
  },
]

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: (index % 3) * 0.1 }}
      className="bg-white rounded-sm p-6 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
            <Image src={review.avatar} alt={review.name} fill className="object-cover" />
          </div>
          <span className="text-[12px] font-semibold tracking-[0.12em] text-navy uppercase">
            {review.name}
          </span>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-navy shrink-0"
          style={{ border: '1.5px solid #ddd8d2' }}
        >
          {review.platform}
        </div>
      </div>

      <div className="border-b border-dashed border-border" />

      <p className="text-[13px] leading-relaxed text-muted flex-1">
        "{review.quote}"
      </p>

      <div className="flex items-center justify-between pt-2">
        <span className="text-[11px] font-semibold text-navy/40 tracking-widest">✦ {review.source}</span>
        <span className="text-[11px] text-muted">{review.date}</span>
      </div>
    </motion.div>
  )
}

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="reviews" className="py-20 lg:py-28" style={{ background: '#f5f0ea' }} ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="w-[7px] h-[7px] rotate-45 bg-rust" />
                ))}
              </div>
              <div className="flex-1 border-b border-dashed border-border" />
              <span className="text-[10px] tracking-[0.22em] uppercase font-medium text-muted shrink-0">
                1K+ Feedbacks
              </span>
            </div>

            <div className="flex items-end gap-8">
              <motion.h2
                className="font-display text-[38px] md:text-[52px] leading-[1.05] text-navy uppercase"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                Happy Users Say's<br />About Us
              </motion.h2>

              <motion.div
                className="flex items-center gap-3 mb-2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map(i => (
                    <div key={i} className="w-4 h-4 rounded-full bg-rust/80" />
                  ))}
                </div>
                <span className="font-display text-4xl text-navy">4.9</span>
                <span className="text-[12px] font-semibold text-muted">Excellent</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Review cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <ReviewCard key={review.name + i} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
