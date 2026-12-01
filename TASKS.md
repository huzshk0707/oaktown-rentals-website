# Property inquiries

- [x] Add and test bilingual property-specific email links alongside SMS on all six detail pages (PR #59).

# Universal public masthead

- [x] Extend approved forest-green masthead to all public routes and scroll surfaces; keep existing shared behavior.
- [x] Add browser assertions for consistent header colors, logo and corners; syntax checked.
- [ ] Verify rendered desktop/mobile headers and obtain release approval (PR #58).

# Homepage navigation refinement

- [x] Owner-approved typography, spacing and corner refinements in PR #57; source scope checked.
- [ ] Verify live desktop and mobile header after final release.

- [x] Add an inset forest-green navigation bar over the homepage photography and check both languages, keyboard operation, responsive sizing and reduced motion.
- [x] Owner verified the live header in [PR #56](https://github.com/huzshk0707/oaktown-rentals-website/pull/56). [Browser captures](docs/oaktown-signature/homepage-navigation)

# Static grid and property gallery refinement

- [x] Remove homepage layout choice, visible result count and card slideshow; preserve filters and static lead images.
- [x] Keep property hero fixed and replace lower gallery thumbnail progress bar with white overlay; preserve playback and manual controls.
- [x] Update regression scripts and pass source checks.
- [ ] Confirm hosted browser and visual acceptance before release (PR #52).

# Contact page redesign

- [x] Owner approved dedicated bilingual Contact design and release.
- [x] Implement text, call, email, mailing address, quick links and property SMS picker; existing property detail contact panels unchanged.
- [x] Verify actual renderer and SMS handler against six catalogue properties in EN/ES; preserve source test.
- [ ] Confirm hosted preview and live production browser smoke test.

# Community page redesign

- [x] Confirm the homepage FAQ in production and branch from `94ed42d`.
- [x] Redesign the bilingual Community page with six photographic neighborhood cards, direct filter links and six verified resources. [Draft PR #45](https://github.com/huzshk0707/oaktown-rentals-website/pull/45) · [Photo and fact sources](docs/oaktown-signature/community/PHOTOGRAPHY.md)
- [ ] Record hosted browser regressions and desktop/mobile review media.
- [x] Owner confirmed the Community redesign live and visually approved PR #45.

# Homepage FAQ

- [x] Build the bilingual homepage FAQ after Lobster Nirvana with five verified answers. [Draft PR #44](https://github.com/huzshk0707/oaktown-rentals-website/pull/44)
- [x] Verify the preview and save desktop, tablet, mobile and accordion recording evidence. [Browser checks](docs/oaktown-signature/homepage-faq/README.md)
- [x] Owner approved the visuals. PR #44 merged and the live FAQ passed the EN/ES browser and accessibility checks.

# Property detail cleanup

- [x] Verify removal of the rental recommendations across all six property pages in both languages. [Standalone release PR #43](https://github.com/huzshk0707/oaktown-rentals-website/pull/43)
- [ ] Review the private read-only D1 export and Access hostname coverage before CMS cutover. [Draft PR #39](https://github.com/huzshk0707/oaktown-rentals-website/pull/39)

# Gallery marketing order

- [x] Review and arrange the five published galleries and remove the bilingual Troutwood note. [Order and rename map](docs/oaktown-photography/README.md#marketing-gallery-order)
- [ ] Apply the Drive filenames once authenticated folder access is available.

# Final property photography

- [x] Reconcile all 104 approved Drive files, integrate the 64 cleared rental images and match the existing Afterglow hero and derivatives. [Provenance and preview evidence](docs/oaktown-photography/README.md)
- [x] Verify gallery order, hashes, lazy loading, mobile and bilingual rendering. [Photography release PR #40](https://github.com/huzshk0707/oaktown-rentals-website/pull/40)
- [x] Record the owner’s Oaktown listing-source confirmation and publication direction. Integrate Smallboat 14–17 and Troutwood 01–35 in exact approved order and distinguish historical photography in both languages. [PR #41](https://github.com/huzshk0707/oaktown-rentals-website/pull/41)

# Final publication decision

- [x] Replace unconfirmed dates and terms with inquiry copy. Keep unverified new photos outside the deployable gallery. [Content decisions](docs/oaktown-signature/release/CONTENT-RESOLUTION.md)
- [x] Owner confirmed the enhanced Afterglow hero and authorized publication. [Approval checklist](docs/oaktown-signature/release/OWNER-APPROVAL.md)
- [x] Ravi verified the approved candidate for release. See [PR #29](https://github.com/huzshk0707/oaktown-rentals-website/pull/29) for the merge, production verification and rollback checkpoint.

# Phase 4B step 2 — Universal public navigation

[Current consolidation and publication decision](docs/oaktown-signature/release/README.md). The six Smallboat draft replacements are now included. Their public rights and condition checks supersede the older draft hold below.

## Remaining release and design work

| Owner | Work |
| --- | --- |
| Felix Junior with the owner | Maintain approved Drive sources and current-condition records for future photography updates. |
| Felix | Finish lower property detail sections. Redesign the dedicated Lobster Nirvana experience. |
| Felix | Add the premium bilingual homepage FAQ in [issue #36](https://github.com/huzshk0707/oaktown-rentals-website/issues/36). Review existing FAQ, Community and Contact pages. |
| Felix | Complete website-wide micro-interaction polish after the page work. |
| Ravi | Rehearse CMS migration on isolated staging. Production currently serves the file catalogue. |
| Booking team and owner | Complete isolated booking staging acceptance under [issue #37](https://github.com/huzshk0707/oaktown-rentals-website/issues/37). |
| Ravi and owner | Complete final content, accessibility and performance review and resolve the publication holds. |


- [x] Resume Felix’s published Step 2 runtime at `4fd38e9` on [draft PR #35](https://github.com/huzshk0707/oaktown-rentals-website/pull/35), stacked on #34.
- [x] Verify shared navigation, all six property openings, Back/Forward preferences and 68 ordered photo selections in local and hosted Chromium.
- [x] Record all 14 desktop and mobile routes, before/after vacation navigation, the journey video, regression results and hosted isolation. [Step 2 review](docs/oaktown-signature/phase4b-navigation/README.md).
- [x] Smoke-test the independent #32 feature alongside the property stack in a disposable tree.
- [ ] Review Step 2 evidence and obtain explicit authorization before integrating drafts #33, #34, #35 and #32. Existing photo holds stay active.

# Phase 4B step 1 — Opening and gallery

- [x] Refine the opening and manual fullscreen viewer from approved Phase 4A. [Photo evidence and checks](docs/oaktown-signature/phase4b-opening/README.md).
- [ ] Owner reviews draft #34 before directing further work.

# Phase 4A — Property consistency

- [x] Audit homepage versus Colonial, align shared property styling and directional header, and verify all six routes. [Draft review evidence](docs/oaktown-signature/phase4a/README.md).
- [ ] Owner reviews draft #33 and directs Phase 4B.

# Homepage Lobster Nirvana refinement

- [x] Refine the vacation promotion on an isolated branch and verify the [hosted screenshots and checks](docs/oaktown-signature/vacation-feature/README.md).
- [ ] Owner reviews draft PR #32 before integration.

# Phase 3 — Homepage Completion / FELIX

- [x] Verify approved Phase 2E merge and the shared preview at `4f5c3ea`. Open isolated [draft PR #31](https://github.com/huzshk0707/oaktown-rentals-website/pull/31) targeting integration.
- [x] Make Louisville a standalone desktop viewport with approved copy and existing credited photography. Place the three-step journey and compact Lobster Nirvana below it.
- [x] Reproduce Chromium automatic darkening and preserve the light palette. Record the actual phone and Safari limitations.
- [x] Prepare three original Louisville photo options with commercial-use, no mandatory attribution, source records and desktop/mobile captures.
- [x] Pass relevant regressions and verify the hosted feature preview. Save [before and after, walkthrough, licenses and exact test results](docs/oaktown-signature/phase3/README.md).
- [x] Owner approved the Phase 3 layout and selected Option A. Promote the exact approved photo, remove the previous photo and credit together, and verify the lighter Louisville overlay.
- [x] Save [final desktop/mobile captures, contrast measurements, regressions and hosted verification](docs/oaktown-signature/phase3/final/README.md).
- [x] Owner approved final `1b75145` and authorized FELIX to integrate PR #31 into draft #29.
- [x] Lock the major homepage design after verifying the combined preview, six properties, 38 imported photo hashes and all 68 gallery selections. [Combined tests and verification](docs/oaktown-signature/integration/phase3/README.md).
- [ ] Await owner design instructions for the individual property detail redesign. Start with [115 Colonial Drive](https://integration-oaktown-signature-oaktown.rentals10.workers.dev/#home/115-colonial-drive) as the reference design for all six properties.

# Phase 2E — Seamless Sky Header

- [x] Ravi claimed `ravi/seamless-sky-header` on integration `c4a789b` and opened [draft PR #30](https://github.com/huzshk0707/oaktown-rentals-website/pull/30).
- [x] Attempt direct shared preview verification and capture exact local baseline.
- [x] Implement transparent original-mark header, dynamic catalogue disclosures, bilingual hero actions and an ivory post-hero state.
- [x] Pass dedicated, existing and real-photo regressions and save the [rendered comparison and recording](docs/oaktown-signature/phase2e/README.md).
- [ ] Direct hosted baseline and feature asset/isolation verification. Workspace grants did not complete.
- [x] Owner accepted the Phase 2E composition, wordmark, typography and cinematic hero.
- [x] Make Lobster Nirvana a direct link and finish rounded hero actions and staggered menu entries.
- [x] Reconcile Smallboat against all 17 approved Drive files. Eleven match the draft byte-for-byte. Six specific variants still need correction. See [the slot audit](docs/oaktown-signature/phase2e/final/SMALLBOAT-PHOTOGRAPHY.md).
- [x] Pass the 27 dedicated checks and catalogue, browser, accessibility and admin checks. Save the [final captures and transcripts](docs/oaktown-signature/phase2e/final/README.md).
- [x] Owner approved the final Phase 2E design and authorized integration at `f5a2476`. PR #30 was merged into the shared branch at `48a32cd`. PR #29 remains draft.
- [x] Pass the combined Phase 2E regressions, confirm the merge preview deployed, and [record evidence](docs/oaktown-signature/integration/README.md#phase-2e-integration-and-phase-3-handoff) for Felix. Direct hosted verification stays open below.

## Photography and content backlog

| Property or system | Next task |
| --- | --- |
| Colonial Drive | Final visual review of the 19 imported approved photos. |
| Smallboat Court | Resolve 03 tile/grout, 12 floor/equipment, 14 exterior/attribution, 15 cabinets/fixtures/attribution, 16 cabinet wall/floor and 17 carpet/current condition. Keep the current slot mapping. |
| Madison | Review the 15 current images for source quality, order and warranted enhancement. |
| Cherokee #8 | Review all nine current photos, including the lead crop. |
| Sloemer Avenue | Review presentation of eight original imports. Confirm rent, deposit and availability. |
| Troutwood Court | Obtain a genuine exterior and confirm timing, renovated specifications and other unverified facts. |
| Afterglow Drive | Obtain architectural accuracy acceptance before release. |
| Listings and hosting | Verify property-specific Zillow URLs and rehearse any separately authorized file/CMS migration on staging. |

Use each property's latest owner-approved Google Drive folder to source updates. Check current property accuracy, reuse rights and attribution before copying the approved bytes. Leave review-only variants out of the catalogue.

# Shared Signature integration — Ravi

- [x] Recover available checkpoints and preserve source branches and worktrees.
- [x] Open combined [draft PR #29](https://github.com/huzshk0707/oaktown-rentals-website/pull/29) with #26, #27 and #28.
- [x] Preserve six file records, 38 reviewed imports, media/fact holds and booking isolation.
- [x] Save [Bethune motion study](docs/oaktown-signature/BETHUNE-MOTION-STUDY.md) and [inventory compatibility review](docs/oaktown-signature/integration/README.md).
- [x] Verify six routes, 68 genuine photo selections, 38 local asset hashes and EN/ES browser accessibility.
- [x] Run current browser, bilingual, accessibility, admin, CMS, gallery and Mint Mojo regressions.
- [x] Confirm Cloudflare build and integration preview deployment in PR #29.
- [x] FELIX verified shared root HTML, 49 served hashes and preview isolation at `4f5c3ea`. [Hosted evidence](docs/oaktown-signature/phase3/shared-preview.json).
- [x] Felix integrated the owner-approved Phase 3 design from #31. See [the locked design and next phase](docs/oaktown-signature/ROADMAP.md#phase-3--homepage-completion).
- [ ] Felix Junior: resolve confirmed pricing, availability, Troutwood exterior and held photo evidence in isolated branches targeting integration.
- [ ] Owner: review combined draft, property/fact holds and Afterglow architectural accuracy before any launch decision.

# Phase 2C — approved Option B Boutique Luxury

- [x] Record exact approved Option B reference and design decisions; retain prior phase evidence.
- [x] Implement 38vw Boutique cards and scene-two bilingual copy; preserve gallery and hero behavior.
- [x] Refine scoped feedback/photo controls/shared-image transitions with accessible reduced-motion fallbacks.
- [x] Capture desktop/tablet/mobile EN/ES, all/one/two results, scene two and short interaction recording.
- [x] Run regressions and save [actual Boutique screenshots/recording/comparison](docs/oaktown-signature/phase2c/README.md).
- [x] Complete final hosted crossfade verification (60 photos/ordered detail selections, 4 catalogue mappings, 7 asset hashes); release review handoff.
- [ ] Owner/ChatGPT visual acceptance of Phase 2C; keep PR #26 draft.

# Phase 2B preparation — photography verified / editorial review pending

- [x] Recover Ravi 877d196 and claim continuation as FELIX.
- [x] Resolve environment/browser access and verify hosted deployment/runtime hashes.
- [x] Verify 60 original photos, source-page assignments/order, natural dimensions, gallery selections and visual quality.
- [x] Capture desktop/mobile/EN/ES boundaries, one/two-result states, four detail galleries and interaction recording.
- [x] Prepare [reversible editorial proposal](docs/oaktown-signature/phase2b/EDITORIAL-PROPOSAL.md) without changing deployed card styling or cinematic hero.
- [x] Run gallery/filter/browsing/language/motion/accessibility/CMS/admin regressions and publish durable handoff.
- [x] Owner approved Option B — Boutique Luxury for Phase 2C. Source-resolution/crop acceptance remains a visual follow-up.

# Phase 2A — Property Collection Engineering Foundation

- [x] Audit every current file-catalogue property and CMS-supported fields: [field report](docs/oaktown-signature/phase2a/FIELDS.md).
- [x] Audit exact photo/unit mapping and migration prerequisites: [photo report](docs/oaktown-signature/phase2a/PHOTOGRAPHY.md). Hosted photo loading remains blocked/unverified.
- [x] Extract reusable card rendering/formatting; five component tests and four actual before/after copy/geometry comparisons passed.
- [x] Implement approved single-row gallery: full-width introduction, no View All Homes or grid toggle, fixed generous gallery proportions, conditional arrows, edge movement, keyboard/touch/manual scroll, filter reset and reduced-motion behavior. Final card styling awaits approved mockup.
- [x] Verify search, bilingual, galleries, accessibility, Phase 1B motion and admin/CMS compatibility. [Phase 2A evidence](docs/oaktown-signature/phase2a/README.md). Twelve axe scans have no confirmed violations; CDN photo acceptance remains open.
- [x] Publish reports, tests, checkpoints and bounded NEXT STEP. Ravi released Phase 2A ownership; [evidence and blockers](docs/oaktown-signature/phase2a/README.md).
- [x] FELIX verified the hosted preview, all 60 originals, source mapping/order and loaded-photo evidence. See [Phase 2B review](docs/oaktown-signature/phase2b/README.md).
- [x] Owner/ChatGPT approved Option B; Phase 2C implementation explicitly authorized.

# Phase 1B — approved continuous scroll hero

- [x] Verify remote checkpoint, preserve older local work and claim as FELIX.
- [x] Inspect enhanced Afterglow, genuine original and approved three-scene reference.
- [x] Implement one-image camera movement, three text scenes and immediate navigation shortcuts.
- [x] Verify desktop/mobile/Spanish/reduced motion and existing regression suites.
- [x] Capture each scene, search transition and forward/reverse recording.
- [x] Publish review checkpoint, preview evidence and release claim for approval.

# Previous checkpoint — Ravi / Phase 1 visual acceptance

See the [approved 12-phase Oaktown Signature roadmap](docs/oaktown-signature/ROADMAP.md). Phase 1B supersedes the static hero behavior. Engineering and evidence are complete; visual and enhanced-photo architectural acceptance remain pending. Future phases await specific approval.

Owner explicitly reassigned continuation to Ravi. Preserve the existing implementation below; the exact hero reference supersedes prior opening mockups. Document the 12-phase master roadmap, refine only navigation/full-screen hero, then complete affected regressions and durable screenshot review. PR #26 stays draft; future phases require separate authorization.

# WEB-SIGNATURE — approved homepage redesign

- [x] 1. Audit, inspect approved assets, capture baseline and define design system.
- [x] 2. Build navigation and authentic Afterglow hero with Colonial secondary image.
- [x] 3. Implement combined neighborhood, bedroom and bathroom search and property collection.
- [x] 4. Build Louisville story and Lobster Nirvana features.
- [x] 5. Build rental journey and footer with verified links.
- [x] 6. Refine mobile, tablet, EN/ES and reduced-motion interactions. Ravi Phase 1 regression checks passed.
- [ ] 7. Visual acceptance: local regressions and exact-reference browser comparisons completed in [review evidence](docs/oaktown-signature/README.md). Owner acceptance and real CDN collection/gallery verification remain pending; keep PR #26 draft.
- [ ] Follow-up after separate approval is migration from file catalogue to verified published CMS inventory.
- [x] Owner confirmed Afterglow ownership/management and original photograph reuse authorization.
- [ ] Approve enhanced-photo architectural accuracy and Phase 1B visual acceptance before separate production authorization.

# Tasks — Oaktown Rentals Website

Prioritized from main code, README launch checklist and current PRs on 2026-11-16.
No open GitHub issues were returned at this inspection. Product priorities are
provisional; do not guess facts or treat this list as publication permission.

### Public design draft

- [x] WEB-HERO: Implement and test the Bethune-inspired hero, buttons and timed property galleries. [PR #23](https://github.com/huzshk0707/oaktown-rentals-website/pull/23) awaits visual review.

## Current listing refresh

- [x] Verify the four Squarespace galleries, replace #6 with Madison, rename the vacation property and check its Airbnb destination in EN/ES. See [PR #24](https://github.com/huzshk0707/oaktown-rentals-website/pull/24).
- [ ] Following review, publish the site update and apply the rehearsed CMS content changes with an authorized session.

## P0 — reliable shared continuation

- [x] **WEB-HANDOFF:** Shared protocol, account starts and PR template completed;
  links and existing syntax/CMS checks validated. This completed checkpoint
  installs them on main and releases ravi's claim. Branch `ravi/shared-handoff`;
  [setup PR #21](https://github.com/huzshk0707/oaktown-rentals-website/pull/21).

## Team priority confirmed by the owner

Review Ops Focus Board #70–#73 first; use
[Ops TASKS](https://github.com/huzshk0707/Oaktown-ops/blob/main/TASKS.md) to claim
one small review step. This is review priority, not feature merge/deploy approval.
Website tasks below remain available for separately assigned parallel work.

## Current owner-authorized website task

- [ ] **WEB-ADMIN-EDITOR:** Implement and merge the approved admin improvement review on `feat/leslie-admin-editor`; implementation complete and claim released by Codex at 2026-11-16 06:15 UTC. [PR #22](https://github.com/huzshk0707/oaktown-rentals-website/pull/22) is authoritative for final merge/deployment status; do not replay if merged. See branch HANDOFF for the exact next action.
  - [x] 1. Live/draft display, five editor sections, private public-page preview.
  - [x] 2. Per-file retries, main-photo choice, readiness and publishing review.
  - [x] 3. Complete regression tests and desktop/mobile visual/accessibility review.
  - [ ] 4. Commit evidence, mark PR ready, merge this task and verify the existing deployment.

## P1 — verified content and access before launch

- [ ] **WEB-CONTENT:** Obtain current rent/availability and approved deposit,
  screening/pet policies from the owner/source. Resolve stale Smallboat timing
  and Cherokee marketing status. Keep preview/noindex restrictions in place.
- [ ] **WEB-ADMIN-ACCEPTANCE:** Complete actual authorized email-code sign-in and
  draft/upload/preview/publish-isolation acceptance using owner-approved test
  data. Local fixtures do not prove production Access sign-in. See
  [admin setup](docs/admin-setup.md); do not change allowlists or production data
  merely to run an automated test.
- [ ] **WEB-PHOTOS:** Collect verified original property/unit photos, retain exact
  unit mapping and rights, and plan migration off Squarespace CDN before that
  service is canceled. Never substitute another unit's images.

## P2 — existing PRs and bounded operational improvements

- [ ] **WEB-MOTION-REVIEW:** Evaluate draft
  [#10](https://github.com/huzshk0707/oaktown-rentals-website/pull/10),
  `design/refined-photo-motion` at `9a1b568`, against latest main. It predates
  merged visual refinements; identify retained ideas or superseded changes before
  any integration. Do not replay its older layout over current main or merge it
  without a task-specific instruction.
- [ ] **WEB-VIDEO:** Continue draft
  [#7](https://github.com/huzshk0707/oaktown-rentals-website/pull/7),
  `marketing/115-colonial-video` at `c07c58a`. Storyboard/source manifest/render
  script already exist. Obtain/review original photos, confirm format, assign
  scenes, render the complete video and review it. The smoke video is not a
  property video; no guessed rent/availability or automatic posting.
- [ ] **WEB-BROWSER-ACCEPTANCE:** Check native Safari/Firefox and uncached image
  performance with real CDN access; verify image crops, bilingual copy, keyboard
  behavior and image-backed contrast. Keep reduced motion and current galleries.
- [ ] **WEB-MEDIA-RETENTION:** Decide private orphan-upload cleanup, retention,
  backup/restore and usage monitoring for R2 alongside D1 recovery. Do not delete
  unreferenced photos without an approved retention/recovery policy.
- [ ] **WEB-AUDIT-UI:** Scope an admin history browser over existing activity
  evidence, without replacing the current authorization or property model.

## Already completed — do not restart

- [x] Main through [#20](https://github.com/huzshk0707/oaktown-rentals-website/pull/20)
  (`bb5d9ce`): original logo, single Louisville city image, desktop property
  slideshow, lighter hero tint and full city-photo story background.
- [x] Private Access-protected CMS, draft/publish separation, local security and
  browser tests, photo drag/drop ordering, bilingual public website and Mint Mojo.
- [x] PR #7's resumable video scaffolding and PR #10's review implementation are
  preserved on their existing branches. Neither is a merged/approved deliverable.

See [HANDOFF.md](HANDOFF.md), [README launch checklist](README.md) and
[latest visual review](docs/photo-backgrounds/README.md). Claim a small task before
editing; keep active owner/branch/PR and exact next action in its handoff and PR.
