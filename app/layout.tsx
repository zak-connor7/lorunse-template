import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lorünse — Where Luxury Meets Serenity',
  description: 'Experience a sanctuary of comfort and sophistication crafted to elevate your travel experience. Located in the heart of Horrise, Switzerland.',
  openGraph: {
    title: 'Lorünse — Where Luxury Meets Serenity',
    description: 'Experience a sanctuary of comfort and sophistication crafted to elevate your travel experience.',
    siteName: 'Lorünse Hotel',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
