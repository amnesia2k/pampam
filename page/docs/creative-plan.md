# PamPam — creative uplift plan

Inspiration: olatilewa.vercel.app — borrowed *mindset*, not effects:
a short skippable intro that hands off into the hero, one consistent reveal
system, hand-made details (squiggles, marker sweeps, dotted texture), and a
strict "it still works without motion" rule.

Libraries (per brief):
- **GSAP** (+ `@gsap/react`) — page-load opening sequence only.
- **Motion** (`motion/react`) — everything after load: reveals, hover/tap,
  scroll-linked effects (`useScroll`, `useVelocity`, `useTransform`),
  shared-element transitions (`layoutId`), `AnimatePresence` for status/toasts.
- No other animation libraries. The vinyl cursor stays exactly as it is.

---

## The big idea: "The site keeps time"

PamPam is a DJ, so the site behaves like a record on a deck:

1. **One tempo for everything.** A single beat clock (default **122 BPM**,
   `--beat: 0.4918s`, `--bar: 4 beats`). Every looping animation (marquee
   speed, pulses, the blinking red full stop) is a multiple of the beat, so
   the whole page feels in sync. Records spin at real **33⅓ RPM** (1.8s per turn).
2. **The page is a record with two sides.** Sections are numbered like a
   tracklist — **A1 Shows, A2 From the booth, A3 DJ's Corner / B1 Behind the decks,
   B2 Book PamPam, B3 Guestlist** — and halfway down the page "flips" to Side B.
3. **The logo's style becomes the design language.** The logo has chunky white
   letters, a black outline, and a red offset shadow, like a misprinted sticker.
   That offset carries over to buttons, cards, and headings, and pressing a
   button pushes it down into its own red shadow.

---

## Signature moments

### 1. Opening: "Needle drop" (GSAP)
- Black stage → the record label (logo) scales in and starts spinning up to
  33⅓ RPM; a **BPM counter** ticks `000 → 122` (the loader readout).
- A tonearm line sweeps in and "drops" — one waveform pulse ripples out.
- **Crossfader wipe:** the stage splits into two halves that slide out L/R
  (crossfader motion) revealing the hero; hero photo settles from `scale 1.06`,
  logo stamps in with the red offset shadow "landing" last.
- Rules: ≤ 1.6s, waits for hero image/fonts (pauses at the reveal label like the
  inspiration), **skips on any key/wheel/touch**, plays **once per session**,
  CSS failsafe hides it after 5s, `prefers-reduced-motion` → no intro.
- An inline `<head>` script sets `html[data-intro="play"]` before paint, so the
  page never flashes underneath the intro.

### 2. Hero
- Logo (already in place) + booth photo.
- Behind the photo: a giant outlined **genre ticker** —
  `Afrobeats · Amapiano · Afro-house · Street-pop ·` — whose speed and direction
  follow scroll velocity (Motion `useVelocity`).
- Photo breathes gently on the beat (tiny scale pulse every bar, not every beat).

### 3. DJ's Corner: "Scroll to scratch"
- Turntable becomes a sticky set piece while you scroll through the section.
- When the mix is **not** playing, scroll velocity drives record rotation —
  scroll down = forward, scroll up = rewind (a scratch).
- When playing: **audio-reactive** — Web Audio `AnalyserNode` drives a ring of
  EQ bars around the platter and the glow of the red label. Only starts after
  the user presses play (no autoplay, no sound without consent).

### 4. Side A → Side B flip
- Between A3 and B1 a full-width record flips (3D rotateY with Motion,
  scroll-linked) and the label changes from "SIDE A" to "SIDE B".

---

## Section-by-section

| Section | Now | Uplift |
|---|---|---|
| Header | static nav | Tracklist numbering (A1…B3); active section indicator slides with `layoutId`; hand-drawn **squiggle underline** on hover (borrowed habit, drawn as a waveform instead of a squiggle). |
| A1 Shows | one "TBA" ticket | Ticket stubs with perforated edge + red offset; date in a **split-flap board** that flips through characters to "TBA"/the date; hover tears the stub slightly. |
| A2 Gallery | one photo + dialog | Draggable **contact-sheet strip** (Motion drag with inertia); open a photo with a `layoutId` shared-element expand instead of a plain dialog pop; grease-pencil circle marks on hover. |
| A3 DJ's Corner | basic player | "Scroll to scratch" + audio-reactive EQ ring (above); tracklist-style mix info. |
| B1 About | photo + text | **Marker-sweep** highlight on key phrases as they enter view; photo has a halftone/screen-print treatment that resolves to full colour on view. |
| B2 Booking | plain form | Event-type as tappable chips (`layoutId` highlight); fields reveal step-by-step on desktop; submit button presses into its red shadow; success state as an animated "booking slip". |
| B3 Newsletter | plain form | Renamed **"Get on the guestlist"**; on submit a rubber stamp "ON THE LIST" slams onto the form (scale + rotate + tiny shake). |
| Footer | brand + TikTok | Huge "EVERYBODY LOVES" line — hover/tap answers with "PAMPAM!" in the logo style (crowd call-and-response easter egg). |
| /show /recap /press | static | Same reveal system; poster gets a sticker-peel hover; press downloads animate like records sliding out of a crate. |

Site-wide texture: subtle film grain + dotted halftone (CSS, no images), the
red full stop on headings blinks on the beat.

---

## Architecture

- `src/motion/` — `beat.ts` (BPM tokens), `Reveal` (one component, variants
  `rise | fade | stamp | sweep`, uses `whileInView` once), `useReducedMotion`
  gates, shared easings (`ease: [0.22, 1, 0.36, 1]`, GSAP `power4.inOut`).
- `src/components/opening/` — GSAP intro (client), plus the inline head script
  and the failsafe CSS.
- `src/content/*.ts` — typed static content (shows, mixes, gallery, genres,
  press assets) shaped like the future **Sanity** schemas, so components take
  data props and Sanity later just replaces the data source.
- CSS stays in `site.css` (split into layered files if it grows); CSS handles
  anything that does not need JS (scroll-driven `animation-timeline` with a
  Motion fallback).

## Guardrails
- `prefers-reduced-motion`: no intro, no scroll-linked motion, reveals become
  short fades; everything stays usable.
- Performance: transform/opacity only, `will-change` only while animating,
  intro never delays LCP by more than the hero image itself, no layout shift.
- Mobile: no sticky scratch on touch (tap-to-play only), ticker slower,
  drag strip uses native scroll snap.
- Accessibility: all decorative layers `aria-hidden`, focus states kept,
  split-flap text exposed as plain text to screen readers.
- Cursor: unchanged.

## Phases
1. **Foundation** — install `gsap`, `@gsap/react`, `motion`; beat tokens,
   texture, `Reveal`, content files, button/offset design language.
2. **Signature** — opening needle drop, hero ticker, DJ's Corner scratch +
   audio-reactive ring.
3. **Sections** — tracklist nav, split-flap shows, contact-sheet gallery,
   side flip, booking chips, guestlist stamp, footer chant.
4. **Polish** — detail pages, route transitions, mobile tuning, a11y + perf pass.

## Decisions (29 Nov 2026)
- **BPM: 122** for now (he plays mostly Amapiano and Afro-house). Update the
  single constant in `src/motion/beat.ts` once his signature tempo is known.
- **Genres:** Afrobeats, Amapiano, Afro-house, Street-pop — placeholder list in
  `src/content/site.ts`, to be confirmed.
- **Intro:** once per browser session.
- **Sound:** music only, never autoplayed, and no UI sound effects (on a DJ
  site the mix is the sound; clicks over a playing set are clutter). Phase 3
  adds a floating "now playing" bar so the mix keeps going while browsing.

## Status
- Phase 1 (foundation) — done: gsap, @gsap/react, motion installed; beat
  tokens; Reveal; MotionConfig reduced-motion; content file; offset buttons;
  beat-timed grain and heading full stops.
- Phase 2 (signature) — done: needle-drop opening, scroll-velocity genre
  ticker, DJ's Corner scratch + audio-reactive EQ ring and label glow.
- Phase 3 (sections) — done: tracklist nav (A1–B3) with sliding active-track
  marker + waveform hover underline; split-flap "TBA" date on a tearing ticket
  stub; film-frame contact sheet with grease-pencil hover and a shared-element
  lightbox; Side A → Side B record flip; marker-sweep phrases and an ink-to-colour
  photo in About; event-type chips + animated booking slip; "Get on the
  guestlist" with an ON THE LIST stamp; footer chant; floating "now playing"
  bar (audio moved into the root layout, so the mix keeps playing across pages).
- Phase 4 (polish) — done: crossfader page transitions (React ViewTransition,
  `nav-forward` / `nav-back`), reveals + sticker-lift artwork on detail pages,
  crate-slide press downloads, mobile + reduced-motion rules for everything.
- Page transitions (replaced the crossfader wipe): detail pages grow out of
  the exact button pressed and shrink back into it on close (Back button, links
  home, or browser back); home sinks/dims behind. `components/transitions/page-morph.ts`.
- Deviations from the plan: the gallery strip uses native horizontal scrolling
  (better for touch and keyboard) instead of Motion drag; the turntable is not
  pinned (sticky) — the scratch works as the section scrolls past.
- Next: real photos for the contact sheet, the real mix + full-set link, the
  confirmed BPM/genres, then Sanity.
