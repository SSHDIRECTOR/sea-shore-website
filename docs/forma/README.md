# Sea Shore Housing × FORMA

**Start with the doorway, then show a real room.** A visitor chooses a route in the opening illustration, recognises a place in the directory and finds out what living there involves. Keep the most expressive work at those first two decisions. Give urgent help, costs and private contact the fastest possible path.

[Page plan](pages.csv) · [Implementation register](register.csv) · [Full catalogue](catalogue.csv)

## What the preview contains

| Evidence in the private build | Relationship to FORMA |
| --- | --- |
| Menu closes on Escape and returns focus on mobile | SSH adaptation of Menu drawer |
| Find housing and Policies mark the active section | Two uses of Chapter spy |
| Homepage Next advances the count, an enlarged photo closes and restores focus | Snap carousel and Image lightbox adaptations |
| FAQ filtering preserves an open answer when cleared | Searchable answers adaptation |
| Three nested SVG arches shift on route focus | Doorways depth formula port and Paper Cut visual adaptation |
| Four example room links with a paired photo crop on desktop | Index Rail and Filmstrip Index adaptations |
| Each room opens a full-size image with keyboard return | Essentials lightbox port using a shared native dialog |

That is **nine distinct patterns across eleven register rows**. There is no verified direct FORMA import, complete kit or scene in this build. The current coastal drawing is SSH artwork. The search and gallery code are local implementations. Native disclosures, recovery links and a similar empty state cannot establish provenance.

The register covers 38 page and component combinations. **Yes** means the specified behaviour passed in a local copy of the successful private deployment at the recorded revision. **No** means the specified FORMA integration is absent there, even when SSH independently solves the task. Production is unverified throughout.

| Relationship | Rows | Interpretation |
| --- | ---: | --- |
| Port | 2 | Doorways depth calculation and lightbox event handling adapted from pinned source |
| Adapted | 9 | The SSH source identifies the pattern and behaviour was exercised |
| Source only | 3 | Two detail gallery features need published homes. The callback has independent pending logic in source and no deployed form |
| Equivalent | 5 | SSH or native HTML supplies related behaviour. No FORMA reuse claimed |
| Proposed | 13 | Planned source or design adaptation |
| Trial | 5 | Compare against the simpler alternative before adopting |
| Hold | 1 | Optional storage controls depend on a verified need |

## First implementation

The room directory is the empty-listing path. It shows examples independently from area coverage. Published homes will switch to the property index using the same preview script. No address, vacancy or area-to-room association is inferred. Property fixtures and physical-device testing remain open.

The hero uses the T206 depth progression, with custom SVG layers instead of the upstream canvas. Paper Cut and Filmstrip Index are design adaptations. The lightbox preserves the upstream modal opening and backdrop close behaviour and uses native focus return. Three consecutive runs checked all four full-size image URLs and focus recovery. Source and route evidence are in the register.

## Design rationale and remaining work

Ranked by the importance of the visitor decision, distinctiveness for SSH, equivalent touch and keyboard access, and the cost of running or maintaining it. These are editorial judgements. No visitor study or performance benchmark has been run.

1. **Index Rail + Filmstrip Index** · [index implementation](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/components.js#L636) · [filmstrip](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/components.js#L693). Make the directory the most useful visual feature. The left column stays still as keyboard focus selects a room on the right. A narrow crop of the same room reveals a second detail. Test against the existing single preview. Drop the second crop if it reads as another listing. Hover Columns changes target widths. The stable index wins for long names, magnification and quick comparisons.
2. **Doorways + Paper Cut** · [door renderer](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/components.js#L2285) · [paper layers](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/components.js#L1931). Port the decreasing depth of the seven-door scene to three nested SVG masks. Give the nearest edge a paper shadow. The opening catches a different part of the same blue horizon when a route receives focus. Remove the perspective grid, hue cycling and perpetual oscillation. Keep the real links outside the image. Borrow Undercurrent’s independent mobile framing. Reject a full-screen Split Doors wipe because it puts an animation between the visitor and help.
3. **Case study + Snap carousel + Image lightbox** · [kit](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/kits/case-study.mjs). Replace portfolio results with verified home facts. Start with a private room, move through shared spaces and finish on availability enquiries. Use the real picture sequence as the story. Property Kit is visually relevant but offers little help distinguishing private and shared spaces. Retain the existing manual gallery while testing any port.
4. **Searchable answers + Workshop features + Chapter spy** · [working HTML](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/essentials-plus.js). Extract the filter’s clear and match behaviour into a scoped Astro script. Keep native details open across filtering. Build Support and Refer someone with independent questions, only for optional material. Apply the document-level tracker to long pages without a nested scroll pane.
5. **Edition Index + journal-edition** · [official pairings](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/pairs.json). Give Policies an editorial hierarchy. Test whether a visitor can identify a document and format before opening it. Retain direct PDF links if a disclosure adds an extra action.

### Design and engineering rules

- Keep the original wordmark image. Use #0096dc and #00abec for art, #232a35 on white for reading, and the Arial stack from the HOUSING label. The raster wordmark typeface remains unverified. White text on those bright blues needs a darker background for normal-sized text. Retain clear focus indicators and useful link underlines. Omit ornamental rails, rules and divider animations.
- Try a 12-column desktop layout with a five-column reading area and seven-column image. Use a single mobile column. Work in 8 px increments, with 16 px between linked title and explanation at most, 32 px between tasks and 64–96 px between desktop sections. Aim for 55–70 characters per prose line, 18 px body text and 44 px minimum action areas. Keep one filled action per decision, with equal emphasis for the three home routes.
- Translate [Calm timing](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/recipes.js#L5) into 240 ms feedback and 480 ms artwork changes with cubic-bezier(.33,0,.2,1). Skip the 900 ms tier on service pages. Keep focus and navigation immediate. Reduced motion removes movement and fades. Avoid scroll pinning, automatic galleries and cursor effects.
- For genuine reuse, retain the pinned source and upstream slug beside each port, record the extracted function or markup and list changes. Check licence and credit requirements before redistribution. The reviewed Doorways and Paper Cut standalone exports each contain about 291,000 source characters. Avoid loading both full renderers for a single illustration. Compare a local SVG port with a static fallback. An inspired redraw stays labelled as a reference.
- Render controls and content in Astro HTML. Use component-scoped scripts only where they improve the task. No third-party analytics, mock submission success, local saving of enquiry text or address-bearing media. Verify contact routes and approved copy with the service owner. Keep the preview form disabled and draft properties excluded.

## Delivery sequence

1. **Directory and first choices.** Build against synthetic fixtures in development. Test the zero, one and eight-home layouts before adding the home composition. Include Residents, Find and Contact in the first keyboard and mobile pass. Compare the current and proposed designs by asking people to find costs, report a repair and distinguish shared from private rooms. Record first choice, backtracking and completion.
2. **Guidance and contact.** Test referral, support, organisation, FAQ, documents and recovery routes. Validate callback states separately on a server with dummy data and actual persistence checks. No release while urgent routes or essential facts are placeholders.
3. **Trust and fallback.** Check notices, credits and the bare holding page against the actual service. Test keyboard, screen reader, 320 px, 400% zoom, reduced motion, no scripts and print. Compare mobile transfer size and largest contentful paint against the baseline before retaining motion.

## Audit boundaries and maintenance

[FORMA d721f3b](https://github.com/SullysStudios/FORMA-Web-assets/tree/d721f3b176605025da344f9d8bdbf5040610ed8f) supplies the [registry](https://github.com/SullysStudios/FORMA-Web-assets/blob/d721f3b176605025da344f9d8bdbf5040610ed8f/dist/registry.json) and checked-in MCP snapshot. The connected search endpoint reported 118 templates. The registry and repository snapshot agreed on 240 slugs. Use the pinned source when counts disagree.

The 394 records include 240 templates across 22 groups (228 active, 12 retired), 124 working Essentials across 14 groups, eight CLI page kits, eight Composer starters, six Builder bundles, four recipes and four motion profiles. The 19 template-to-control mappings are recorded in the pair column. Bundles reuse templates. IDs beginning T are official numeric template IDs. Other prefixes are local keys for the upstream slugs. Active means available in the registry. The tier and light flag are upstream metadata.

Every item was screened by metadata, interaction, role and fit. Common exclusions share a rationale. Selected source paths and renderers received closer inspection. This was not a visual playback or accessibility test of all 394 entries. Legacy downloads, generated permutations, fonts and engine internals are outside this component inventory. Catalogue decisions cover 19 selections, 5 trials, 3 native alternatives, 1 hold, 8 reserves, 346 exclusions and 12 retired items. **Selected** describes design relevance only.

[SSH 3b5634f](https://github.com/SSHDIRECTOR/sea-shore-website/tree/3b5634fc9c1f091ec6f98245064bb926a9959a68) and private static build de7fd89 are the baseline. Chromium exercised the local build at 390 and 1360 px with reduced motion. Mobile menu tested at 390 px only. The hosting service confirmed a successful deployment. There was no authenticated end-to-end test of the remote URL. The page plan covers 17 rendered HTML routes, one unpublished property template and shared navigation. API, sitemap and robots endpoints have no visual page.

For each change, update the register by page and key. Update the catalogue and page cross-references together. Record the upstream revision, SSH file and commit, preview build and test outcome. Mark direct reuse only with an identifiable import, or Port with a traceable source diff. Keep public status independent until the actual public deployment has a revision and route test. Retain previous evidence in Git history. Review changes to upstream slugs, retirements, pairs, kits and counts on refresh. Re-run after every deployment and update these baseline totals when they change.

From the SSH root, run the first check alone or pass both optional directories. For the browser check serve a local static copy on loopback in a separate terminal. The preview check intentionally fails if unpublished content or a working form appears. Update that expectation only after a release decision.

```sh
python3 docs/forma/check.py
python3 docs/forma/check.py /path/to/private/dist /path/to/FORMA-Web-assets
python3 -m http.server 4813 --bind 127.0.0.1 --directory /path/to/private/dist
# In another terminal with Playwright Chromium installed
node docs/forma/preview.mjs
```

Set CHROMIUM_PATH to a local Chromium executable if needed.
