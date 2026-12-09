// Services offered, taken from the salon's Justdial listing (catalogue, highlights and categories).
// The listing shows "Ask for price" for every service, so no rates are published here.
// To show a price, add `price: 'From ₹500'` to a service and it appears on the card.
//
// Group: { id, title, blurb, services: [{ name, text, price? }] }

export const GROUPS = [
  {
    id: 'hair',
    title: 'Hair',
    blurb: 'Cuts, colour and care, tailored to your hair and your face shape.',
    services: [
      { name: 'Hair Cut', text: 'A cut chosen to suit your face shape and the way you style your hair.' },
      { name: 'Hair Styling', text: 'From a chic everyday finish to an elegant updo for a wedding or occasion.' },
      { name: 'Hair Colour', text: 'Bold new shades, highlights or a subtle change, with a consultation first.' },
      { name: 'Hair Spa', text: 'A relaxing spa treatment that nourishes and revives tired hair.' },
      { name: 'Hair Care Treatments', text: 'Treatments that restore strength, shine and scalp health.' },
      { name: 'Hair Extensions', text: 'Added length and volume, blended to look natural.' },
    ],
  },
  {
    id: 'skin',
    title: 'Skin',
    blurb: 'Facials and skin treatments for a fresh, healthy glow.',
    services: [
      { name: 'Spa Facial', text: 'A relaxing facial that cleanses, hydrates and brightens.' },
      { name: 'Anti-Acne Facial', text: 'A targeted facial for acne-prone and congested skin.' },
      { name: 'Skin Treatment', text: 'Care for specific skin concerns, chosen after a quick consultation.' },
    ],
  },
  {
    id: 'nails',
    title: 'Nails & Grooming',
    blurb: 'Hands, feet, brows and a clean finish.',
    services: [
      { name: 'Pedicure', text: 'Soothing foot care with a neat, polished finish.' },
      { name: 'Acrylic Nail Extension', text: 'Length and shape you choose, in acrylic.' },
      { name: 'Permanent Nail Extension', text: 'Long-lasting extensions for a finished, durable look.' },
      { name: 'Eyebrow Threading', text: 'Clean, precise brow shaping.' },
      { name: 'Hair Removal', text: 'Threading and other hair-removal services.' },
      { name: 'Shaving', text: 'A clean shave for gents.' },
    ],
  },
]

// Services grouped for the booking form.
export const ALL_SERVICES = GROUPS.flatMap((g) => g.services.map((s) => ({ group: g.title, name: s.name })))
