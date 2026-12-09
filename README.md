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
| Services and descriptions (add `price: 'From ₹500'` to show a price) | `src/data/services.js` |
| Colours | CSS variables at the top of `src/styles.css` |
| Photos | `public/img/` (replace files, keep the same names) |
| Logo | `src/components/Logo.jsx` and `public/logo.svg` |

## Things to confirm with the salon

- **Prices.** The salon's Justdial listing shows "Ask for price" for every service, so no rates are published. Add them in `services.js` when available.
- **WhatsApp number.** Booking requests open WhatsApp to `919540976380` (the salon's listed phone). Change `whatsapp` in `site.js` if bookings should go to a different number.
- **Opening hours.** Google and Justdial show different timings; the page says 9 AM – 9 PM and asks visitors to call to confirm.
- **Photos.** The photos in `public/img/` are free-licence Unsplash stock images used as placeholders. Replace them with real photos of the salon.
- **Instagram / email.** Left empty and hidden. Fill them in `site.js` to show them.

## Booking

The booking form builds a pre-filled WhatsApp message to the salon, so it works with no server or database.
