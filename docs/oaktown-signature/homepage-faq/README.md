# Homepage FAQ visual review

Felix implemented issue #36 in draft PR #44 from `a21fc24`, including the live property-page cleanup. The verified FAQ runtime is `469badcbbfbe6728fc504d440fa53a9d9ee42dd2`. Open the preview and scroll below Lobster Nirvana. [Cloudflare preview](https://felix-homepage-faq-oaktown.rentals10.workers.dev/) · [Draft PR #44](https://github.com/huzshk0707/oaktown-rentals-website/pull/44) · [Issue #36](https://github.com/huzshk0707/oaktown-rentals-website/issues/36)

## Browser captures

| View | Evidence |
| --- | --- |
| 1440 px desktop, English, collapsed | [Screenshot](desktop-faq.jpg) |
| 768 px tablet, Spanish, collapsed | [Screenshot](tablet-faq-es.jpg) |
| 390 px mobile, English, expanded | [Screenshot](mobile-faq-en.jpg) |
| 390 px mobile, Spanish, expanded | [Screenshot](mobile-faq-es.jpg) |
| Desktop accordion opening, switching and closing | [4.72-second recording](faq-interaction.mp4) |

The screenshots and recording come from Chromium on the Cloudflare preview. Five questions use the existing answers for showing requests, applications, screening requirements, pets and application timing. The link opens the dedicated FAQ page. The panels start collapsed and use native disclosure focus and keyboard behavior. The system motion setting and the site's motion toggle both apply to expansion and the icon.

## Verification

- `node tests/homepage-faq.cjs` passed on the Cloudflare preview in English and Spanish at 320, 390, 768 and 1440 px. Keyboard, touch, link and Back navigation, one open item, plus-to-minus and animated expansion/collapse were exercised. No violations were reported in 16 FAQ axe scans, covering open and closed states. [FAQ report](faq-browser.json)
- `node tests/verify-integration.cjs` passed on local and hosted builds, verifying six listings, the 103 approved full-size images and 103 thumbnail hashes, gallery order, the property-detail cleanup and file mode on the preview. [Hosted integration report](integration.json)
- `node tests/universal-nav.cjs` passed on the preview across 14 routes and two viewports, including keyboard and mobile menus. `npm run check`, `npm test` and local Chromium `browser`, `signature`, `design`, `motion`, `gallery-playback` and `mint-mojo` passed.
- Live production returned file mode and served the existing main runtime. CMS and booking remain separate in drafts #39 and #38.

For a repeatable local recording, run the FAQ test with `OAKTOWN_FAQ_EVIDENCE` set to an output directory and `OAKTOWN_FAQ_RECORD=1`. Playwright's FFmpeg is required for recording. Set `OAKTOWN_AXE_PATH` to the local `axe.min.js` for the accessibility checks. The recording above is an MP4 export of the captured browser session.

**Next step** Visually review the FAQ on the Cloudflare preview below Lobster Nirvana and approve the layout in issue #36.
