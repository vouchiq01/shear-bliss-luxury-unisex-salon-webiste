// Rate cards for Shear Bliss Luxury Unisex Salon (Women's and Men's rate cards).
// Prices are in rupees and EXCLUDE GST and other taxes (as stated on the cards).
//
// Category: { id, title, sections: [Section] }
// Section:  { id, title, note?, cols: string[] | null, items: [{ name, note?, prices: [number | null, ...] }] }
// A `null` price means "ask at the salon" (shown as "Ask").

const list = (id, title, rows, note) => ({
  id,
  title,
  note,
  cols: null,
  items: rows.map(([name, price, note]) => ({ name, note, prices: [price] })),
})

const table = (id, title, cols, rows) => ({
  id,
  title,
  cols,
  items: rows.map(([name, ...prices]) => ({ name, prices })),
})

export const LADIES = [
  {
    id: 'hair',
    title: 'Hair',
    sections: [
      list('l-cut', 'Hair Cut', [
        ['Hair wash', 300],
        ['Kids haircut', 350],
        ['Straight cut', 400],
        ['U-cut / V-cut', 400],
        ['Advance haircut', 800],
        ['Hair wash & blow dry', 500],
      ]),
      list('l-style', 'Hair Style', [
        ['Straight', 700, 'temporary'],
        ['Maggie curl', 600, 'temporary'],
        ['Blow dry curl', 500],
        ['Crimping', 500],
      ]),
      list('l-colour-loreal', "Hair Colour · L'Oréal (ammonia free)", [
        ['Global colour', 3500, 'up to shoulder'],
        ['Root touch-up', 1200],
      ]),
      list('l-colour-majirel', 'Hair Colour · Majirel', [
        ['Global highlights', 6000, 'up to shoulder'],
        ['Global streaks', 6000],
        ['Global colour', 3000, 'up to shoulder'],
        ['Root touch-up', 1100],
        ['Per streak', 250],
      ]),
      list('l-straight', 'Straightening & Treatments', [
        ['Nanoplastia', 8000, 'up to shoulder'],
        ['Botox treatment', 6500, 'up to shoulder'],
        ['Smoothening', 5000, 'up to shoulder'],
        ['Rebounding', 5000, 'up to shoulder'],
        ['Keratin K9', 4000, 'up to shoulder'],
        ['Hair fall treatment', 2000, 'up to shoulder'],
        ['Dandruff treatment', 2000, 'up to shoulder'],
        ['Hair spa', 1800, 'up to shoulder'],
      ]),
      list('l-oil', 'Oil Massage', [
        ['Argan oil', 1600],
        ['Castor oil', 900],
        ['Olive oil', 900],
        ['Almond oil', 900],
        ['Coconut oil', 700],
        ['Navratan oil', 700],
      ]),
    ],
  },
  {
    id: 'skin',
    title: 'Skin',
    sections: [
      list('l-cleanup', 'Clean Up', [
        ['O3+', 1400],
        ['Skin lightening', 1200],
        ['Diamond', 1000],
        ['Gold', 900],
      ]),
      list('l-facial', 'Facial', [
        ['Hydra facial', 7000],
        ['Korean glass facial', 5000, '10 steps'],
        ['Korean glass facial', 4500, '9 steps'],
        ['O3+ nine step', 4000],
        ['O3+ five steps', 3000],
        ['Bridal glow', 2400],
        ['Naturals', 2000],
        ['Lotus (whitening)', 2000],
        ['Gold (Lotus)', 1800],
        ['Red wine', 1700],
        ['Wine strawberry', 1600],
        ['Diamond', 1500],
      ]),
      list('l-detan', 'De-Tan', [
        ['O3+ (face)', 800],
        ['Raga (face)', 600],
        ['Full body de-tan', 4000],
        ['Back', 1000, 'Naturals'],
        ['Midriff', 1000, 'Naturals'],
        ['Full hand', 800, 'Naturals'],
        ['Half leg', 800, 'Naturals'],
        ['Underarms', 500, 'Naturals'],
        ['Half hand', 500, 'Naturals'],
      ]),
      list('l-bleach', 'Bleach', [
        ['Oxylife', 800],
        ['Raga', 600],
        ['Natural', 600],
      ]),
      list('l-polish', 'Body Polishing', [
        ['Full body', 5000],
        ['Full leg', 1200],
        ['Back', 1200],
        ['Full hand', 800],
        ['Belly polishing', 800],
        ['Underarms', 500],
      ]),
    ],
  },
  {
    id: 'wax',
    title: 'Waxing & Threading',
    sections: [
      list('l-thread', 'Threading', [
        ['Full face', 250],
        ['Side lock', 100],
        ['Eyebrows', 50],
        ['Chin', 50],
        ['Forehead', 40],
        ['Upper lip', 40],
        ['Lower lip', 40],
      ]),
      table('l-wax', 'Waxing (body)', ['Normal', 'Rica', 'Brazilian'], [
        ['Underarms', 150, 300, 500],
        ['Half leg', 300, 500, 1000],
        ['Full leg', 500, 800, 1500],
        ['Full hand', 400, 600, 1000],
        ['Bikini', null, 2000, 3000],
        ['Back', 500, 700, 1500],
        ['Stomach', 500, 700, 1500],
        ['Full body', 2000, 3000, 6000],
      ]),
      list('l-brazil', 'Brazilian Wax (face)', [
        ['Full face', 500],
        ['Ear', 200],
        ['Side lock', 150],
        ['Neck', 100],
        ['Chin', 70],
        ['Forehead', 70],
        ['Nose', 70],
        ['Upper lip', 70],
        ['Lower lip', 70],
      ]),
      list('l-rica', 'Rica Wax (face)', [
        ['Full face', 300],
        ['Side lock', 100],
        ['Neck', 90],
        ['Chin', 60],
        ['Nose', 50],
        ['Upper lip', 50],
        ['Forehead', 40],
      ]),
    ],
  },
  {
    id: 'massage',
    title: 'Massage',
    sections: [
      list('l-massage', 'Massage', [
        ['Hand massage', 500],
        ['Foot massage', 600],
        ['Leg massage', 800, 'full'],
        ['Back massage', 1000],
        ['Full body massage', 3500, '30 mins'],
      ]),
    ],
  },
  {
    id: 'nails',
    title: 'Nails',
    sections: [
      list('l-pedi', 'Pedicure', [
        ['O3+', 1800],
        ['Lotus', 1500],
        ['Paraffin', 1500],
        ['Foot spa', 1500],
        ['Raga', 1200],
        ['Oxylife', 1200],
        ['Crystal', 1000],
        ['Anti tan', 900, 'no pack'],
        ['Herbal (Classic)', 750, 'no massage'],
        ['Cut & file', 100],
      ]),
      list('l-mani', 'Manicure', [
        ['O3+', 1000],
        ['Oxylife', 800],
        ['Paraffin', 800],
        ['Lotus', 700],
        ['Crystal', 700],
        ['Anti tan', 600, 'no pack'],
        ['Herbal (Classic)', 500, 'no massage'],
        ['Cut & file', 100],
      ]),
      list('l-nailart', 'Nail Art', [
        ['Nail extension art design', 500, 'each hand'],
        ['Normal gel polish', 500, 'each hand'],
        ['Fake nail tips (normal extension)', 600, 'each hand'],
        ['Soft gel tips nail extension', 1000, 'each hand'],
        ['Acrylic nail extension', 1000, 'each hand'],
        ['Gel polish remover', 100],
      ]),
    ],
  },
]

export const GENTS = [
  {
    id: 'hair',
    title: 'Hair',
    sections: [
      list('m-cut', 'Haircut', [
        ['Basic haircut', 250],
        ['Advance haircut + hair wash', 400],
        ['Beard trimming / shaving', 150],
        ['Full head shaving', 350],
      ]),
      list('m-spa', 'Hair Spa', [
        ['Schwarzkopf', 1200],
        ["L'Oréal", 1200],
        ["Anti-dandruff treatment", 1500, "L'Oréal"],
        ['Hair fall treatment', 1500, "L'Oréal"],
        ['Anti-dandruff treatment', 2000, 'Dorofey'],
        ['Hair fall treatment', 2000, 'Dorofey'],
      ]),
      list('m-smooth', 'Smoothening', [
        ['Short hair', 2000, "L'Oréal"],
        ['Long hair', 3500, "L'Oréal"],
      ]),
      list('m-colour', 'Hair Colour', [
        ['Schwarzkopf', 1200],
        ["INOA L'Oréal", 1000],
        ['Majirel', 900],
        ['Beard colour', 400],
        ['Highlight', 2000],
        ['Crazy colour', 2500],
      ]),
      list('m-oil', 'Oil Massage', [
        ['Argan oil', 1000],
        ['Castor oil', 500],
        ['Olive oil', 400],
        ['Coconut oil', 350],
        ['Almond oil', 400],
        ['Navratan oil', 350],
      ]),
    ],
  },
  {
    id: 'skin',
    title: 'Skin',
    sections: [
      list('m-cleanup', 'Clean Up', [
        ['O3+', 1400],
        ['Skin lightening', 1200],
        ['Diamond', 900],
        ['Gold', 800],
      ]),
      list('m-facial', 'Facial', [
        ['Hydra facial', 7000],
        ['O3+ nine step', 4000],
        ['O3+ five steps', 3000],
        ['Naturals', 2000],
        ['Lotus (whitening)', 2000],
        ['Gold (Lotus)', 1800],
        ['Red wine', 1700],
        ['Wine strawberry', 1600],
        ['Diamond', 1500],
      ]),
      list('m-detan', 'De-Tan', [
        ['O3+ (face)', 800],
        ['Naturals (face)', 600],
        ['Raga (face)', 600],
        ['Full hand', 1000, 'Raga'],
        ['Half leg', 700, 'Raga'],
        ['Neck', 400, 'Raga'],
        ['Back', 1000, 'Raga'],
        ['Full hand', 1200, 'O3+'],
        ['Half leg', 1000, 'O3+'],
        ['Neck', 600, 'O3+'],
        ['Back', 1500, 'O3+'],
      ]),
      list('m-bleach', 'Bleach', [
        ['Oxylife', 800],
        ['Gold', 600],
        ['Naturals', 600],
      ]),
    ],
  },
  {
    id: 'wax',
    title: 'Waxing',
    sections: [
      list('m-wax', 'Waxing (Rica)', [
        ['Back', 1000],
        ['Half leg', 800],
        ['Chest', 800],
        ['Full hand', 800],
        ['Half hand', 600],
        ['Stomach', 600],
        ['Underarms', 400],
      ]),
    ],
  },
  {
    id: 'nails',
    title: 'Nails',
    sections: [
      list('m-pedi', 'Pedicure', [
        ['O3+', 1800],
        ['Lotus', 1500],
        ['Paraffin', 1500],
        ['Foot spa', 1500],
        ['Raga', 1200],
        ['Oxylife', 1200],
        ['Crystal', 1000],
        ['Anti tan', 900, 'no pack'],
        ['Herbal (Classic)', 750, 'no massage'],
        ['Cut & file', 100],
      ]),
      list('m-mani', 'Manicure', [
        ['O3+', 1000],
        ['Oxylife', 800],
        ['Lotus', 700],
        ['Crystal', 700],
        ['Paraffin', 800],
        ['Anti tan', 600, 'no pack'],
        ['Herbal (Classic)', 500, 'no massage'],
        ['Cut & file', 100],
      ]),
    ],
  },
]

export const MENU = { ladies: LADIES, gents: GENTS }
export const WHO_LABEL = { ladies: 'Ladies', gents: 'Gents' }

const sectionsOf = (who) => MENU[who].flatMap((c) => c.sections)

// Total number of rates listed across both menus.
export const RATE_COUNT = ['ladies', 'gents'].reduce((n, w) => n + sectionsOf(w).reduce((m, s) => m + s.items.length, 0), 0)

// Lowest listed price in the given sections (by id), across both menus.
export function minPrice(ids) {
  const all = [...sectionsOf('ladies'), ...sectionsOf('gents')].filter((s) => ids.includes(s.id))
  const prices = all.flatMap((s) => s.items.flatMap((i) => i.prices)).filter((p) => typeof p === 'number')
  return Math.min(...prices)
}

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

// The text sent to the booking form / WhatsApp for a chosen row. Unique within a section.
export const serviceLabel = (section, item) => `${section.title} — ${item.name}${item.note ? ` (${item.note})` : ''}`
