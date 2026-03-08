'use client'

import { useState } from 'react'
import { Menu, X, CalendarDays } from 'lucide-react'

function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.65)} viewBox="0 0 38 25" fill="none">
      <path d="M3 23C3 13.5 10 3 19 3C28 3 35 13.5 35 23" stroke="#b8694e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M9 23C9 16.5 13.5 10 19 10C24.5 10 29 16.5 29 23" stroke="#b8694e" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

export { LogoMark }

const navLinks = ['About', 'Rooms', 'Amenities', 'Reviews', 'News']

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white" style={{ borderBottom: '1px solid #e8e3dd' }}>
        <div className="relative flex items-center h-[72px] px-6 lg:px-12">
          <button onClick={() => setOpen(true)} className="text-navy hover:opacity-60 transition-opacity">
            <Menu size={20} strokeWidth={1.5} />
          </button>

          <a href="#" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
            <LogoMark />
            <span className="text-[10.5px] tracking-[0.25em] font-semibold text-navy leading-none">LORÜNSE</span>
          </a>

          <div className="ml-auto flex items-center gap-6">
            <a href="tel:+12345678900" className="hidden md:block text-[13px] font-medium text-navy">
              +123 456 789 00
            </a>
            <a
              href="#booking"
              className="flex items-center gap-2 text-white text-[11px] tracking-[0.1em] font-semibold px-5 py-3 uppercase"
              style={{ background: '#b8694e' }}
            >
              <CalendarDays size={13} />
              Reservation
            </a>
          </div>
        </div>
      </header>

      {/* Mobile / hamburger menu overlay */}
      {open && (
        <div className="fixed inset-0 z-[100] flex flex-col p-8 md:p-16 bg-navy">
          <button onClick={() => setOpen(false)} className="self-end text-white mb-12 hover:opacity-60 transition-opacity">
            <X size={22} strokeWidth={1.5} />
          </button>
          <nav className="flex flex-col gap-8">
            {navLinks.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="font-display text-[56px] md:text-[72px] text-white leading-none hover:text-rust transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-16">
            <a href="tel:+12345678900" className="text-white/60 text-sm">+123 456 789 00</a>
          </div>
        </div>
      )}
    </>
  )
}
