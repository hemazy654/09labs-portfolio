# 09LABS — Cinematic 3D Studio Portfolio

The brand site for **09LABS**, the software & AI studio founded by **Obi Emmanuel**.
Dark-first command-deck aesthetic: living 3D AI core, ambient particle field, glassmorphism, HUD telemetry,
and an electric-blue glow tuned to the 09labs logo.

Brand assets live in `src/image/` (`logo.png`, `profile.png`) and are imported through
`src/lib/brand.js` — the single source of truth for name, founder, email, phone, WhatsApp, and LinkedIn.
Update that one file to change contact details everywhere.

## Going live — the two things you actually set up

Both features work out of the box (graceful fallbacks). Add these to turn them fully on —
copy `.env.example` to `.env`, fill in, and restart `npm run dev`.

**1. Receiving contact-form + testimonial submissions** (`VITE_WEB3FORMS_KEY`)
Sign up free at [web3forms.com](https://web3forms.com) with `obie4662@gmail.com`, copy the Access Key.
Every contact message and every new testimonial then lands in your inbox.
Without it, the contact form opens the visitor's email client pre-addressed to you — nothing is lost.

**2. Public testimonials shown to every visitor** (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)
Create a free [supabase.com](https://supabase.com) project, run the SQL block documented at the top of
`src/lib/testimonials.js`, and paste the URL + anon key. Submitted "transmissions" then persist and show
for everyone. Without it, a submission still appears instantly but only in that visitor's browser (demo mode).
Set the table's `approved` default to `false` if you want to vet comments before they go live.

### Transmissions & the feedback prompt
- The **Transmissions** section renders live from `src/lib/testimonials.js` (newest first; seeds are editable in that file).
- A **"Has 09LABS built something for you?"** nudge appears every 40s (dismissable / "don't ask again"),
  and the **Leave a transmission** button opens the same form. Submissions post to the site instantly.
- Preview the nudge fast with `?fb=fast` (≈3s instead of 40s).
- **"Open for work"** in the navbar (and the mobile menu CTA) links straight to your WhatsApp.

## Run it

```bash
npm install
npm run dev       # local dev at http://localhost:5173
npm run build     # production bundle → dist/
npm run preview   # serve the production build
```

Append `?instant` to any URL to skip the boot sequence (handy for demos/CI).
`node scripts/smoke.mjs` drives the production build in headless Chrome — scrolls every
section, screenshots them to /tmp, and fails loudly on console errors.

## Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite 5 |
| 3D | Three.js via React Three Fiber + drei |
| Animation | Framer Motion (micro-interactions, reveals) + GSAP ScrollTrigger (scrubbed storytelling) |
| Scroll | Lenis smooth scroll, fused with GSAP's ticker |
| Type | Clash Display (display) · Satoshi (body) · IBM Plex Mono (HUD) |

## UX flow

```
Preloader (boot sequence, counts to 100 while fonts + three.js chunk warm up)
  → clip-wipe reveal
  → Camera dollies in (z16 → z11), AI core scales up with overshoot
  → Hero title folds in line-by-line (3D rotateX masks)
  → Holo telemetry panels drift in, parallax to the mouse at separate depths
  → Scroll: core drifts up, shrinks and dissolves; particle field persists site-wide
  → Sections reveal with masked-line headings and staggered fades
  → Contact "secure channel" console → transmit → success ring
```

## Architecture

```
src/
  main.jsx                 entry
  App.jsx                  composition: preloader gate, lazy 3D, MotionConfig
  index.css                full design system (tokens → sections → responsive → reduced-motion)
  lib/
    state.js               io bus — mouse/scroll/boot state read inside rAF loops (no re-renders)
    useLenis.js            Lenis + ScrollTrigger fusion
    Magnetic.jsx            magnetic hover wrapper (spring physics)
    TiltCard.jsx            3D tilt + cursor-tracking holographic glare
    ui.jsx                  EASE, FadeUp, RevealLines, SectionHeading, Counter
  three/
    Scene.jsx               Canvas, camera rig (dolly + mouse parallax), mouse-reactive lights
    AICore.jsx              distorted energy sphere, wireframe lattice, gyroscopic rings,
                            orbiting satellites, orbital dust, halo — boots in, breathes,
                            dissolves on scroll
    Particles.jsx           1.5k-point ambient starfield (650 on mobile), additive blending
    glow.js                 canvas-generated radial glow textures (no postprocessing needed)
  components/
    Preloader.jsx           boot sequence: % counter, status lines, progress bar
    Cursor.jsx              custom dot + ring cursor, global ambient light follower
    Navbar.jsx              glass pill nav, hides on scroll down, mobile overlay menu
    Hero.jsx                cinematic title, magnetic CTAs, holographic panels, HUD readouts
    About.jsx               ID card (scanline), bio, animated counters, GSAP-scrubbed timeline
    Skills.jsx              floating holographic skill cards (tilt + glare + signal bars), marquee
    Certifications.jsx      verified credentials — real certificate preview + link to source PDF
    Projects.jsx            5 case studies with live animated UI simulations:
                            TestNova (quiz arena) · Project Mike (AI assistant chat) ·
                            EduPrep CBT (exam hall) · Signalworks (automation node graph) ·
                            Atlas Console (realtime dashboard) — each in a browser frame
                            with GSAP parallax + tilt
    Process.jsx             5-stage protocol, rail draws on scroll, nodes ignite
    Testimonials.jsx        floating glass quote cards
    Contact.jsx             secure-channel console form (animated focus bars, transmit state),
                            direct email + copy, socials, availability
    Footer.jsx              outlined giant wordmark, status row
```

## Performance budget

- **three.js is lazy-loaded** (`React.lazy`) into its own chunk — the preloader masks the fetch; first paint ships ~37 KB gzipped of app code.
- DPR capped at 1.75, particle counts halved on mobile, no postprocessing — glow comes from additive sprites + CSS.
- All scroll/mouse-driven motion reads from a shared imperative `io` bus inside rAF/`useFrame` — zero React re-renders per frame.
- Scrubbed effects use transforms only (scaleY, translate) — compositor-friendly.

## Accessibility

- `prefers-reduced-motion`: preloader skipped, WebGL/cursor/ambient layers unmounted, Framer `MotionConfig reducedMotion="user"`, CSS animations collapsed.
- Semantic landmarks, labelled sections, real `<label>`s, focus-visible rings, skip link, keyboard-reachable everything.
- Decorative layers are `aria-hidden`; custom cursor disabled on touch.

## Customize

- **Brand & contact:** `src/lib/brand.js` (name, founder, email, phone, WhatsApp, LinkedIn, logo, profile).
- **Copy & projects:** edit the data arrays at the top of `Projects.jsx`, `Skills.jsx`, `About.jsx`.
- **Certifications:** add to the `CERTS` array in `Certifications.jsx`. Drop the PDF in `public/certificates/`,
  generate a preview PNG (macOS: `qlmanage -t -s 1600 -o /tmp/x your.pdf` then `sips -Z 1000`), import it, and link the `pdf` path.
- **Testimonials:** seed quotes are in `src/lib/testimonials.js`; real submissions stack on top of them.
- **Canonical/OG URLs:** `index.html` (currently `09labs.dev` placeholder + `/og.png`).
- **Delivery & live testimonials:** `.env` keys (see "Going live" above); logic in `src/lib/forms.js` + `src/lib/testimonials.js`.
- **Palette ("Midnight Chrome"):** all color tokens live in `:root` in `index.css`. `--brand` is the 09labs
  electric blue (the single accent); there is no purple — `--ice`/`--ink` carry the platinum-chrome highlights.
