'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Clock, Wifi, Briefcase, Waves, Car,
  Coffee, Bell, Package, Gamepad2, Dumbbell,
} from 'lucide-react'

const amenities = [
  { icon: Clock,     label: '24hr Reception' },
  { icon: Wifi,      label: 'Free Wifi & Lounge' },
  { icon: Briefcase, label: 'Business Centre' },
  { icon: Waves,     label: 'Swimming Pool' },
  { icon: Car,       label: 'Parking' },
  { icon: Coffee,    label: 'Coffee Shop' },
  { icon: Bell,      label: 'Room Service 24/7' },
  { icon: Package,   label: 'Luggage Storage' },
  { icon: Gamepad2,  label: 'Board Games Area' },
  { icon: Dumbbell,  label: 'Pool & Fitness' },
]

export default function Amenities() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="amenities" className="bg-white py-20 lg:py-24" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

        {/* Two wide images */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-14">
          <motion.div
            className="relative overflow-hidden"
            style={{ borderRadius: 6, aspectRatio: '4/3' }}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80"
              alt="Hotel lounge"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            className="relative overflow-hidden"
            style={{ borderRadius: 6, aspectRatio: '4/3' }}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80"
              alt="Hotel dining area"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Icon grid — 5 columns × 2 rows */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-y-8 gap-x-4 pt-4">
          {amenities.map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center gap-3 text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.06 }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ border: '1.5px solid #ddd8d2' }}>
                <Icon size={20} strokeWidth={1.25} color="#b8694e" />
              </div>
              <span className="text-[11px] text-muted leading-tight max-w-[90px]">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
