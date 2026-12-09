import Icon from './Icons.jsx'
import { Reveal } from './Sections.jsx'
import { SITE } from '../data/site.js'

// The Google rating is set in data/site.js. Guests read and leave reviews on Google itself.
export default function Reviews() {
  const full = Math.round(SITE.rating)
  return (
    <section className="section reviews ask" id="reviews">
      <div className="wrap">
        <Reveal className="head">
          <h2>
            Loved by our <span className="grad">guests</span>
          </h2>
          <span className="rate">
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={20} className={i < full ? 'on' : ''} />
              ))}
            </span>
            <b>{SITE.rating.toFixed(1)}</b>
            <span>{SITE.ratingCount} Google reviews</span>
          </span>
          <p>See what guests say about their visit, or share your own experience.</p>
          <div className="rv-cta">
            <a href={SITE.reviewsUrl} target="_blank" rel="noreferrer noopener" className="btn btn-gold">
              <Icon name="star" size={18} /> Read &amp; write reviews on Google
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
