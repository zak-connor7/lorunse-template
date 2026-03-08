'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionDivider } from './About'

const articles = [
  {
    date: 'Sep 5, 2025',
    title: 'Discover Smart Tips for Booking Hotels More Easily',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=560&q=80',
  },
  {
    date: 'Feb 6, 2025',
    title: 'Flore Travel Destinations with Affordable Hotel Booking',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=560&q=80',
  },
  {
    date: 'Sep 7, 2025',
    title: 'Plan Stress-Free Trips with Expert Hotel Booking Advice',
    image: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?w=560&q=80',
  },
]

export default function News() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="news" className="bg-white py-20 lg:py-28" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <SectionDivider label="News & Articles" />

        <motion.h2
          className="font-display text-[34px] md:text-[46px] leading-[1.05] text-navy uppercase mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Discover Travel Stories, Tips, and Hotel Insights Here
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {articles.map((article, i) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-4" style={{ borderRadius: 4, aspectRatio: '4/3' }}>
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-[11px] text-muted mb-2">{article.date}</p>
              <h3 className="font-display text-[19px] text-navy leading-snug uppercase group-hover:text-rust transition-colors">
                {article.title}
              </h3>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#"
            className="inline-flex text-[11px] tracking-[0.14em] font-semibold text-white uppercase px-8 py-3.5 bg-navy"
          >
            → More News
          </a>
        </div>
      </div>
    </section>
  )
}
