import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { Reveal } from './Sections.jsx'
import { GROUPS } from '../data/services.js'
import { SITE, tel } from '../data/site.js'

// Service list by category. No prices are published yet: each card says "Ask for price".
// A service with a `price` field in data/services.js shows it instead.
export default function Menu() {
  const [tab, setTab] = useState(GROUPS[0].id)
  const group = GROUPS.find((g) => g.id === tab) || GROUPS[0]

  // Other sections can jump straight to a category.
  useEffect(() => {
    const on = (e) => GROUPS.some((g) => g.id === e.detail) && setTab(e.detail)
    window.addEventListener('pick-group', on)
    return () => window.removeEventListener('pick-group', on)
  }, [])

  const book = (service) => window.dispatchEvent(new CustomEvent('pick-service', { detail: { service } }))

  return (
    <section className="section menu" id="menu">
      <div className="wrap">
        <Reveal className="head">
          <h2>Services &amp; rates</h2>
          <p>Prices depend on the service, hair length and products. Call or WhatsApp us for a quote before you visit.</p>
        </Reveal>

        <div className="toolbar">
          <div className="seg" role="tablist" aria-label="Service category">
            {GROUPS.map((g) => (
              <button key={g.id} role="tab" aria-selected={tab === g.id} className={tab === g.id ? 'on' : ''} onClick={() => setTab(g.id)}>
                {g.title}
              </button>
            ))}
          </div>
          <p className="blurb">{group.blurb}</p>
        </div>

        <div className="items" key={group.id}>
          {group.services.map((s) => (
            <article key={s.name} className="item">
              <div className="item-top">
                <div>
                  <h4>{s.name}</h4>
                  <em>{s.text}</em>
                </div>
                <a href="#book" className="bk" onClick={() => book(`${group.title} — ${s.name}`)}>
                  Book <Icon name="arrow" size={14} />
                </a>
              </div>
              <div className="price">
                {s.price ? <b>{s.price}</b> : <b className="ask">Ask for price</b>}
              </div>
            </article>
          ))}
        </div>

        <p className="fine">
          For a quote, call <a href={tel(SITE.phone)}>{SITE.phone}</a>
          {SITE.whatsapp && (
            <>
              {' '}
              or <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer noopener">message us on WhatsApp</a>
            </>
          )}
          .
        </p>
      </div>
    </section>
  )
}
