import { useEffect } from 'react'
import { ScrollFX, TopBar, Nav, Hero, Marquee, Services, Split, Gallery, About, Contact, Footer, StickyBar } from './components/Sections.jsx'
import Menu from './components/Menu.jsx'
import Reviews from './components/Reviews.jsx'
import Booking from './components/Booking.jsx'

export default function App() {
  // In-page links scroll smoothly without putting "#section" in the address bar.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      const id = a.getAttribute('href').slice(1)
      const el = id === 'top' || !id ? document.body : document.getElementById(id)
      if (!el) return
      e.preventDefault()
      if (el === document.body) window.scrollTo({ top: 0, behavior: 'smooth' })
      else el.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', location.pathname + location.search)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <ScrollFX />
      <TopBar />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Split />
        <Menu />
        <Gallery />
        <Reviews />
        <About />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
