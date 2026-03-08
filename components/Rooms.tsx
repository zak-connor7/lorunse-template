'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Maximize2 } from 'lucide-react'
import { SectionDivider } from './About'

const rooms = [
  {
    name: 'Royal Ambassador Suite',
    price: 99,
    guests: 4,
    size: 40,
    bathroom: 40,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=640&q=80',
  },
  {
    name: 'Ambassador Luxury Suite',
    price: 49,
    guests: 4,
    size: 20,
    bathroom: 30,
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=640&q=80',
  },
  {
    name: 'Monarch Prestige Suite',
    price: 89,
    guests: 2,
    size: 35,
    bathroom: 25,
    image: 'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=640&q=80',
  },
  {
    name: 'Majestic Heritage Suite',
    price: 79,
    guests: 3,
    size: 30,
    bathroom: 20,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=640&q=80',
  },
]

function RoomCard({ room, index }: { room: typeof rooms[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', borderRadius: 4 }}>
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Price badge */}
        <div
          className="absolute top-4 left-4 text-white text-[11px] font-semibold tracking-[0.08em] px-3 py-1.5"
          style={{ background: '#0c1731' }}
        >
          from ${room.price}
        </div>
      </div>

      <div className="pt-4 pb-6">
        <h3 className="font-display text-[22px] text-navy leading-tight mb-3 uppercase">
          {room.name}
        </h3>
        <div className="flex items-center gap-5 text-[12px] text-muted">
          <span className="flex items-center gap-1.5">
            <Users size={13} strokeWidth={1.5} />
            {room.guests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 size={13} strokeWidth={1.5} />
            {room.size}ft Room
          </span>
          <span className="text-[#ddd8d2]">·</span>
          <span>{room.bathroom}ft Bathroom</span>
        </div>
      </div>
    </motion.div>
  )
}

const marqueeItems = [
  'EXCLUSIVE LOUNGE', 'PRIVATE JACUZZI', 'FINE DINING', 'MOUNTAIN VIEWS', 'SPA RETREAT', 'BUTLER SERVICE',
  'EXCLUSIVE LOUNGE', 'PRIVATE JACUZZI', 'FINE DINING', 'MOUNTAIN VIEWS', 'SPA RETREAT', 'BUTLER SERVICE',
]

export default function Rooms() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="rooms" className="bg-white pt-4 pb-0">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12" ref={ref}>
        <SectionDivider label="Luxury Rooms" />

        <div className="flex items-end justify-between mb-12">
          <motion.h2
            className="font-display text-[38px] md:text-[52px] leading-[1.05] text-navy uppercase max-w-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Where Luxury Meets Unforgettable Moments
          </motion.h2>
          <motion.a
            href="#booking"
            className="hidden md:inline-flex text-[11px] tracking-[0.14em] font-semibold text-white uppercase px-6 py-3 bg-navy shrink-0 mb-2"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            → Discover Our Rooms
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {rooms.map((room, i) => (
            <RoomCard key={room.name} room={room} index={i} />
          ))}
        </div>

        <div className="mt-10 mb-4 text-center">
          <a href="#booking" className="inline-flex text-[11px] tracking-[0.14em] font-semibold text-white uppercase px-8 py-3.5 bg-navy">
            → More Rooms
          </a>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="mt-16 py-8 overflow-hidden border-y border-border">
        <div className="flex whitespace-nowrap marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} className="font-display text-[56px] md:text-[72px] text-navy leading-none px-8 shrink-0 flex items-center gap-8">
              {item}
              <span className="text-rust text-[40px] md:text-[56px] mx-2">✈</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
