# Final property photography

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
