import { useEffect, useMemo, useState } from 'react'
import Icon from './Icons.jsx'
import { Reveal } from './Sections.jsx'
import { MENU, WHO_LABEL, rupees, serviceLabel } from '../data/menu.js'
import { SITE, tel } from '../data/site.js'

function Price({ v }) {
  return v == null ? <span className="rp ask">Ask</span> : <span className="rp">{rupees(v)}</span>
}

// Rate card: Ladies / Gents, by category, with search. Every row books that service.
export default function Menu() {
  const [who, setWho] = useState('ladies')
  const [cat, setCat] = useState('hair')
  const [q, setQ] = useState('')
  // On phones each rate group is collapsible (CSS only hides rows below 620px). `null` = first group open.
  const [openId, setOpenId] = useState(null)

  const cats = MENU[who]
  const active = cats.find((c) => c.id === cat) || cats[0]
  const term = q.trim().toLowerCase()

  // Other sections can switch the menu or jump to a category.
  useEffect(() => {
    const onWho = (e) => MENU[e.detail] && (setWho(e.detail), setQ(''))
    const onCat = (e) => setCat(e.detail)
    window.addEventListener('pick-menu', onWho)
    window.addEventListener('pick-cat', onCat)
    return () => {
      window.removeEventListener('pick-menu', onWho)
      window.removeEventListener('pick-cat', onCat)
    }
  }, [])

  const sections = useMemo(() => {
    if (!term) return active.sections
    // Searching looks across every category of the chosen menu.
    return cats
      .flatMap((c) => c.sections)
      .map((s) => {
        const titleHit = s.title.toLowerCase().includes(term)
        const items = titleHit ? s.items : s.items.filter((i) => `${i.name} ${i.note || ''}`.toLowerCase().includes(term))
        return { ...s, items }
      })
      .filter((s) => s.items.length)
  }, [term, active, cats])

  const isOpen = (s, n) => {
    if (term || openId === s.id) return true
    if (openId === '') return false
    return n === 0 && !sections.some((x) => x.id === openId)
  }

  const book = (s, i) => () => window.dispatchEvent(new CustomEvent('pick-service', { detail: { who, service: serviceLabel(s, i) } }))

  return (
    <section className="section menu" id="menu">
      <div className="wrap">
        <Reveal className="head">
          <h2>Services &amp; rates</h2>
          <p>Every price listed, for ladies and gents. Prices are in ₹ and exclude GST and other taxes.</p>
        </Reveal>

        <div className="toolbar">
          <div className="seg" role="tablist" aria-label="Menu for">
            {Object.keys(MENU).map((k) => (
              <button key={k} role="tab" aria-selected={who === k} className={who === k ? 'on' : ''} onClick={() => (setWho(k), setQ(''))}>
                {WHO_LABEL[k]}
              </button>
            ))}
          </div>
          <label className="search">
            <Icon name="search" size={18} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${WHO_LABEL[who].toLowerCase()} services…`} aria-label="Search services" />
          </label>
        </div>

        {!term && (
          <div className="cats" role="tablist" aria-label="Category">
            {cats.map((c) => (
              <button key={c.id} role="tab" aria-selected={active.id === c.id} className={active.id === c.id ? 'on' : ''} onClick={() => (setCat(c.id), setOpenId(null))}>
                {c.title}
              </button>
            ))}
          </div>
        )}

        {sections.length === 0 ? (
          <p className="empty">
            Nothing matches “{q}”. Try another word, or call <a href={tel(SITE.phone)}>{SITE.phone}</a>.
          </p>
        ) : (
          <div className="rgrid" key={`${who}-${term ? 'q' : active.id}`}>
            {sections.map((s, idx0) => (
              <article key={s.id} className={`rsec ${isOpen(s, idx0) ? 'open' : ''}`} style={{ '--n': s.cols ? s.cols.length : 1 }}>
                <h3>
                  <button type="button" aria-expanded={isOpen(s, idx0)} onClick={() => setOpenId(isOpen(s, idx0) ? '' : s.id)}>
                    {s.title}
                  </button>
                </h3>
                {s.note && <p className="rnote">{s.note}</p>}
                <ul className="rlist">
                  {s.cols && (
                    <li className="rhead" aria-hidden="true">
                      <span />
                      {s.cols.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </li>
                  )}
                  {s.items.map((i, idx) => (
                    <li key={`${i.name}-${i.note || ''}-${idx}`}>
                      <a href="#book" className={`ri ${s.cols ? 'cols' : ''}`} onClick={book(s, i)} title="Book this service">
                        <span className="rn">
                          {i.name}
                          {i.note && <small>{i.note}</small>}
                        </span>
                        {i.prices.map((p, k) => (
                          <Price key={k} v={p} />
                        ))}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        <p className="fine">
          Tap any row to book it. Prices exclude GST and other taxes. For a quote, call <a href={tel(SITE.phone)}>{SITE.phone}</a>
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
