# Final property photography

## Marketing gallery order

PR #42 follows the completed release in [PR #41](https://github.com/huzshk0707/oaktown-rentals-website/pull/41). The photo IDs below refer to the originals listed in the source manifest. The public lists lead with the clearest selling features of each property and group lower-priority views toward the end.

| Property | Public order by original photo ID |
| --- | --- |
| 115 Colonial Drive | 01, 02, 04, 06, 08, 09, 11, 12, 13, 03, 05, 07, 10, 17, 18, 16, 19, 14, 15 |
| 4005 Smallboat Court | 14, 03, 08, 06, 05, 15, 04, 16, 01, 02, 07, 09, 10, 11, 17, 13, 12 |
| 1106 Cherokee Road #8 | 01, 05, 03, 06, 04, 02, 08, 07, 09 |
| 1824 W Madison | 01, 02, 05, 04, 06, 08, 10, 12, 03, 07, 09, 11, 13, 14, 15 |
| 208 Sloemer Avenue | 01, 02, 04, 03, 05, 07, 06, 08 |
| 8008 Troutwood Court | 01 through 35, existing order |

The source filenames and original IDs remain in the manifest. The [Drive rename map](marketing-order.csv) maps the five reviewed galleries to two-digit marketing prefixes and the exact published asset. Drive requires authenticated access to apply those names. Troutwood’s historical source record is retained here. Its public listing omits the English and Spanish source note.

## Full owner-approved collection at PR #41

The owner confirmed that the remaining photographs came from Oaktown’s own property listings and expressly directed publication of every approved photograph. PR #41 adds the four canonical Smallboat files and all 35 canonical Troutwood files. The authorization and property identification are owner-confirmed. Earlier provenance research recorded `©2015 Listing Broker` on the source versions of Smallboat 14 and 15. That source notice is retained here for attribution review. The Troutwood detail page identifies the gallery as historical listing photography in English and Spanish. Its availability, terms and contact-only behavior are preserved.

| Property | Published gallery |
| --- | ---: |
| 115 Colonial Drive | 19 |
| 4005 Smallboat Court | 17 |
| 1106 Cherokee Road #8 | 9 |
| 1824 W Madison | 15 |
| 208 Sloemer Avenue | 8 |
| 8008 Troutwood Court | 35 |
| 8216 Afterglow Drive | One homepage hero with four existing responsive derivatives |

Smallboat’s approved gallery sequence is 14, 01, 02, 03, 15, 04, 16, 05, 06, 07, 17, 08, 09, 10, 11, 12, 13. Troutwood starts with the exterior and follows numbered order from 01 to 35. The 103 full images total 18,848,021 bytes versus 82,827,911 bytes for their canonical sources. Lazy gallery thumbnails total 1,537,484 bytes. The 64 assets from PR #40 and the Afterglow derivatives were verified against their existing hashes. The imported images use WebP encoding and orientation correction only. [Current source and output manifest](manifest.json) · [Follow-up release PR #41](https://github.com/huzshk0707/oaktown-rentals-website/pull/41)

The hosted preview at runtime `c0f0b7bc15aa7a6de2a6c3dd8b4e7e302146a234` matched 223 response hashes. Chromium selected every gallery image in order and tested eight English and Spanish viewport combinations. The gallery, shared navigation and homepage suites reported zero violations across 72 axe scans. Browser captures show all six galleries on desktop and mobile. [Gallery screenshots](full-collection-evidence/gallery) · [Asset and browser report](full-collection-evidence/preview-verification.json) · [Mobile colors](full-collection-evidence/mobile-colors.json)

## Prior scoped release · PR #40

Ravi took over Felix Junior’s assignment on draft PR #40. The photo catalogue comes from the seven canonical subfolders under the corrected [Drive master](https://drive.google.com/drive/folders/16ZfNc-ln9QTVq85ILERxDO-a5xrRe9iM). All 104 numbered files were downloaded with authenticated Drive access, decoded and hashed. The separate vacation folder is outside this assignment. The owner confirmed the selected photos on their side. The release includes the cleared subset, with source rights and the limits of verification recorded here. [Owner verification record](https://github.com/huzshk0707/oaktown-rentals-website/pull/29#issuecomment-7248877557) · [Source and output manifest](manifest.json)

| Property | Approved | Release gallery | Source treatment |
| --- | ---: | ---: | --- |
| 115 Colonial Drive | 19 | 19 | The exact approved JPEG bytes match Git. The exterior remains first. |
| 4005 Smallboat Court | 17 | 13 | Keep the eleven exact approved images and add 03 and 12 from the canonical root. Published sequence is 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13. |
| 1106 Cherokee Road #8 | 9 | 9 | All nine files match Git, including the kitchen JPEG at 05 and original owner uploads at 07–09. |
| 1824 W Madison | 15 | 15 | Replace the external CDN references with copies encoded from the 15 approved PNGs. The approved source widths and heights range from 600 to 1,103 pixels. |
| 208 Sloemer Avenue | 8 | 8 | Use the approved originals in numbered order, with the exterior first. Preserve inquiry terms. |
| 8008 Troutwood Court | 35 | 0 | The historical gallery stays in Drive. The public listing keeps its photo-pending, contact-only presentation. |
| 8216 Afterglow Drive | 1 | Hero | The approved PNG matches the stored design source byte-for-byte. Retain all four responsive WebP derivatives at 480, 768, 1200 and 1672 pixels wide. |

## Publication decisions

- Smallboat 03 and 12 come from the latest owner-approved replacements of owner-supplied originals. The owner’s later confirmation covers the selected images. Earlier generated-detail observations remain in the [identity review](../oaktown-signature/phase2e/final/SMALLBOAT-PHOTOGRAPHY.md). The evidence supports owner-side verification.
- Smallboat 14 (front exterior) and 15 (kitchen sink) derive from source images carrying a 2015 broker notice. The approved edits omit that notice. Smallboat 16 (cabinet wall) and 17 (carpeted room) also derive from legacy images with unresolved reuse terms. Hold these four files until the rights holder grants reuse and specifies any attribution. Keep their original slot numbers in the manifest. The current release begins with 01 while 14 is held.
- Troutwood 01–35 derive from a historical 2015 broker listing or from generated variants of that collection. The owner confirmed the selected set. A rightsholder grant and any required attribution remain outstanding. There is no independent verification of current finishes or furnishings against those historical sources. Keep the 35 exact Drive IDs and file hashes for review. [Troutwood source record](https://github.com/huzshk0707/oaktown-rentals-website/pull/29#issuecomment-7248852928)
- Madison and Sloemer use the owner-approved canonical files. Madison's source files are distinct from the low-resolution 330 × 220 variants. Sloemer's seven MPO/JPEG files use the primary photograph displayed by browsers, with EXIF orientation applied before encoding. The canonical originals remain in Drive. [Madison approval](https://github.com/huzshk0707/oaktown-rentals-website/pull/29#issuecomment-7248223511) · [Sloemer approval](https://github.com/huzshk0707/oaktown-rentals-website/pull/29#issuecomment-7248293150)

## Optimization

The 64 cleared source photos total 20,246,966 bytes. The 64 full gallery assets total 10,463,091 bytes. Exact existing files are retained. New images use quality-90 WebP where it reduces size, with original composition, aspect ratio and orientation and no upscaling. The 64 lazy-loaded WebP thumbnails total 925,210 bytes and are bounded to 320 × 440 pixels. Property and fullscreen views resolve the full gallery assets. The homepage uses the existing lazy-loaded card leads and loads other images on interaction. No files for the 39 held approvals are included in published asset directories.

The previous catalogue’s 54 full gallery files totalled 17,081,337 bytes, including the measured Squarespace 1200w responses for Madison. The updated 64-file collection is 38.7% smaller in total. With all thumbnails included, the updated collection totals 11,388,301 bytes. These are catalogue totals. Chromium recorded four visible card lead requests on the initial 1440px homepage and zero gallery or thumbnail requests. [Baseline bytes](evidence/baseline-bytes.json) · [Browser request report](evidence/preview-verification.json)

## Hosted preview evidence

Chromium verified runtime `bf8472a36f80b56a64d2e695a6657c5bcf14b3ca` on the [Cloudflare branch preview](https://felix-junior-final-photography-integration-oaktown.rentals10.workers.dev/). All 145 checked responses matched the repository by SHA-256, including 64 full gallery assets, 64 thumbnails and four Afterglow derivatives. The gallery test opened all 64 photographs in order and verified responsive English and Spanish layouts. Local gallery playback tests covered fullscreen, controls and keyboard navigation. [Asset and gallery results](evidence/preview-verification.json)

| Listing | Desktop | Mobile |
| --- | --- | --- |
| Colonial | [Gallery](evidence/gallery/desktop-115-colonial-drive.jpg) | [Gallery](evidence/gallery/mobile-115-colonial-drive.jpg) |
| Smallboat | [Gallery](evidence/gallery/desktop-4005-smallboat-ct.jpg) | [Gallery](evidence/gallery/mobile-4005-smallboat-ct.jpg) |
| Cherokee #8 | [Gallery](evidence/gallery/desktop-1106-cherokee-rd-unit-8.jpg) | [Gallery](evidence/gallery/mobile-1106-cherokee-rd-unit-8.jpg) |
| Madison | [Gallery](evidence/gallery/desktop-1824-w-madison.jpg) | [Gallery](evidence/gallery/mobile-1824-w-madison.jpg) |
| Sloemer | [Gallery](evidence/gallery/desktop-208-sloemer-ave.jpg) | [Gallery](evidence/gallery/mobile-208-sloemer-ave.jpg) |
| Troutwood | [Photo-pending view](evidence/gallery/desktop-8008-troutwood-ct.jpg) | [Photo-pending view](evidence/gallery/mobile-8008-troutwood-ct.jpg) |

Desktop captures use English at 1440 × 1000. Mobile captures use Spanish at 390 × 844. Browser media emulation covered light, dark and forced-dark mobile color rendering. [Navigation](evidence/navigation-checks.json) · [Homepage accessibility](evidence/homepage-accessibility.json) · [Mobile colors](evidence/mobile-colors.json)

See [PR #40](https://github.com/huzshk0707/oaktown-rentals-website/pull/40) for exact regression results, the release commit and the post-merge production verification. The previous production checkpoint is `2d1efaf9e57d11b0b1e6ac3eadaf21db2377afad`.
