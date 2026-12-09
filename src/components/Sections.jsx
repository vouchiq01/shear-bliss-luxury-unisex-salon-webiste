import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'
import Logo, { LogoMark } from './Logo.jsx'
import { SITE, tel, mapsEmbed, mapsLink } from '../data/site.js'
import { ALL_SERVICES } from '../data/services.js'

/* ---------- motion helpers ---------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

// Fades/slides children in as they scroll into view. `from` = up | left | right | zoom.
export function Reveal({ as: Tag = 'div', delay = 0, from = 'up', className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag ref={ref} className={`reveal from-${from} ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

function Count({ to, prefix = '', suffix = '' }) {
  const [ref, seen] = useInView(0.4)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(to)
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return (
    <span ref={ref}>
      {prefix}
      {n}
      {suffix}
    </span>
  )
}

// Scroll progress bar + hero parallax, written to CSS variables.
export function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js')
    let raf = 0
    const update = () => {
      raf = 0
      const max = root.scrollHeight - innerHeight
      root.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0)
      root.style.setProperty('--sy', Math.min(scrollY, 900))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => {
      removeEventListener('scroll', on)
      removeEventListener('resize', on)
    }
  }, [])
  return <div className="progress" aria-hidden="true" />
}

const LINKS = [
  ['services', 'Services'],
  ['menu', 'Rates'],
  ['gallery', 'Gallery'],
  ['reviews', 'Reviews'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

export function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap topbar-in">
        <span>
          <Icon name="pin" size={15} /> {SITE.addressShort}
        </span>
        {SITE.hoursSummary && (
          <span>
            <Icon name="clock" size={15} /> {SITE.hoursSummary}
          </span>
        )}
        <a href={tel(SITE.phone)}>
          <Icon name="phone" size={15} /> {SITE.phone}
        </a>
      </div>
    </div>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className={`nav ${open ? 'open' : ''}`}>
      <div className="wrap nav-in">
        <Logo onClick={() => setOpen(false)} />
        <nav className="links" aria-label="Primary">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#book" className="btn btn-gold sm" onClick={() => setOpen(false)}>
            Book Appointment
          </a>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}

const HEADLINE = ['Expert', 'haircuts', '&', 'relaxing', 'hair', 'spa']

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <img src="/img/hero.jpg" alt="" fetchpriority="high" />
        <span className="orb o1" />
        <span className="orb o2" />
        <span className="orb o3" />
      </div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker">
            <i /> Luxury unisex salon · Kadugodi, Bengaluru
          </p>
          <h1 aria-label="Expert haircuts & relaxing hair spa">
            {HEADLINE.map((w, i) => (
              <span key={i} className="w" style={{ '--i': i }} aria-hidden="true">
                <span className={i >= 4 ? 'grad-light' : ''}>{w}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="lead">
            Haircuts, styling, colour, hair spa, extensions, facials, nails and grooming for ladies and gents, in a
            calm, luxurious space near SMD Altezz, Belatur Colony.
          </p>
          <div className="hero-cta">
            <a href="#book" className="btn btn-gold pulse">
              Book an appointment <Icon name="arrow" size={18} />
            </a>
            <a href={tel(SITE.phone)} className="btn btn-light">
              <Icon name="phone" size={18} /> Call {SITE.phone}
            </a>
          </div>
        </div>

        <div className="badge" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="spin">
            <defs>
              <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text>
              <textPath href="#ring" startOffset="0">
                SHEAR BLISS • LUXURY • UNISEX • SALON • HAIR • SPA •&nbsp;
              </textPath>
            </text>
          </svg>
          <LogoMark size={88} />
        </div>
      </div>

      <div className="wrap stats">
        <div>
          <b>{SITE.rating.toFixed(1)}★</b>
          <span>Google rating</span>
        </div>
        <div>
          <b>
            <Count to={SITE.ratingCount} />
          </b>
          <span>Google reviews</span>
        </div>
        <div>
          <b>
            <Count to={ALL_SERVICES.length} />
          </b>
          <span>services on offer</span>
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const words = ['Haircuts', 'Hair Styling', 'Colour', 'Hair Spa', 'Extensions', 'Facials', 'Pedicure', 'Nail Extensions', 'Threading', 'Shaving']
  const row = [...words, ...words]
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee">
        <div className="track">
          {row.map((w, i) => (
            <span key={i}>
              {w}
              <i />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const FEATURED = [
  { img: 'stylist', title: 'Haircuts & Styling', text: 'Cuts chosen for your face shape, and styling for every day or a big occasion.' },
  { img: 'hair-back', title: 'Hair Colour', text: 'Highlights, bold shades or a subtle change, with a consultation first.' },
  { img: 'spa', title: 'Hair Spa & Care', text: 'Relaxing hair spa and care treatments that nourish and restore.' },
  { img: 'salon-light', title: 'Hair Extensions', text: 'Added length and volume, blended to look natural.' },
  { img: 'facial', title: 'Facials & Skin Care', text: 'Spa facials, anti-acne facials and skin treatments.' },
  { img: 'nails', title: 'Nails & Grooming', text: 'Pedicure, acrylic nail extensions, threading and shaving.' },
]

export function Services() {
  return (
    <section className="section mesh" id="services">
      <div className="wrap">
        <Reveal className="head">
          <h2>
            Our <span className="grad">services</span>
          </h2>
          <p>Hair, skin and nails, cared for by a trained team in one place.</p>
        </Reveal>
        <div className="cards">
          {FEATURED.map((f, i) => (
            <Reveal key={f.title} as="a" href="#menu" delay={(i % 3) * 110} className="card">
              <div className="ph">
                <img src={`/img/${f.img}.jpg`} alt="" loading="lazy" />
                <span className="num">0{i + 1}</span>
              </div>
              <div className="cb">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="from">
                  <b>Ask for price</b>
                  <span className="go">
                    <Icon name="arrow" size={18} />
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Split() {
  return (
    <section className="split" aria-label="Ladies and Gents">
      {[
        { img: 'hair-back', t: 'Ladies', d: 'Haircuts, styling, colour, hair spa, facials, nails and threading.', from: 'left' },
        { img: 'barber-fade', t: 'Gents', d: 'Haircuts, styling, shaving, hair spa and skin care.', from: 'right' },
      ].map((c) => (
        <Reveal key={c.t} as="a" from={c.from} href="#menu" className="pane">
          <img src={`/img/${c.img}.jpg`} alt="" loading="lazy" />
          <div>
            <h3>{c.t}</h3>
            <p>{c.d}</p>
            <span className="more">
              See the services <Icon name="arrow" size={16} />
            </span>
          </div>
        </Reveal>
      ))}
    </section>
  )
}

// Stock photos for now. Replace the files in public/img with real photos of the salon, keeping the same names.
const SHOTS = [
  ['salon-rose', 'Styling', 'tall'],
  ['barbershop', 'Grooming', 'wide'],
  ['nails', 'Nail care', ''],
  ['stylist', 'Blow-dry finish', ''],
  ['shave', 'Shave & beard', 'tall'],
  ['foot-spa', 'Pedicure & foot care', 'wide'],
  ['barber-dryer', 'Styling', ''],
  ['spa', 'Spa care', ''],
]

export function Gallery() {
  return (
    <section className="section mesh alt" id="gallery">
      <div className="wrap">
        <Reveal className="head">
          <h2>
            Looks we <span className="grad">love</span>
          </h2>
          <p>A taste of the styling, spa and grooming we do.</p>
        </Reveal>
        <div className="mosaic">
          {SHOTS.map(([f, cap, shape], i) => (
            <Reveal key={f} as="figure" from="zoom" delay={(i % 4) * 90} className={`shot ${shape}`}>
              <img src={`/img/${f}.jpg`} alt={cap} loading="lazy" />
              <figcaption>{cap}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-in">
        <Reveal from="left" className="about-img">
          <img src="/img/salon-rose.jpg" alt="Styling chairs in a salon" loading="lazy" />
          <span className="chip-float">Ladies &amp; Gents · one salon</span>
        </Reveal>
        <Reveal from="right" className="about-copy">
          <h2>
            About <span className="grad">Shear Bliss</span>
          </h2>
          <p>
            Shear Bliss Luxury Unisex Salon is a professional beauty salon in Belatur Colony, Kadugodi, offering expert
            haircuts and relaxing hair spa treatments, along with colour, styling, facials, nails and grooming for
            everyone in the family.
          </p>
          <ul className="facts">
            <li>Rated {SITE.rating.toFixed(1)} by {SITE.ratingCount} guests on Google</li>
            <li>Hair, skin, nails and grooming under one roof</li>
            <li>A consultation before colour and treatments</li>
            <li>Book online, on WhatsApp or by phone</li>
          </ul>
          <a href="#book" className="btn btn-gold">
            Book an appointment <Icon name="arrow" size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  const wa = SITE.whatsapp && `https://wa.me/${SITE.whatsapp}`
  return (
    <section className="section mesh alt" id="contact">
      <div className="wrap">
        <Reveal className="head">
          <h2>
            Visit <span className="grad">us</span>
          </h2>
          <p>Call, message or drop in. We’d love to see you.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal from="left" className="info">
            <div className="row">
              <Icon name="pin" />
              <div>
                <b>Address</b>
                <p>{SITE.address}</p>
              </div>
            </div>
            <div className="row">
              <Icon name="phone" />
              <div>
                <b>Phone</b>
                <p>
                  <a href={tel(SITE.phone)}>{SITE.phone}</a>
                </p>
              </div>
            </div>
            {SITE.email && (
              <div className="row">
                <Icon name="mail" />
                <div>
                  <b>Email</b>
                  <p>
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </p>
                </div>
              </div>
            )}
            {SITE.hours.length > 0 && (
              <div className="row">
                <Icon name="clock" />
                <div>
                  <b>Opening hours</b>
                  <table className="hours">
                    <tbody>
                      {SITE.hours.map(([d, t]) => (
                        <tr key={d}>
                          <td>{d}</td>
                          <td>{t}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            <div className="social">
              <a className="btn btn-gold sm" href="#book">
                Book appointment
              </a>
              {wa && (
                <a className="btn btn-ghost sm" href={wa} target="_blank" rel="noreferrer noopener">
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              )}
              <a className="btn btn-ghost sm" href={mapsLink()} target="_blank" rel="noreferrer noopener">
                <Icon name="pin" size={18} /> Directions
              </a>
              {SITE.instagram && (
                <a className="btn btn-ghost sm" href={SITE.instagram} target="_blank" rel="noreferrer noopener">
                  <Icon name="instagram" size={18} /> Instagram
                </a>
              )}
            </div>
          </Reveal>
          <Reveal from="right" className="map">
            <iframe title="Shear Bliss Luxury Unisex Salon on Google Maps" src={mapsEmbed()} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <div>
          <Logo />
          <p>Luxury unisex salon for ladies and gents.</p>
          <p>{SITE.address}</p>
          <p>
            <a href={tel(SITE.phone)}>{SITE.phone}</a>
          </p>
        </div>
        <nav aria-label="Footer">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <small>
          © {new Date().getFullYear()} {SITE.name}
        </small>
      </div>
    </footer>
  )
}

// Mobile-only bar: the two things visitors want most.
export function StickyBar() {
  return (
    <div className="stickybar">
      <a href={tel(SITE.phone)} className="btn btn-ghost">
        <Icon name="phone" size={18} /> Call
      </a>
      <a href="#book" className="btn btn-gold">
        Book now
      </a>
    </div>
  )
}
