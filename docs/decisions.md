# Open decisions and inputs

Status as of 8 December 2026. Each item names who must answer it. Keep credentials out of this file and out of chat.

| ID | Question | Owner | Unblocks |
|----|----------|-------|----------|
| D-01 | ~~Public name~~ **Decided 8 Dec 2026: "SeaShoreHousing"; written "Sea Shore Housing" from 9 Dec 2026 to match the logo and the policies.** Still open: original vector logo and its approval | SO | Logo |
| D-02 | Verified phone, opening hours, urgent and out-of-hours routes, accessible alternative contact | SO, CO | B-04 holding page, B-08 |
| D-03 | Named Sea Shore editor who writes and approves public copy | SO | B-05…B-09 |
| D-04 | Service facts: areas, eligibility, charges/service charges, deposit, referral routes, who decides | SO | B-06…B-08 |
| D-05 | Legal entity and data controller (Companies House 10290052 is a *possible* match only) | SO, PL | B-09, footer |
| D-06 | Privacy notice, retention periods, Article 6 basis, DPIA screening outcome | PL | B-09, live intake |
| D-07 | Is UK-only processing required? If yes, can the Cloudflare path (Workers, logs, cron, Turnstile, mail) evidence it, or does intake/staff move to an approved UK host? | PL, DIR | B-10…B-14 hosting |
| D-08 | Staff identity: Supabase Auth invite + MFA, or Microsoft Entra (tenant-restricted)? | SO, PL | B-12 |
| D-09 | Alert sender: Cloudflare Email Sending or Microsoft Graph (mailbox-scoped)? Destination staff mailbox | SO, DIR | B-14 |
| D-10 | Approval to install Git, Node LTS and pnpm on this workstation (via winget) | Operator | B-01 |
| D-11 | Company-owned private GitHub org/repo and who administers it | SO | B-02 |
| D-12 | Supabase: local Docker runtime or a dedicated synthetic dev project in London? Org owner? | DIR, SO | B-11 |
| D-13 | SSH-owned Cloudflare account: who holds it, is `seashorehousing.co.uk` already a zone there? | DNS | B-15, B-17 |
| D-14 | Registrar (Nominet RDAP showed GoDaddy, expiry 13 Sep 2027), current authoritative DNS, DNSSEC state, Microsoft 365 mail records | DNS | B-17 |
| D-15 | Old URL list, site backup and media rights from the previous supplier | SO | Redirects, photos |
| D-16 | Approved photographs with photographer, rights, consent, and location metadata stripped | CO | Photo use (text-led layout until then) |

| D-17 | Which Sea Shore-owned Google account holds Search Console, and who is the second owner? | SO | B-20 |
| D-18 | Which domain does the work email run on? The checklist (1.07) names a mailbox on a domain other than seashorehousing.co.uk | SO, DNS | Mail-record preservation at cutover |
| D-19 | Fix the current host or move to Cloudflare Workers (checklist 1.10/1.11)? Who approves live changes? | SO | B-04 go-live, B-17 |
| D-20 | May the holding page go live on the domain early (checklist 2.07, week 1), before the full site passes staging? | Release owner | B-04, B-17 |
| D-21 | Must staff edit page content themselves (checklist 3.04)? If so: Git-based edit flow or a headless CMS | SO, CO | Content workflow |
| D-22 | Where do formal referrals and sensitive details go after the first contact (checklist 3.07)? | SO, PL | B-13 closure reasons, copy |
| D-23 | Professional route at launch: a request type in the callback form, or a separate form later (checklist 3.10 vs brief)? | SO, PL | B-10 |
| D-24 | Google Business Profile eligibility and service-area listing (checklist 4.05) | SO | Listings |
| D-25 | Which fields does the website record for reporting (source, first contact), and which stay in housing records (suitability, move-in)? | SO, PL | B-13, B-18 |

## Decisions taken (technical, by director)

- ADR-000: Project checkout lives at `C:\dev\sea-shore-website`, outside OneDrive sync, so build output and any local secrets stay out of sync. The planning HTML stays untouched in OneDrive.
- ADR-001: Stack as per the implementation plan: Astro + TypeScript on Cloudflare Workers and Static Assets, with Supabase PostgreSQL in London. Subject to the B-03 spike and D-07.
- ADR-002: The trial passed locally in workerd. See `docs/adr/002-astro-workers-spike.md` for pinned versions, configuration findings and evidence.
