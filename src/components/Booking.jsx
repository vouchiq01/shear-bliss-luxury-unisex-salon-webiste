import { useEffect, useState } from 'react'
import Icon from './Icons.jsx'
import { Reveal } from './Sections.jsx'
import { MENU, WHO_LABEL, serviceLabel } from '../data/menu.js'
import { SITE, tel } from '../data/site.js'

const TIMES = [
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM',
]

const todayStr = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const prettyDate = (s) =>
  new Date(`${s}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

const empty = { name: '', phone: '', for_whom: 'ladies', service: '', date: '', time: '', notes: '' }

// The request is sent to the salon as a WhatsApp message, so no server is needed.
function waLink(f) {
  const lines = [
    `Hi ${SITE.name}, I'd like to book an appointment.`,
    '',
    `Name: ${f.name}`,
    `Phone: ${f.phone}`,
    `For: ${WHO_LABEL[f.for_whom]}`,
    `Service: ${f.service}`,
    `Date: ${prettyDate(f.date)}`,
    `Time: ${f.time}`,
  ]
  if (f.notes.trim()) lines.push(`Notes: ${f.notes.trim()}`)
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}

export default function Booking() {
  const [f, setF] = useState(empty)
  const [sent, setSent] = useState(null) // the WhatsApp link once a request is prepared

  // Tapping a row in the rate card pre-selects that audience and service.
  useEffect(() => {
    const on = (e) => {
      setSent(null)
      setF((p) => ({ ...p, for_whom: e.detail.who || p.for_whom, service: e.detail.service }))
    }
    window.addEventListener('pick-service', on)
    return () => window.removeEventListener('pick-service', on)
  }, [])

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value, ...(k === 'for_whom' ? { service: '' } : {}) }))

  function submit(e) {
    e.preventDefault()
    const url = waLink(f)
    window.open(url, '_blank', 'noopener')
    setSent(url)
    setF(empty)
  }

  const sections = MENU[f.for_whom].flatMap((c) => c.sections)

  return (
    <section className="section book" id="book">
      <div className="wrap book-in">
        <Reveal className="book-copy">
          <h2>Book an appointment</h2>
          <p>Choose your service, date and time. Your request opens in WhatsApp, and we will reply to confirm your slot.</p>
          <ul className="ticks">
            <li><Icon name="shield" size={18} /> No payment needed to book</li>
            <li><Icon name="whatsapp" size={18} /> Sent straight to the salon on WhatsApp</li>
            <li><Icon name="users" size={18} /> Booking for the family? Mention it in the notes</li>
          </ul>
          <a href={tel(SITE.phone)} className="btn btn-light sm">
            <Icon name="phone" size={18} /> Prefer to call? {SITE.phone}
          </a>
        </Reveal>

        <Reveal delay={100} as="form" className="form" onSubmit={submit}>
          {sent ? (
            <div className="success" role="status">
              <span className="ico"><Icon name="sparkle" size={28} /></span>
              <h3>Almost done!</h3>
              <p>WhatsApp should have opened with your request ready to send. Press send there and we will confirm your appointment.</p>
              <a className="btn btn-gold sm" href={sent} target="_blank" rel="noreferrer noopener">
                <Icon name="whatsapp" size={18} /> Open WhatsApp again
              </a>
              <button type="button" className="btn btn-ghost sm" onClick={() => setSent(null)}>
                Book another
              </button>
            </div>
          ) : (
            <>
              <div className="seg full" role="radiogroup" aria-label="Booking for">
                {Object.keys(MENU).map((k) => (
                  <button type="button" key={k} role="radio" aria-checked={f.for_whom === k} className={f.for_whom === k ? 'on' : ''} onClick={() => set('for_whom')({ target: { value: k } })}>
                    {WHO_LABEL[k]}
                  </button>
                ))}
              </div>

              <div className="two">
                <label>
                  Full name
                  <input required minLength={2} maxLength={80} value={f.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
                </label>
                <label>
                  Phone
                  <input required type="tel" inputMode="tel" pattern="[0-9+\-\s]{8,16}" title="Enter a valid phone number" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="98765 43210" />
                </label>
              </div>

              <label>
                Service
                <select required value={f.service} onChange={set('service')}>
                  <option value="" disabled>Choose a service…</option>
                  {sections.map((s) => (
                    <optgroup key={s.id} label={s.title}>
                      {s.items.map((i) => (
                        <option key={serviceLabel(s, i)} value={serviceLabel(s, i)}>
                          {i.name}{i.note ? ` (${i.note})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <div className="two">
                <label>
                  Date
                  <input required type="date" min={todayStr()} value={f.date} onChange={set('date')} />
                </label>
                <label>
                  Time
                  <select required value={f.time} onChange={set('time')}>
                    <option value="" disabled>Select time…</option>
                    {TIMES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
              </div>

              <label>
                Notes <small>(optional)</small>
                <textarea rows={3} maxLength={500} value={f.notes} onChange={set('notes')} placeholder="Hair length, preferences, extra guests…" />
              </label>

              <button className="btn btn-gold block">
                <Icon name="whatsapp" size={18} /> Send request on WhatsApp
              </button>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}
