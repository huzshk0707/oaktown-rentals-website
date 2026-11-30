# CMS integration and admin acceptance

Draft [PR #39](https://github.com/huzshk0707/oaktown-rentals-website/pull/39) is based on production `0a959ea60b17e41e61aad91453b4406c1570fbd6`, including PRs #40–#42. The live catalogue API returned `{"mode":"file"}` and `data.js` matched that commit at SHA-256 `936e8c6f4093f2d2c7b6c941561a28f509bbc055e0f0c755eed2dd0655cceb38`. The rental detail page cleanup is an independent commit, `64c36a457eaef9cbfe314539f2830729a1d403ff`, with a patch that applies to main on its own.

## Inventory and reconciliation

The table compares current public content with the historical four-listing fixture. Current D1 rows, staff edits, private drafts, and object inventory require a fresh authorized production export. [Historical seed fixture](../../tests/fixtures/cms-inventory.json) · [Offline planner](../../scripts/reconcile-cms.mjs)

| Property | Public rent and deposit | Public availability | Photos | Historical fixture comparison |
| --- | --- | --- | ---: | --- |
| 115 Colonial Drive | $1,699 each | Confirm by inquiry | 19 | Reconcile the local photos and approved order. |
| 4005 Smallboat Ct | $1,525 each | Confirm by inquiry | 17 | Reconcile the local photos and approved order. |
| 1106 Cherokee Rd #8 | $950 each | Confirm by inquiry | 9 | Reconcile the local photos and approved order. |
| 1824 W Madison | Both by inquiry | Confirm by inquiry | 15 | Supersede the $1,100 amounts and Coming Soon fixture status with the current inquiry terms and local gallery. |
| 208 Sloemer Ave | Both by inquiry | Confirm by inquiry | 8 | Add the published listing with the verified 3 beds, 2 baths, approximately 1,400 sq ft and approved gallery. |
| 8008 Troutwood Ct | Hidden | Coming Soon, contact for updates | 35 | Add the contact-only listing with blank rent, deposit, beds and baths and the approved gallery. |

The candidate retains the six ordered slugs, addresses, English and Spanish descriptions, features, rental terms, and approved source links. The renderer produces the same SMS inquiries and application links in both modes. The planner records the SHA-256 digests of the 103 full-size photos and 103 thumbnails. Both modes use the same URL-keyed thumbnail mapping, and the Smallboat photo note follows the listing slug. The approved Troutwood copy and photo order come from PR #42. [Approved gallery order](../oaktown-photography/README.md#marketing-gallery-order)

The planner requires approval for the fingerprint of each conflicting row. It preserves row IDs and creation times and retains existing distinct private drafts byte-for-byte. Extra published rows require separate review. One atomic statement checks the complete property snapshot immediately before applying the reviewed changes. A stale snapshot writes zero rows. The short [production runbook](PRODUCTION.md) describes the operator review and rollback.

## Gallery capacity and admin acceptance

The old 20-photo limit applied to upload queuing, saved and published snapshots, and the private preview. The Worker now provides a 40-photo limit to both authenticated admin views. The 8 MB photo size limit, file-signature checks, caption requirements and property ownership checks remain in use. The staging workflow retained and republished all 35 approved Troutwood photos in order, saved and previewed a 36-photo private draft, and rejected a 41-photo queue and a 41-photo API save. [Current browser workflow](evidence/refresh/result.json)

The custom hostname returned Worker HTTP 401 without an Access sign-in redirect for both `/admin/` and `/api/admin/properties`. Verify the existing self-hosted Access application’s hostname and path coverage and its configured audience. For separately approved changes, preserve the existing policy, accounts and audience when adding exact and descendant coverage for both custom-domain routes. Leslie enters her code herself and verifies the session and property list. [Admin setup](../admin-setup.md) · [Production runbook](PRODUCTION.md)

## Verification and evidence

- Node 24 syntax and 13 regression tests passed, including JWT enforcement, same-origin writes, version checks, private media, draft isolation and the atomic reconciliation guard.
- `npm run test:cms-acceptance` exercised the real Worker routes with a disposable SQLite database and an in-memory photo bucket. English and Spanish matched in file and database mode on desktop at 1440px and mobile at 390px. All 103 ordered photo selections, 103 full-image hashes and 103 thumbnail hashes matched. The isolated admin workflow exercised creation, private upload, reordering, preview, publication, rent and availability changes, archive and republish. [Browser rehearsal](evidence/refresh/result.json)
- Local Wrangler D1 used a generated database ID. The 54,067-byte guarded statement wrote six rows. Retry wrote zero, and the staged Smallboat private draft matched byte-for-byte. [Local D1 result](evidence/refresh/local-d1.json)
- Chromium verified removal of the recommendation heading, cards and space. The amenities lead into the existing contact section and footer, and the back link returns to Our Homes on all six routes in both languages. Tests covered widths of 320px, 390px, 768px and 1440px. [Property page results](evidence/refresh/property-pages.json)

| Desktop | Mobile |
| --- | --- |
| [Six-listing admin collection](evidence/refresh/desktop-admin-six-listings.jpg) | [Reorder and set the primary photo](evidence/refresh/mobile-admin-reorder.jpg) |
| [Troutwood 35-photo editor](evidence/refresh/desktop-troutwood-photo-editor.jpg) | [Private listing preview](evidence/refresh/mobile-private-preview.jpg) |
| [Review saved private changes](evidence/refresh/desktop-review-private-changes.jpg) | |

The public and admin regression suites passed, including the active photo-order failure recovery, hero motion, navigation and the public Lobster Nirvana page. [Regression results](evidence/refresh/regressions.txt) · [Desktop page ending](evidence/refresh/desktop-property-closing.jpg) · [Mobile page ending](evidence/refresh/mobile-property-closing.jpg)

The original rehearsal remains available as [historical evidence](evidence). Production acceptance starts with a fresh private read-only D1 export. [Production runbook](PRODUCTION.md)
