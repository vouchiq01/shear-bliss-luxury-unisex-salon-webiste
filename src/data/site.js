// Salon details, in one place. Anything left empty ('' or []) is hidden from the page.
// Sources: the salon's Google Business listing and its Justdial listing.
export const SITE = {
  name: 'Shear Bliss Luxury Unisex Salon',
  phone: '095409 76380', // shown as written; tap-to-call dials it as +91 95409 76380
  phone2: '74830 86818', // second number, shown in Contact and the footer
  whatsapp: '919540976380', // digits only with country code; booking requests are sent here
  email: '',
  // As printed on the salon's own rate cards.
  address: 'Building No. 5, Belathur Colony, Junior Govt. College Road, Kadugodi Post, Bengaluru, Karnataka 560067',
  addressShort: 'Belathur Colony, Kadugodi, Bengaluru',
  hoursSummary: 'Open 8 AM – 9 PM',
  hours: [['Timings', '8:00 AM – 9:00 PM']],
  instagram: '', // full URL
  // Google rating shown on the page (from the Google Business listing).
  rating: 4.7,
  ratingCount: 178,
  mapsQuery: 'Shear Bliss Luxury Unisex Salon Belatur Colony Kadugodi Bengaluru 560067',
  reviewsUrl: 'https://www.google.com/search?kgmid=/g/11vywvz5sk&q=Shear+Bliss+Luxury+Unisex+Salon',
}

export const mapsEmbed = () => `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapsQuery)}&z=16&output=embed`
export const mapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapsQuery)}`

// Indian numbers written with the 0 trunk prefix (095409 76380) are dialled as +91 so they work from anywhere.
export const tel = (p) => {
  const d = p.replace(/[^\d+]/g, '')
  if (/^[6-9]\d{9}$/.test(d)) return `tel:+91${d}`
  return `tel:${/^0\d{10}$/.test(d) ? `+91${d.slice(1)}` : d}`
}
