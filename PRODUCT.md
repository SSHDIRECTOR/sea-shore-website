# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences with **equal weight** (confirmed by the owner, 8 Dec 2026). When their needs compete, no group is subordinated: each gets an equally direct route from the home page.

- **People looking for housing.** Often on a phone, sometimes on a slow connection or a shared or monitored device, and sometimes in a stressful or unsafe situation. Their job is to find out if Sea Shore Housing could help, and to ask for contact in a way that is safe for them.
- **Professionals making referrals.** Support workers, probation, local authorities and similar. Their job is to understand the referral criteria and start a referral without sending case details through the website.
- **Current residents.** Their job is to get a repair, urgent help, safeguarding help or make a complaint, quickly.
- *Later (staff application, not the public site):* invite-only staff who triage, assign, contact and close callback requests.

## Product Purpose

A public information site for a supported-housing provider, plus one end-to-end callback workflow: request → saved confirmation → staff assignment → contact → closure. Success means each audience finds its route, safe contact routes are always visible, and no callback request is lost.

## Positioning

**Open decision.** The owner has not yet defined what distinguishes Sea Shore Housing from other providers. Until the service owner confirms it, the site must make no differentiating claims.

## Operating Context

- Public copy is written and approved by a named Sea Shore Housing editor. A service lead signs off eligibility, charges, areas, response times and urgent routes.
- Plain UK English and task labels (for example "Request a callback", "Refer someone", "I live here").
- Planning sources: `docs/backlog.md`, `docs/decisions.md`, `docs/checklist-mapping.md`, and the implementation plan in the owner's OneDrive.

## Capabilities and Constraints

- **Stack:** Astro + TypeScript on Cloudflare Workers and Static Assets. Pages are pre-rendered and use minimal JavaScript. Server routes handle intake. Supabase PostgreSQL (London) is planned for persistence (`docs/adr/002-astro-workers-spike.md`).
- **Callback form fields:** preferred name, one safe contact method, safe time, permission to leave a message, request type (housing or professional referral). No case narratives, no uploads, no accounts.
- **Privacy:** property addresses and live room availability are never published. Form values never go to URLs, logs or analytics. Staff alert emails contain no applicant details.
- **Must work without JavaScript.** Progressive enhancement only.
- **Out of scope this release:** case histories, uploads, full referral records, resident accounts.
- **Undecided facts:** contact details, hours, urgent routes, areas, eligibility, charges, referral criteria, legal entity and logo. All are rendered as visible placeholders from `src/data/site.ts` until verified (decisions D-02 to D-06).

## Brand Commitments

- Public name: **Sea Shore Housing** (owner's choice, 8 Dec 2026). The legal entity is unconfirmed (D-05).
- The existing logo artwork reads "Sea Shore Supported Living", with a blue house and three people. The original vector file and approval are outstanding (D-01 logo part). Until then the site uses a neutral house-and-wave mark.
- Colours from the logo: dark blue for text, cyan for accents.
- Domain: `seashorehousing.co.uk`.

## Evidence on Hand

- **None approved for publication yet.** There are no approved photographs, testimonials, figures, accreditation badges or verified service facts.
- Do **not** fabricate testimonials, statistics, response promises, eligibility rules, phone numbers or accreditation.
- **Photographs:** real, rights-cleared and location-stripped only. Never generated or generatively altered. Placeholders stay until approved photographs arrive (D-16).

## Product Principles

1. **Safety before persuasion.** Safe contact routes (phone, urgent, 999) are always reachable, and nothing on the site endangers someone in an unsafe situation.
2. **Three equal front doors.** Housing seekers, professionals and residents each reach their task in one step from the home page.
3. **Truth or placeholder.** Every fact is verified or visibly marked as a placeholder. Nothing is invented to fill space.
4. **Works for everyone, everywhere.** The site works on slow phones, without JavaScript, with a keyboard and with a screen reader.
5. **Collect the minimum.** Ask only what staff need to make safe contact.

## Accessibility & Inclusion

The target is WCAG 2.2 AA. Testing covers keyboard use, focus, screen readers, 400% zoom and reflow at 320 px, slow mobile connections, and form error recovery using GOV.UK error-summary patterns. Users may be under stress or have low literacy, so the site uses plain language and large touch targets.
