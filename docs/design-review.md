# Landing-page design review

Hallmark 2.0.0, applied 2 December 2026. The original charcoal/lime palette, self-hosted Space Grotesk and DM Sans, verified work history, project hierarchy, and LinkedIn contact remain.

## Changes

- The hero leads with Alex Bean’s name and role. Lona’s verified user count is visible on the first screen.
- Work is a list of employers with native disclosures. Pop CLI, Paseo and ink! remain projects within R0GUE.
- Large product entries replace repeated bordered cards. The illustrative trading chart and drawn wallet were removed; official logos and actual facts carry the project section.
- Repeated labels and promotional slogans were replaced with direct headings. The complete copy-change record is in `.hallmark/copy-changes.json`.
- Six talks are highlighted, including a Polkadot Deep Dive. All three Markdown posts remain linked.

## Motion

The name enters in two staggered pieces. Project panels progress with their entry into the viewport. Disclosures settle when opened. These use transforms and opacity, with a native CSS scroll timeline and a one-time IntersectionObserver fallback in browsers without timeline support. Every effect respects reduced motion. There are no infinite loops, cursor effects, scroll hijacking, or 3D dependencies.

## Verification

- Hallmark browser sweep: 0 Floor failures, 0 open Reflex findings. Static checks against rendered Hugo markup and the authored stylesheet also pass.
- All 27 baseline link destinations were preserved. 57 generated HTML pages and 897 local references pass the repository’s link checker.
- Chromium checks cover 320, 375, 390, 768, 960, 1280, 1440 and 1920 px, keyboard skip navigation, native disclosures without JavaScript, and archive/article routes.
- The motion test measured the Lona panel’s opacity progressing from 0.44 during entry to 1 after entry; reduced motion uses no entrance/scroll animation.
- Independent hero review: ship. Its recommendation to retain current-work context on mobile was implemented.
- Independent finish review: fix. The stale Writing nav state on returning to the top was corrected and verified.

The sweep’s two remaining preservation warnings were reviewed: the live clock naturally changes, and the shorter page copy removes slogans and duplicate summaries. No employer, project, date, archive, article, or contact destination was dropped. The word-budget note includes closed disclosure text; the visible summaries retain the user-requested dates and durations. Two render heuristics were dismissed on record: a one-sentence 28ch caption, and a shared wrapper counted as one section despite six actual sections.

## Before and after

[Before desktop](screenshots/before-desktop.png) / [After desktop](screenshots/desktop.png)

[Before mobile](screenshots/before-mobile.png) / [After mobile](screenshots/mobile.png)

Screenshots use reduced motion to show the settled page. To inspect motion, run `hugo server` and visit `http://localhost:1313/`.

## Material that would help most

A real Lona product screenshot is the most useful next asset, ideally an anonymized 1440px-wide strategy or backtest view. The current design uses the verified user count rather than inventing a product screen.

Repository renaming, merging and production deployment remain on hold.

## Personal-profile content update

At Alex’s request, the Products heading, identity-wallet project, homepage writing section, and consulting-style close were removed. The project heading is now Open source projects. Outside the keyboard closes the page with five personal events; the race-source notes distinguish chip, overall and published finish times. Parity and GIRT now use official logos. The local build validates 53 HTML pages and 830 internal references; the updated rendered Hallmark sweep has no Floor or Reflex findings.
