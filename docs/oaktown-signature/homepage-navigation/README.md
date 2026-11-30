# Homepage navigation review

Compare the desktop opening at the same viewport size. The first image comes from the live homepage on November 30, 2026. The second comes from the local Chromium build of `8a665fa`. The new header sits inside the photograph with a forest-green background, an ivory wordmark and serif navigation links.

![Current and proposed navigation on the same photograph](comparison.webp)

| Browser capture | Viewport |
| --- | --- |
| [Homepage](desktop.webp) · [Resources menu](menu-desktop.webp) | 1440 × 900 |
| [Mobile homepage](mobile.webp) · [Open mobile menu](menu-mobile.webp) | 390 × 844 |

The 27 scenarios in `tests/sky-header.cjs` cover the three hero scenes, six viewport sizes from 320 to 1920 pixels, both languages, keyboard and touch controls, forced colors and reduced motion. `tests/universal-nav.cjs` passed on 14 routes at desktop and mobile with axe enabled. Seven additional open-menu axe scans passed, including English and Spanish at the 961px desktop breakpoint. `npm run check` and all 12 unit tests passed.
