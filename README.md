# WashPilot — marketing website

Next.js 14 (App Router) + Tailwind CSS. All components are `.jsx`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

## Structure

```
app/
  layout.jsx          fonts, metadata
  page.jsx            composes every section in order
  globals.css         Tailwind + shared component classes (.shell, .btn-primary, …)
  api/demo/route.js   receives the demo form POST — wire this to your backend
components/
  Navbar.jsx          sticky header, transparent over the hero, white after scroll
  Logo.jsx            text logo (swap the SVG for your mark later)
  Hero.jsx            navy hero + proof stats
  PhoneMock.jsx       app screenshot mockup built in JSX (no image needed)
  Strengths.jsx       section heading above the spotlights
  MockPanel.jsx       the four UI mockups used by the spotlights
  FeatureSpotlights.jsx  alternating text / mockup blocks
  Industries.jsx      navy band with the tilted scrolling card columns
  FeaturesGrid.jsx    2×2 feature cards
  WhyChooseUs.jsx     navy band, four circular icons
  Pricing.jsx         Basic vs Advanced comparison table + show-all toggle
  Faq.jsx             accordion
  ContactForm.jsx     demo request form with validation + success state
  Footer.jsx          contact, socials, legal links
```

## Brand tokens

Set in `tailwind.config.js`:

| Token | Hex | Use |
| --- | --- | --- |
| `brand` | `#2C4A8A` | primary — buttons, hero, icons |
| `brand-deep` | `#1E3566` | darker navy bands, footer |
| `brand-mid` | `#4266AD` | hero glow |
| `brand-soft` | `#8FA6D4` | bullets, muted marks on navy |
| `brand-tint` | `#EEF2FB` | card and section backgrounds |
| `brand-wash` | `#DDE5F7` | borders, dividers |
| `ink` | `#0F1B33` | headings |

Fonts: Plus Jakarta Sans (display) + Inter (body), loaded via `next/font/google`.

## Wiring the form

`components/ContactForm.jsx` POSTs to `/api/demo`. In `app/api/demo/route.js`,
uncomment the forward block and set `API_BASE_URL` in `.env.local` to point at
your Express backend (`demoRequest.controller.js`).

## Notes

- No image assets are required — every mockup is built with JSX and CSS.
- Motion respects `prefers-reduced-motion` (see the bottom of `globals.css`).
- Replace the placeholder phone, email and address in `Footer.jsx`.
