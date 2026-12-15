# Business checklist ↔ technical backlog

Source: `Seashore_Housing_Digital_Checklist_Plain_English.xlsx` (business checklist, shared by the digital lead and the owner; read 8 December 2026). It has 55 tasks in 6 groups. None was marked Done or Blocked when read.
The spreadsheet remains the business's tracker. This file records which backlog item delivers or depends on each checklist row. **Owner** marks a business action that is not code.

## 1. Website accounts and setup (Days 1–2)

| Row | Summary | Backlog / decision | Notes |
|-----|---------|--------------------|-------|
| 1.01 | Digital lead + backup | B-18, D-17 | Same people should own Search Console and the Cloudflare account |
| 1.02 | GoDaddy sign-in | D-14 | Checklist note says the registrar and DNS are with GoDaddy. Matches the Nominet record |
| 1.03 | DNS, host, email providers | D-13, D-14 | |
| 1.04 | Account register (no passwords) | B-18 | Add GitHub, Cloudflare, Supabase, Google Search Console |
| 1.05 | Two-step sign-in | B-12 (staff MFA), Owner | |
| 1.06 | Save DNS copy | B-17 step 2 | Must happen before any DNS change, **including** the Search Console TXT record |
| 1.07 | Mark email-dependent DNS records | B-17 step 2, **D-18** | Checklist note names a mailbox on a *different* domain from seashorehousing.co.uk. Confirm which domain the work email runs on |
| 1.08 | Record the 403 behaviour (with and without www) | Problems log | Checklist note records a **404**, the task text says **403**, and discovery on 4 December saw a cPanel placeholder plus a certificate failure. Record the actual result per address |
| 1.09 | Hosting error records | Owner | |
| 1.10 | Fix current host vs move | **D-19** | The implementation plan recommends moving to Cloudflare Workers. The checklist expects the owner to compare the two options |
| 1.11 | Decision + live-site approver | D-19, release owner | The approver named here becomes the release owner in the brief |

## 2. Get the website working (Week 1)

| Row | Summary | Backlog / decision | Notes |
|-----|---------|--------------------|-------|
| 2.01 | Backup of current site/hosting | D-15 | |
| 2.02 | Rollback instructions + named person | B-17 step 4 | |
| 2.03 | Verify phone/email and who answers | D-02 | Blocks the holding page |
| 2.04 | Fix on current host | D-19 option A | Outside the repo |
| 2.05 | Temporary page on new host | **B-04** holding page | Same deliverable |
| 2.06 | Test enquiry before live | B-04, B-10 | For the holding page this means testing phone and email, as there is no form |
| 2.07 | Put the change live / point domain | B-17, **D-20** | **Timing conflict.** The checklist puts the temporary page live in week 1. The brief keeps the domain off the new deployment until the full site passes staging. Needs a release-owner decision |
| 2.08 | Both addresses over HTTPS | B-17 step 4 | |
| 2.09 | Email both directions | B-17 step 4 | |
| 2.10 | End-to-end live enquiry | B-10…B-14 | Only once live intake is approved by the privacy lead |

## 3. Build the referral website (Weeks 1–2)

| Row | Summary | Backlog / decision | Notes |
|-----|---------|--------------------|-------|
| 3.01 | Name, support, eligibility, availability wording | D-01, D-04 | |
| 3.02 | Steps for applicant and professional | B-06, B-07 | |
| 3.03 | Approve photos and location details | D-16 | Room addresses stay private |
| 3.04 | Site under a Seashore account; staff can update it | B-02, B-15, **D-21** | The plan uses a reviewed Git workflow for content. If staff must edit pages themselves, decide on a CMS or an edit workflow |
| 3.05 | Home, Accommodation and Support, Referrals, Contact, Privacy | B-05…B-09 | The plan's page map is a superset of these five pages |
| 3.06 | Short enquiry/callback form with clear message | B-10, B-11 | |
| 3.07 | Enquiry → formal referral through secure process | B-13, **D-22** | Where do formal referrals go? This should be an existing approved system |
| 3.08 | Owner approves form questions and wording | B-10, D-06 | |
| 3.09 | Phone + keyboard + missing-answer tests | B-16 | |
| 3.10 | Test applicant and professional routes | B-10, **D-23** | **Scope difference.** The brief adds a professional contact form only after callback is validated. Option: add a "professional referral" request type to the same callback form |
| 3.11 | Owner approval before launch | B-16, release gate | |
| 3.12 | Publish; old links still work | B-17, B-19 | Old URLs come from the Search Console export (B-20) |

## 4. Help people find Seashore (Weeks 2–3)

| Row | Summary | Backlog / decision | Notes |
|-----|---------|--------------------|-------|
| 4.01 | Titles + right version findable | **B-19** | Spec in `search-and-indexing.md` §1 |
| 4.02 | Search Console + sitemap | **B-20**, B-21 | The property can be set up now. The sitemap is submitted after cutover |
| 4.03 | Which pages Google knows | **B-21** | Problems log in `search-and-indexing.md` |
| 4.04 | Find wrong/outdated listings | Owner, **B-22** | |
| 4.05 | Google Business Profile eligibility | Owner, **D-24** | Check Google's current rules. A service-area listing hides addresses, which matters because properties must stay private |
| 4.06 | Update listings with approved NAP | Owner | Must match the site exactly. Depends on D-01 and D-02 |
| 4.07 | Ask partners to link to referral page | Owner | Point links at the canonical `/refer-someone/` URL |

## 5. Social media (Weeks 2–4)

All rows 5.01–5.09 are **owner** tasks outside the repo. The site depends on them as follows:
- 5.04: profiles link to the canonical enquiry/referral URL. Add these profile URLs to the site footer only once they are live.
- 5.05: social messages containing personal details move to the callback route or phone. The site's privacy notice may need to mention social channels (D-06).
- 5.07/5.08: the same photo-rights register as the site (D-16).

## 6. Keep it working and track results (From launch)

| Row | Summary | Backlog / decision | Notes |
|-----|---------|--------------------|-------|
| 6.01 | Downtime + certificate-expiry alerts | B-18 | Uptime checks on public routes. Cloudflare renews certificates automatically, but the domain renewal (GoDaddy, Sep 2027) still needs an alert |
| 6.02 | Publish/backup/renewal instructions; restore drill | B-18 | The brief requires app rollback and record recovery as separate procedures |
| 6.03 | Scheduled form/link checks | B-16, B-18 | Playwright smoke tests in CI on a schedule |
| 6.04 | Record enquiry source, reply time, suitability, move-in | B-13, **D-25** | The website can record source and first-contact time. Suitability and move-in live in the existing housing records, not the website database |
| 6.05 | Weekly aggregate report | B-18 | Redacted counts only, with no individual details, as the checklist requires |
| 6.06 | First-month review | Owner | |
