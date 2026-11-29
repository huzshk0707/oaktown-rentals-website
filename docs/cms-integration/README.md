# CMS integration and admin acceptance

Ravi started [draft PR #39](https://github.com/huzshk0707/oaktown-rentals-website/pull/39) from the production Signature release at `2d1efaf9e57d11b0b1e6ac3eadaf21db2377afad`. The public catalogue endpoint returned `{"mode":"file"}`, and served `index.html` and `data.js` matched that release byte-for-byte. The production Worker configuration still selects file mode.

## Inventory and reconciliation

The table compares the live approved file catalogue with the repository’s historical CMS seed fixture. This is the recorded four-listing baseline, not a fresh database export. Wrangler reported no authenticated Cloudflare session, so the current D1 row values, staff edits, private drafts and object inventory remain unobserved. The offline planner uses a fresh authorized export for the actual reconciliation. [Historical seed fixture](../../tests/fixtures/cms-inventory.json) · [Planner](../../scripts/reconcile-cms.mjs)

| Address and public slug | Live rent / deposit | Live availability | Live photos | Historical seed and rehearsal action |
| --- | --- | --- | --- | --- |
| 115 Colonial Drive · `115-colonial-drive` | $1,699 / $1,699 | Confirm by inquiry | 19 | Same terms, 19 seed photos. Replace reviewed snapshot and retain exact approved local gallery. |
| 4005 Smallboat Ct · `4005-smallboat-ct` | $1,525 / $1,525 | Confirm by inquiry | 11 | Same terms, 17 seed photos. Use the 11 approved photos in live order. |
| 1106 Cherokee Rd #8 · `1106-cherokee-rd-unit-8` | $950 / $950 | Confirm by inquiry | 9 | Same terms, nine seed photos. Use the exact approved files in live order. |
| 1824 W Madison · `1824-w-madison` | Both by inquiry | Confirm by inquiry | 15 | Seed says $1,100 / $1,100 and coming soon. Use the live inquiry terms and existing live gallery. |
| 208 Sloemer Ave · `208-sloemer-ave` | Both by inquiry | Confirm by inquiry | 0 | Absent from the seed. Create with verified 3 beds, 2 baths and approximately 1,400 sq ft. |
| 8008 Troutwood Ct · `8008-troutwood-ct` | Hidden | Coming soon, contact for updates | 0 | Absent from the seed. Create as contact-only with blank rent, deposit, beds and baths. |

The candidate reads the six live entries in order and preserves the addresses, neighborhoods, English and Spanish descriptions, features, rental terms, original listing links and gallery URLs. The public renderer generates the verified property-specific SMS destinations and uses the existing canonical application URL. Troutwood uses the update inquiry and hides application actions. The 54 selections include 39 exact repository files and 15 existing Madison CDN URLs. The 14 held Smallboat and Sloemer files remain excluded. Existing file photos keep the renderer’s localized default alternative text until staff add a caption. Newly uploaded R2 photos require captions, remain tied to their listing and stay private until published.

The original `INSERT OR IGNORE` seed is unsuitable for reconciliation. The planner compares each existing row with the candidate. A differing row requires approval of its exact fingerprint. It retains row IDs and creation timestamps, increments the version of each updated row, preserves an existing distinct draft byte-for-byte, and protects unrelated archived and draft rows. Additional published rows block the cutover plan. One atomic statement checks the entire export immediately before writing and returns zero rows if it is stale. The importer stores explicit public order without a schema migration. A genuine private draft should be reviewed against the new published snapshot before Leslie publishes it.

## Admin authentication

Anonymous GETs to `https://oaktownrentals.com/admin/` and `/api/admin/properties` returned Worker HTTP 401 without an Access sign-in redirect. This confirms the Worker denies unauthenticated traffic. It is consistent with the custom hostname/path not receiving an Access app session. The older admin setup guide records an Access app for the workers.dev hostname. This workspace could not reach that hostname through its proxy, and the environment access confirmation expired. Current Access dashboard paths and any real staff sign-in remain unverified. [Existing setup guide](../admin-setup.md)

For an approved future configuration change, first inspect the existing self-hosted Access application and its audience. Add the custom hostname’s `/admin` and `/api/admin` routes with exact and descendant coverage to the same application, retaining the existing workers.dev entries and the same approved accounts and email-code policy. Check any more-specific conflicting route before saving. Using the same application keeps the audience expected by the Worker. Keep the signed JWT checks for issuer, audience, expiration, app token, and approved email. The CMS code also retains version checks, same-origin writes and private media ownership enforcement. Public routes stay outside the Access application.

After separately approved Access changes, an anonymous browser visit to the custom admin URL should redirect to the expected Access team. Leslie should open the private portal with her approved email and enter the code herself. Verify the admin collection and same-origin session request. Use a logged-out window to check that the admin routes and private media still require authorization, and confirm the public catalogue stays reachable. This is a sign-in acceptance check. The publishing rehearsal uses disposable data.

## Acceptance and production boundary

The draft’s compatibility code leaves the production configuration in file mode. The admin displays the active source and labels a published snapshot as “Published in CMS” while the public site reads the file. Backend compatibility and workflow evidence use the existing disposable test harness and a local Wrangler D1 rehearsal. Production migration requires a fresh authorized export, inventory reconciliation, backup review, staff sign-in and explicit cutover approval. [Production procedure and rollback](PRODUCTION.md)

## Verification and evidence

- `npm run check` and `npm test` passed on Node 24. The 13 tests cover JWT enforcement, same-origin writes, private media and draft isolation, six-listing reconciliation, preserved private and archived rows, stale-export rejection and idempotent retry.
- `npm run test:cms-acceptance` ran against the real Worker routes with disposable SQLite and an in-memory photo bucket. Chromium compared 1440px English and 390px Spanish collection and detail views in both modes. All 54 photos loaded in order, with 39 exact local image hashes and matching localized gallery alternative text. The source switch preserved listing text, price and availability, showing and apply actions and the photo-pending states.
- The acceptance workflow added a test property, uploaded and reordered two photos, selected the primary photo, previewed it, published, edited rent, deposit and availability, and saved the edits privately before publishing them. Archiving removed the public record and its photos. Republishing restored the result. No staff account or production records were used.
- Local Wrangler applied the same guarded statement to isolated D1. Six rows were written once, and retry wrote zero. [Local D1 result](evidence/local-d1.json)
- The existing admin, photo ordering, browser, design, Signature, collection, gallery, browsing, audit, refinement, shared-header and Mint Mojo suites passed. The live file-mode audit checked six routes, 54 selections and 39 photo hashes. [Regression transcripts](evidence/regressions.txt) · [Live audit result](evidence/live-file-audit.json) · [Rehearsal result](evidence/result.json)

| Desktop | Mobile |
| --- | --- |
| [Six-listing admin collection](evidence/desktop-admin-six-listings.jpg) | [Reorder and set the primary photo](evidence/mobile-admin-reorder.jpg) |
| [Review saved private changes](evidence/desktop-review-private-changes.jpg) | [Private listing preview](evidence/mobile-private-preview.jpg) |
| [Published test listing](evidence/desktop-published-rehearsal.jpg) | |
