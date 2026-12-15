---
name: Sea Shore Housing
description: Supported housing site. Calm coastal palette, three equal front doors, safety always in reach.
colors:
  navy: "#133574"
  navy-deep: "#0b2350"
  ink: "#172b3f"
  link: "#07538a"
  teal: "#00677f"
  cyan: "#0089bb"
  coral: "#e2725b"
  sea: "#e3f2f3"
  sea-deep: "#cfe8ea"
  sand: "#f8f2e8"
  sand-deep: "#eee3d0"
  line: "#d3dde4"
  muted: "#4a5d6e"
  focus: "#ffbf47"
  error: "#b10e1e"
  success: "#00703c"
  placeholder-bg: "#fff4c2"
  placeholder-line: "#8a6d00"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.3rem, 6.5vw, 3.8rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  heading:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(1.7rem, 4.2vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.12
  body:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Atkinson Hyperlegible Next, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  pill: "999px"
spacing:
  section: "clamp(3rem, 8vw, 5.5rem)"
  gutter: "clamp(1.1rem, 4vw, 2rem)"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12.8px 22.4px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-deep}"
  button-light:
    backgroundColor: "#ffffff"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
  chip:
    backgroundColor: "{colors.sea}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "50px"
---

# Design System: Sea Shore Housing

## Overview

A calm, coastal, trustworthy world for people who may be under stress. Navy and cyan come from the existing logo. Sand and seafoam bands, joined by a shoreline wave, give warmth without decoration for its own sake. Pages are text-led until approved photographs arrive. Every unverified fact is shown as a yellow dashed placeholder (see `PRODUCT.md`, Truth or placeholder).

## Colors

### Primary
- **Navy** `#133574`: headings, primary buttons and the navy band. **Navy deep** `#0b2350`: hover state and footer.

### Secondary
- **Teal** `#00677f`: accent text and icons on white or sand (6:1 contrast). **Cyan** `#0089bb` and **coral** `#e2725b` are decorative only and are never used for text.

### Neutral
- **Ink** `#172b3f` for body text, **muted** `#4a5d6e` for secondary text, **line** `#d3dde4` for borders.
- **Sand** `#f8f2e8` and **sea** `#e3f2f3` for alternating bands.

### Named Rules
- **Placeholder yellow is reserved.** `#fff4c2` with a dashed `#8a6d00` outline means "not yet verified" and nothing else.
- **Red means urgent.** Error `#b10e1e` is used only for errors and urgent-help routes.

## Typography

**Young Serif** is used for display and section headings at weight 400 only, because it is a single-weight face and synthesis is turned off. **Atkinson Hyperlegible Next** is used for body, labels, buttons and card titles. It was chosen for legibility for low-vision readers. Both are self-hosted from `public/fonts/` with no third-party requests.

### Hierarchy
- **h1** clamp(2.3–3.8rem) · **h2** clamp(1.7–2.5rem) · **h3** 1.3rem, all in serif.
- Interface headings inside options, tiles and cards use the sans at 700.
- Body text is 1.125rem with a measure of 64ch.

### Named Rules
- **No eyebrow labels** above headings. The heading carries its own weight.

## Layout

The content width is 74rem, with a narrow 46rem column for forms and questions. Sections are full-width bands with `clamp(3rem, 8vw, 5.5rem)` vertical rhythm. Multi-column layouts collapse to a single column under 46–56rem. There is no horizontal overflow at 320px (verified).

## Elevation & Depth

Shadows have an offset and a soft blur: `--shadow` is used for cards and contact panels, and `--shadow-lg` for the chooser and mobile menu. There are no hard offset or glow shadows.

## Shapes

Rounding is 8px for inputs and alerts, 14px for cards and tiles, and 20px for the chooser, form card and call-to-action band. Buttons and chips are pills. The hero photo frame has an asymmetric 80px bottom-left corner as its single signature curve.

## Components

### Buttons
Primary navy pills, at least 48px tall. The light variant is used on navy and the ghost variant is outlined. Hover lifts the button 1px; active presses it down.

### Chips
Seafoam pills with a 16px leading icon. Unverified chips use placeholder yellow.

### Cards / Containers
Listing-style accommodation cards: photo, badge, title, chips and a "View" link, with the whole card clickable. Cards are used only for items that genuinely repeat. Steps form a connected timeline, and support items are a ruled list, not cards.

### Inputs / Fields
GOV.UK patterns: label, hint, error message, error summary with field links, 50px inputs and bordered choice rows that tint when checked.

### Navigation
Sticky header on desktop with a "Request a callback" pill. A `<details>` menu on mobile works without JavaScript. A fixed mobile action bar (Call / Request a callback) is hidden on the callback form, with scroll-padding so focused fields stay visible.

### Chooser (signature)
"What do you need?" card overlapping the hero, with three equal options (housing, referral, resident), each an icon, title, hint and arrow. It reflects the product principle of three equal front doors.

### Motion (ADR-004)
GSAP + ScrollTrigger + SplitText with Lenis smooth scrolling. The home page is cinematic:
- full-screen hero, which contracts into a frame as you scroll
- circular image reveal
- a pinned full-screen photo story with clip-path wipes
- a horizontal gallery
- fade-and-blur reveals
- circular page transitions from the click point

Easing is `expo.out` for arrivals and `power2.inOut` for wipes. Every effect sits behind `prefers-reduced-motion: no-preference`, and content is complete without JavaScript. Every photo is a real photo of one of our homes (property photos in `src/content/properties`, site photos in `src/assets/rooms`); `/photo-credits/` explains how they are taken.

## Do's and Don'ts

### Do:
- Keep phone, urgent route and 999 visible on every page.
- Use placeholders for anything unverified, and real, rights-cleared photos only.
- Theme the browser surfaces (selection, caret, accent, scrollbar).

### Don't:
- Use eyebrow labels, side-stripe borders, gradient text or icon-card grids as page structure.
- Use stock or generated imagery, testimonials or invented figures.
- Publish addresses or live room availability.
