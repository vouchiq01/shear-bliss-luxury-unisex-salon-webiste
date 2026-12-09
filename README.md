# Shear Bliss Luxury Unisex Salon

Website for **Shear Bliss Luxury Unisex Salon**, Belatur Colony, Kadugodi, Bengaluru.
Vite + React, fully static (no backend needed). Styled after the Stylish Family Salon site.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy (Vercel)

1. Vercel > Add New > Project > import this repo.
2. Framework is auto-detected as Vite. No environment variables are needed.

It also deploys as-is to Netlify, Cloudflare Pages or GitHub Pages (any static host serving `dist/`).

## What to edit

| What | Where |
| --- | --- |
| Phone, WhatsApp, address, hours, Google rating, review link | `src/data/site.js` |
| Rate cards: services and prices for ladies and gents | `src/data/menu.js` |
| Colours | CSS variables at the top of `src/styles.css` |
| Photos | `public/img/` (replace files, keep the same names) |
| Logo | `public/logo.webp` (also `favicon.png`, `apple-touch-icon.png`); it is cut out of a photo of the salon's sign, so swap in the original artwork if the salon has it |

## Things to confirm with the salon

- **Prices.** Taken from the salon's Women's and Men's rate cards (all prices exclude GST and other taxes). Edit `src/data/menu.js` when rates change. The ladies' normal-wax *Bikini* price is printed as "₹000" on the card, so it shows as "Ask".
- **Address.** The site uses the address printed on the rate cards (Building No. 5, Belathur Colony, Junior Govt. College Road). Google and Justdial show a slightly different wording (Shop No. 5, 1st Floor, 53, Chikkathayamma Post, near SMD Altezz); the map pin follows Google.
- **WhatsApp number.** Booking requests open WhatsApp to `919540976380` (the salon's listed phone). Change `whatsapp` in `site.js` if bookings should go to a different number.
- **Opening hours.** Google and Justdial show different timings; the page says 9 AM – 9 PM and asks visitors to call to confirm.
- **Photos.** The photos in `public/img/` are free-licence Unsplash stock images used as placeholders. Replace them with real photos of the salon.
- **Instagram / email.** Left empty and hidden. Fill them in `site.js` to show them.

## Booking

The booking form builds a pre-filled WhatsApp message to the salon, so it works with no server or database.
