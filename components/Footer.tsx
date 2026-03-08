'use client'

import Image from 'next/image'
import { LogoMark } from './Nav'

const footerLinks = {
  'Essential Pages': ['About Us', 'Contact Us', 'Review', '404'],
  'Other Pages': ['Room', 'Room Details', 'Blog', 'Blog Details'],
  'More Pages': ['Career', 'Career Details', 'FAQ'],
}

const galleryImages = [
  'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=500&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80',
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=500&q=80',
]

export default function Footer() {
  return (
    <>
      {/* Pre-footer gallery */}
      <div className="grid grid-cols-3 gap-1 bg-white pb-0">
        {galleryImages.map((src, i) => (
          <div key={i} className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Main footer */}
      <footer className="bg-navy pt-16 pb-0 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-12">
          <div className="flex flex-col md:flex-row gap-10 md:gap-0">

            {/* Brand column */}
            <div className="md:w-[28%] shrink-0">
              <div className="flex items-center gap-2 mb-4">
                <LogoMark size={32} />
                <span className="text-[11px] tracking-[0.22em] font-semibold text-white">LORÜNSE</span>
              </div>
              <p className="text-[12px] text-white/50 leading-relaxed uppercase tracking-[0.1em] mb-8">
                Superpowers,<br />Everywhere You Work
              </p>
              <p className="text-[11px] text-white/30">
                Copyright &amp; design by @Tempbix · 2025
              </p>
            </div>

            {/* Divider */}
            <div
              className="hidden md:block shrink-0 mx-10"
              style={{ width: 1, background: 'rgba(255,255,255,0.08)', alignSelf: 'stretch' }}
            />

            {/* Link columns */}
            <div className="flex-1 grid grid-cols-3 gap-8">
              {Object.entries(footerLinks).map(([heading, links]) => (
                <div key={heading}>
                  <h4 className="text-[12px] font-semibold text-white/80 mb-5 tracking-[0.08em]">{heading}</h4>
                  <ul className="space-y-3">
                    {links.map(link => (
                      <li key={link}>
                        <a href="#" className="text-[13px] text-white/50 hover:text-white transition-colors">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Giant brand name at bottom */}
        <div className="overflow-hidden px-2 pb-0 pointer-events-none select-none" aria-hidden>
          <p
            className="font-display leading-none text-center"
            style={{
              fontSize: 'clamp(80px, 14vw, 200px)',
              color: '#b8694e',
              opacity: 0.9,
              letterSpacing: '-0.01em',
            }}
          >
            LORÜNSE
          </p>
        </div>
      </footer>
    </>
  )
}
