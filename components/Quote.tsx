'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const galleryImages = [
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=480&q=80',
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=480&q=80',
  'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=480&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=480&q=80',
]

export default function Quote() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="bg-white py-20 lg:py-28" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Testimonial */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=112&q=80"
              alt="Tom Zack"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-navy tracking-[0.12em] uppercase mb-1">
              Mr. Tom Zack, Co-Innovator
            </p>
            <blockquote className="font-display text-[22px] md:text-[28px] text-navy leading-snug italic">
              "Luxury is not in gold or marble — it's in the warmth of a perfect welcome."
            </blockquote>
          </div>
        </motion.div>

        {/* 2×2 gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              className="relative overflow-hidden"
              style={{ borderRadius: 4, aspectRatio: '4/3' }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08 }}
            >
              <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
