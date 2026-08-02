# Rishabh Patel — B.Tech CSE Portfolio (Futuristic Cyberpunk Edition)

Router-based desktop-shell portfolio (top navbar + left sidebar + routed
pages) with a persistent, continuously-animating 3D background that changes
scene per page, plus a premium futuristic CS/AI/dev-themed hero.

## What's new in this revision

1. **Home page content** — Rishabh Patel · B.Tech Computer Science
   Engineering · 2nd Year Student, with animated gradient glow typography.
2. **Profile photo** — your photo now appears in the Home hero and About
   page inside a `GlowPhoto` component: circular glass border, blue glow,
   floating animation, mouse-tilt (3D parallax), and hover zoom.
3. **Resume** — no longer auto-renders. Shows a Resume Card (icon +
   Download / View Resume / open in new tab). PDF only opens in a fullscreen
   modal when you click **View Resume**.
4. **Certificates** — clicking a certificate opens a premium fullscreen
   `Lightbox`: black translucent backdrop blur, zoom-in entrance animation,
   centered image, close button, prev/next, keyboard navigation (Arrow keys, Esc),
   mouse-wheel zoom, and double-click zoom.
5. **Gallery** — same `Lightbox`, plus drag-to-pan once zoomed in.
6. **Home hero 3D background** — new "Tech Universe" scene
   (`src/components/background/SceneBackground.jsx`, `TechverseScene`):
   a rotating holographic laptop with glowing "code lines", a neural-network
   node cluster, 12 orbiting tech badges (React / JS / Python / C++ / Java /
   Linux / GitHub / Docker / SQL / Cloud / Shield / Git), rotating
   blockchain cubes, falling binary streams, a glowing digital grid floor,
   and dense particles — all under real bloom post-processing
   (`@react-three/postprocessing`) for the neon blue/purple/cyan glow. The
   camera drifts slowly and every element animates continuously.
7. **Text animation** — the name uses a GSAP letter-by-letter reveal
   (`gsap`) plus an animated CSS gradient + glow; the subtitle rotates
   through "Future Software Engineer / Full Stack Developer / AI Enthusiast
   / Cyber Security Learner / Open Source Contributor" via a typewriter
   effect.
8. **Buttons** — new `MagneticButton` component: glassmorphism, glow,
   hover-lift, click ripple, and cursor-following magnetic pull. Used for
   View Resume, Projects, Contact, GitHub, and LinkedIn on the home hero.
9. **Page transitions** — every route change fades + scales + blurs via
   `framer-motion`'s `AnimatePresence` in `App.jsx`.
10. **Nothing removed** — all previous sections/routes/data/responsiveness
    are intact; only the UI/functionality listed above changed.

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Customizing content

Edit `src/data/defaultData.js` for your own details (name/branch/year are
already set to Rishabh Patel / CSE / 2nd Year). Your uploaded photo lives at
`public/images/profile.jpg` — replace that file to change it, or upload a
new one from the About page editor (stored in the browser via
`localStorage`, takes priority once you save an edit there).

## Tech stack

- React 19 + Vite + `react-router-dom`
- `three`, `@react-three/fiber`, `@react-three/drei`,
  `@react-three/postprocessing` — persistent bloom-lit 3D background
- `framer-motion` — panel, hero, and page-transition animation
- `gsap` — letter-by-letter name reveal
- `recharts` — academic performance charts
- `lucide-react` + `react-icons` — icon sets
