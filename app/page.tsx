import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Rooms from '@/components/Rooms'
import Quote from '@/components/Quote'
import Amenities from '@/components/Amenities'
import Reviews from '@/components/Reviews'
import Timeline from '@/components/Timeline'
import BookingCTA from '@/components/BookingCTA'
import News from '@/components/News'
import Partners from '@/components/Partners'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Rooms />
      <Quote />
      <Amenities />
      <Reviews />
      <Timeline />
      <BookingCTA />
      <News />
      <Partners />
      <Footer />
    </main>
  )
}
