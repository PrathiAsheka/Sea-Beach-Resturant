# Soul Beach Colombo: React concept site

A cinematic concept website for Soul Beach Colombo (44 Campbell Place, Dehiwala-Mount Lavinia), built as a pitch.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve the build locally
```

The site is a single-page app, so the host needs to send every unknown path to `index.html`. Netlify, Vercel and Cloudflare Pages all have an SPA setting for this.

## Stack

| Piece | Used for |
|---|---|
| React 19 + Vite | The app and the build |
| react-router-dom | The 8 pages: `/`, `/about`, `/menu`, `/experiences`, `/events`, `/gallery`, `/reservations`, `/contact` |
| GSAP + ScrollTrigger + `@gsap/react` | Scrubbed scenes, pinning, reveals, parallax, magnetic buttons, cursor |
| Lenis | Smooth scrolling, driven by the GSAP ticker so it stays in step with ScrollTrigger |
| React Bits (fetched live into `src/components/reactbits`) | SplitText, ScrollVelocity, CountUp, SpotlightCard, ShinyText, CircularGallery, Noise |

## Where things live

```
src/
  data/site.js            brand details, nav, icon set (edit once, used everywhere)
  lib/motion.js           GSAP + Lenis setup, reduced-motion flag, helpers
  components/
    Layout.jsx            header/footer shell, page curtain, shared scroll motion
    DayNightHero.jsx      the day-to-night film hero
    PageHero.jsx          inner-page hero (letterbox + SplitText title)
    Pano.jsx              360° tour (Pannellum from a CDN)
    ValidatedForm.jsx     front-end-only form with error summary
    Cursor.jsx, Dialog.jsx, Header.jsx, Footer.jsx, Decor.jsx, Icon.jsx
    reactbits/            React Bits components, as fetched
  pages/                  one file per page
  styles/
    style.css, cinema.css styles carried over from the static site
    react.css             additions and overrides for the React build
public/assets/360/        panoramas for the 360° tour
```

## The motion, page by page

- **Home hero:** laid out after the client's sample (eyebrow, serif headline with a gold script word, "Scroll Down" cue, navy wave with three features). Behind it, one film of a Sri Lankan beach at sunset (the west-coast view Soul Beach faces). As you scroll, a scrubbed ScrollTrigger (`scrub: 1.1`) grades it from day through golden hour to night. The headline turns over in three stages (…Right on the *Beach* → …for the *Sunset* → …Close to the *Waves*). The opening (gold line, shutter, film zoom) plays on first load.
- **Ribbon:** React Bits ScrollVelocity. It speeds up and leans in the direction you scroll.
- **Statement:** the words light up as you read down the page. The numbers below it count up (CountUp).
- **Signature plates:** on desktop the section pins and the cards slide sideways while you scroll. Each photo drifts inside its frame. Phones get a native swipe row instead.
- **Every page:**
  - Blocks rise in, and photos unmask from the bottom.
  - Image bands and palms move at their own parallax speed.
  - Inner-page heroes open with a letterbox, and their titles rise letter by letter (SplitText).
  - Buttons pull towards the pointer.
  - A gold cursor ring swells over links.
  - Links fade through a navy curtain.
  - Film grain (Noise) sits over everything.
- **Gallery:** a WebGL curved reel (CircularGallery) that you can drag or move with the arrow keys, plus the filterable masonry grid with a lightbox.
- **Testimonials and event cards:** SpotlightCard, which follows the pointer with a gold light.

**Reduced motion:** if the visitor's system asks for reduced motion, smooth scrolling, scrubbing, pinning, the cursor and the grain all switch off, and the content simply appears.

## Swapping content

- **Brand name, address, phone, hours and social links:** `src/data/site.js`
- **Hero film:** the `FILM` constant in `src/components/DayNightHero.jsx` (currently Pexels 29061136, "Tranquil beach sunset in Sri Lanka", free to use; ideally replace it with Soul Beach's own footage).
- **Hero headlines:** the `STAGES` array in the same file.
- **Dishes and prices:** the `PLATES` array in `pages/Home.jsx` and the `MENU` array in `pages/Menu.jsx`.
- **360° photos:** replace the files in `public/assets/360/` and keep their names.

## Adding another React Bits component

Take the current source from [reactbits.dev](https://reactbits.dev) (JS + CSS variant) and put it in `src/components/reactbits`. The registry also serves each component as JSON:

```bash
curl -s https://reactbits.dev/r/<Name>-JS-CSS.json
```

This is a concept site. The name, address, phone, map and social links are the restaurant's real public details. The menu, prices, reviews, story and opening hours are sample content to replace with the restaurant's own.
