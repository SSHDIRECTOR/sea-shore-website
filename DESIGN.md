---
name: Sea Shore Housing
description: Supported housing site. Calm coastal palette, three equal front doors, safety always in reach.
colors:
  navy: "#143470"
  navy-deep: "#0d1f45"
  ink: "#16223a"
  link: "#07538a"
  teal: "#00677f"
  cyan: "#0089bb"
  coral: "#e2725b"
  sea: "#e3f2f3"
  sea-deep: "#cfe8ea"
  sand: "#f6e7cd"
  sand-deep: "#e4ddd0"
  line: "#d3dde4"
  muted: "#5a6270"
  focus: "#ffbf47"
  error: "#b10e1e"
  success: "#00703c"
  placeholder-bg: "#fff4c2"
  placeholder-line: "#8a6d00"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.15rem, 4.4vw, 3.55rem)"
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
  sm: "0px"
  md: "0px"
  lg: "0px"
  pill: "0px"
spacing:
  section: "clamp(3rem, 6vw, 6rem)"
  gutter: "clamp(1.25rem, 5vw, 5rem)"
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

## SSH × Swayform

The homepage opens with three equally prominent links for housing, referrals and residents. Keep them above the illustrated doorway on small screens. The main menu follows this order, then Our homes and Contact. Urgent help stays visible beside the navigation. Preserve the emergency instruction and the phone and out-of-hours routes.

## Type and layout

Use Young Serif for page and section titles. Use Atkinson Hyperlegible Next for route labels, instructions, controls and longer passages. Keep reading columns near 65 characters and allow labels to wrap. Align titles, descriptions and actions on a common edge. Use more space between tasks than between a task and its hint.

Use warm paper (#fcf5e5) as the main surface. Use sand for a change of subject, deep navy for headings and navy for primary actions. Group information through alignment and spacing. Keep square corners, unboxed lists and visible focus rings. Reserve numbers for sequences and counts. Preserve links, form boundaries, status messages and the yellow preview treatment for unverified content.

## Interactions

The public pages adapt the Swayform Essentials menu, gallery, lightbox, question filter and submission feedback patterns. Use native scrolling and keep the navigation, photos, answers and form accessible with scripting disabled. Honour reduced motion. This supersedes the cinematic presentation in ADR-004.

On wide screens a focused or hovered area previews its photograph. A single activation opens the property. On touch screens associate each image with its own link. Show only approved homes on production and use the matching room photos. Keep addresses, postcodes and live availability private.

The callback form uses the server response for errors and confirmation. Keep safe contact choices explicit. Professional referrals start with a callback and case information travels through the agreed secure route.

## Coastal illustrations

The blue arch and coral steps on the homepage are an imaginary scene. The sea, rooflines, lighthouse, bridge and boat are decorative illustrations. Keep these separate from room photographs so visitors can tell what the accommodation looks like. Use original property photographs for the directory and room viewer.

The welcome links change the light in the scene on focus and hover. Keep the labels readable with the effects switched off. Use the smaller coastal illustrations alongside the breadcrumb on phones. Room details and long breadcrumbs take priority over decoration.
