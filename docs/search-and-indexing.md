# Search: page titles, canonical settings, sitemap and Google Search Console

Status: drafted 8 December 2026 (Stage 1). Covers backlog items B-19, B-20 and B-21.

## 1. Titles and canonical settings (B-19, built with the public pages)

### Page titles

Pattern: `<Page task> | <Public name>`. The home page is `<Public name>: <one-line service description>`.
Page titles are public copy, so the named editor (D-03) approves every final title. The public name waits on D-01. The working titles below come from the task labels in the plans. They are **proposals only**.

| Path | Proposed working title | Status |
|------|------------------------|--------|
| `/` | `<Public name>: supported housing in <area>` | Needs D-01 and approved areas (D-04) |
| `/find-housing/` | Find housing | Proposal |
| `/refer-someone/` | Refer someone | Proposal |
| `/residents/` | I live here: repairs, help and complaints | Proposal |
| `/accommodation/` | Accommodation | Proposal |
| `/support/` | Support | Proposal |
| `/about/` | About us | Proposal |
| `/faqs/` | Questions and answers | Proposal |
| `/contact/` | Contact us | Proposal (keeps old-site path) |
| `/request-a-callback/` | Request a callback | Proposal |
| `/privacy/` | Privacy notice | Needs D-05, D-06 |
| `/accessibility/` | Accessibility statement | Needs tested status |
| `/cookies/` | Cookies | Proposal |

Each page also gets a unique meta description, written by the editor and kept to about 150 characters. A page that is missing approved copy is withheld from both the build and the sitemap.

### Making sure search engines find the right version

| Setting | Rule | Check |
|---------|------|-------|
| One canonical host | `https://seashorehousing.co.uk` (bare domain). `www` and `http` redirect with a 301 to the same path and query | `curl -I` for each variant once live |
| Trailing slash | Use `/page/` everywhere: Astro `trailingSlash: 'always'` with directory build format. This matches the old site's indexed paths (for example `/contact/`), so those URLs keep working without redirects | Playwright: the no-slash form redirects to the slash form, and no page serves both |
| Canonical tag | The shared layout outputs `<link rel="canonical">`, built from Astro `site` and the page path. It is always absolute, always uses the production host, and never includes query strings | Unit test on the layout, plus a build-output scan |
| Sitemap | `src/pages/sitemap.xml.ts` builds `/sitemap.xml` from the list in `src/data/search.ts`. It lists only public, approved pages and excludes the callback form and confirmation, error pages, the holding page and anything withheld. Preview builds publish an empty sitemap | `tests/search.test.ts` checks the list against the pages that set `noindex` |
| robots.txt | `src/pages/robots.txt.ts`. Release builds (`PUBLIC_PREVIEW=0`) allow crawling and name `Sitemap: https://seashorehousing.co.uk/sitemap.xml`. Preview builds serve `Disallow: /` | Build-output check |
| Staging and previews | Cloudflare Access protection, plus an `X-Robots-Tag: noindex` header and a `Disallow: /` robots.txt on every non-production host. Production alternate URLs (`*.workers.dev`, preview URLs) are disabled | Header check on the staging URL |
| Staff app | Separate host with `noindex`, `no-store` and a `Disallow: /` robots.txt. Never listed in a sitemap | Header check |
| Callback confirmation | `noindex`. The reference never appears in the URL | Playwright |
| Old URLs | Each old URL found in Search Console (section 2) gets a 301 to its nearest new page, or is left to return 404/410 if there is no equivalent | Redirect test list in repo |

## 2. Google Search Console under Sea Shore's control (B-20)

These are owner steps. Claude must not create the account or add DNS records.

1. **Account.** Use a Google account that Sea Shore owns. It should be on a company mailbox address, not a personal one, with credentials held by Sea Shore. Record the account owner in the handover (B-18).
2. **Property type.** Choose a **Domain property** for `seashorehousing.co.uk`. It covers http, https, www and the bare domain in one place.
3. **Verification.** Search Console provides a TXT record. The DNS administrator adds it at the **current authoritative DNS provider** (D-14). The TXT record does not affect the website or mail. It must be **copied across** if nameservers later move to Cloudflare, or Search Console loses verification. Add this to the cutover checklist.
4. **Second owner.** Add a second named Sea Shore owner so access does not depend on one person.
5. **Set it up now, before the new site exists.** The property shows what Google already knows about the **old** site. Use it as follows:
   - Under **Indexing > Pages**, export the indexed and not-indexed URL lists.
   - Under **Performance**, export the pages that received search clicks in the last 16 months.
   - Give both exports to the director. They become the old-URL redirect map, which partly answers D-15.
   - Record in the problems log that the domain currently shows a hosting placeholder and has a certificate error.

## 3. Sitemap submission and indexing check (B-21, after DNS cutover)

Don't submit the new sitemap until the new site is live on the domain. Submitting it earlier points Google at pages that don't exist yet.

1. Under **Sitemaps**, submit `https://seashorehousing.co.uk/sitemap.xml`. Confirm that the status is *Success* and the discovered-URL count matches the approved page list.
2. Under **URL Inspection**, check each main page: the home page, the three entry routes, contact, request a callback, privacy and accessibility. Confirm that Google's selected canonical matches the declared canonical, the page is *indexable*, and the fetch succeeds over HTTPS. Use *Request indexing* for any page that isn't yet known.
3. Recheck **Indexing > Pages** after about a week. Log every main page that is not indexed, with its reason.
4. Confirm that old URLs show as *Page with redirect* and not as errors.
5. Log each problem in the problems log below, one row per problem. Each problem gets an owner and becomes a GitHub issue once the repo exists.

## Problems log

| Date | URL | Problem (Search Console wording) | Likely cause | Fix | Owner | Status |
|------|-----|----------------------------------|--------------|-----|-------|--------|
| 2026-12-04 | `https://seashorehousing.co.uk/` | Not yet checked in Search Console. Discovery found a cPanel placeholder and a failed HTTPS certificate check | Hosting mapping or certificate on the old host | Resolved by the new site at cutover. Until then, holding page or host fix (plan step 01) | DNS | Open |
| 2026-12-08 | `https://seashorehousing.co.uk/` and `www.` | Symptoms conflict: the checklist note says 404, the checklist task says 403, discovery saw a cPanel placeholder | Unknown | Record the actual result for each address on two connections (checklist 1.08) | DNS | Open |
