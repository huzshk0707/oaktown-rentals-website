# Publication content prepared for release

Madison and Sloemer use inquiry wording for current rental terms and availability in English and Spanish. Troutwood shows “Coming soon” and “Contact for Updates” and stays contact-only. The inferred January 2027 date has been removed.

| Property | Candidate gallery | Material held for follow-up |
| --- | --- | --- |
| Colonial Drive | 19 cleared images in existing order | None |
| Smallboat Court | 11 identity-reviewed, owner-approved images in existing relative order. Photo 01 leads. | 03, 12, 14, 15, 16 and 17. Felix Junior needs condition evidence for the edits and reuse or attribution terms for the broker-marked originals. |
| Cherokee #8 | Nine exact approved Drive files in order. Owner publication approval is recorded by Felix Junior. | None in this set. |
| Madison | 15 existing listing photos in existing order | None from this review |
| Sloemer Avenue | Existing photo-pending presentation, with the property and inquiry available | Eight original files pending publication provenance. |
| Troutwood Court | Existing photo-pending presentation and update inquiry | Genuine exterior can follow when supplied. |

The branch removes 14 photo files from the deployable asset tree and keeps the originals at checkpoint `6c6ff47fbe111bdbe1f5f4f5bfb10d06ec0927b5` and in Felix Junior’s branch. Restore individual source bytes and their catalogue entries after clearance. The surviving photos retain their bytes and relative order. The reduced galleries and inquiry wording resolve their earlier publication holds for this candidate. [Felix Junior coordination](https://github.com/huzshk0707/oaktown-rentals-website/pull/28) · [Owner approval checklist](OWNER-APPROVAL.md)

Cherokee uses the approved kitchen JPEG at slot 05 and the exact owner uploads at 07–09. All nine files were checked against the canonical Drive source and decoded. [Cherokee byte manifest](cherokee-media.json) · [Canonical Drive folder](https://drive.google.com/drive/folders/1zYHPqlRQUSF0YnuZFq6_lnjKIczKpa8I).

## Candidate verification

Cloudflare deployed tested runtime `b74984e`. Hosted Chromium verified 14 routes at desktop and phone widths, all six listings, 54 ordered gallery selections, 39 local rental photo hashes and 13 other runtime asset hashes. All 14 excluded asset URLs returned HTTP 404 on the candidate. The 72 axe scans reported zero confirmed violations. Mobile checks used emulated Chromium and verified the light, dark and forced-dark color settings. Syntax, 11 unit and CMS tests, and the browser, Signature, motion, audit and disposable admin checks passed. [Test results and mobile measurements](final-content-checks).

Production returned HTTP 200 and its homepage matched main at `be37dba83e21667d1b5291888153f8d5afaaa823`. Production still serves file mode. The owner confirmed the enhanced Afterglow hero and authorized merging PR #29. Production deployment and rollback are tracked in [PR #29](https://github.com/huzshk0707/oaktown-rentals-website/pull/29).
