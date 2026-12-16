# Sea Shore Housing × FORMA

[Implementation register](register.csv) · [Catalogue](catalogue.csv) · [Page plan](pages.csv) · [Editable Composer scene](sea-shore.json)

## From Composer to a housing website

Open sea-shore.json in FORMA Composer to inspect the desktop and phone layers. The scene starts from Undercurrent. Tidal Field supplies the cyan mesh and Light Caustics adds a screened shader at 16% opacity. A calm indigo field gives the heading room on the left. The phone layout places the wave below the heading. The live player has a pause control. Reduced motion, data saving where supported and script-free visits use stills.

The text and task links live in Astro. The mobile menu, room gallery, document links and native disclosures all retain a usable HTML path. The room directory presents a single selected photo. The second crop from the earlier Filmstrip Index trial looked like a duplicate. The old Doorways and Paper Cut effects are documented in the register as replaced.

## Where the library runs

The register records 23 verified placements of 19 resources in the private build. These include 10 direct uses of FORMA exports or settings, 2 code ports and 11 design or interaction adaptations. Multiple placements can use one resource. “Direct” includes an exported Composer project, layers within it, timing data and Essentials installers. “Adapted” describes local work based on the pattern. “Replaced” preserves earlier work for comparison. “Source only” includes the property detail gallery and manual submit state. Published properties and callback persistence require separate verification.

- The home scene comes from scripts/compose-ssh.cjs, public/forma/sea-shore.mjs and the two WebP stills. The Calm profile supplies CSS timing and layer settings.
- The exported Essentials bundle contains the original Studio Footer, Smooth Accordion, Common Ground, Workshop Features and Submit States installers. The last runs on the server form with manual state control. Its sample submission timer stays disabled.
- The policy index uses Common Ground with direct PDF downloads. The adjacent summary can open independently. Support and professional referrals use Workshop Features disclosures. The footer returns focus to the page heading.
- The customer handbook, referral and allocation policy and data protection policy in public/documents supply preview wording. Contact numbers and email from handbook page 12 remain provisional. Verify service copy, contacts, opening hours, legal details, privacy and accessibility notices with the service owner before release.

## Reproduce and verify

Use a trusted checkout of [FORMA d721f3b](https://github.com/SullysStudios/FORMA-Web-assets/tree/d721f3b176605025da344f9d8bdbf5040610ed8f). The exporter runs the upstream build scripts locally. It writes the editable scene, runtime, Essentials and motion tokens. It validates the FORMA file round trip. Regenerate the stills separately after visual changes by capturing the scene at 1.3 seconds at 1440 × 560 and 390 × 490 without controls.

```sh
node scripts/compose-ssh.cjs ../forma-source
pnpm build
pnpm test
python3 docs/forma/check.py
```

The optional reference browser lives only in the private preview. After copying the built client to the owner-only Site and supplying its static callback explanation, generate the browser inside that copy. It offers the editable project, all 394 resources, 228 active template thumbnails, grouping and filters, and links to the source and FORMA tools. The static callback page accepts no personal data. The public SSH source uses a server-side validation prototype.

```sh
python3 docs/forma/showcase.py /path/to/owner/site/dist ../forma-source
python3 docs/forma/check.py /path/to/owner/site/dist ../forma-source
python3 -m http.server 4813 --bind 127.0.0.1 --directory /path/to/owner/site/dist
# In another terminal with Playwright Chromium installed
node docs/forma/preview.mjs
```

The inventory covers 240 templates across 22 groups including 12 retired, 124 working Essentials across 14 groups, eight CLI page kits, eight Composer starters, six Builder bundles, four recipes and four motion profiles. Bundles include other resources. The connected search service reported a subset of 118. The registry and repository snapshot agreed on 240 template slugs. Original screening used metadata and source review with deeper inspection of selected items. The browser shows thumbnail references and source links, with working examples linked to their destinations.

## Evidence and maintenance

The register identifies SSH source 57c580d and private build 3a04298. The subsequent owner-only packaging commit adds the case study to those same SSH pages. Preview evidence combines source inspection with local Chromium checks of the deployed artefact. Tests cover the 17 SSH HTML pages, width checks at 320, 390, 768 and 1360 pixels, mobile and desktop task flows, keyboard interaction, rendered photos, reduced motion and scene playback. Public deployment remains unverified.

When a placement changes, update its route, source revision, build, relationship, observed behaviour and next check. Keep catalogue and page references aligned. Re-run the checks against a matching build and record public deployment independently. Reconcile upstream registry changes before updating the pinned version.
