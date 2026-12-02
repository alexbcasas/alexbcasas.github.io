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

## Interaction pass and complete Writing removal

Applied the user-requested landing-page-design skill to the existing personal-site brief; see [interaction direction](interaction-direction.md). The open source section now has an accessible project selector with keyboard navigation and a static no-JavaScript fallback. The header stays visible and shows scroll progress and the current section. Native work disclosures animate height where supported. Race links explicitly say View result.

Writing's three articles now live outside Hugo under `docs/archive/writing/`; their old routes and the Writing index no longer exist. The remaining wallet wording was removed from employer descriptions without deleting the employer history. Browser checks cover all removed routes, seven widths (320–1920px), pointer and keyboard selection, native disclosures, sticky navigation, progress, reduced motion and disabled JavaScript. All pass. The current build checks 43 HTML pages and 661 local references.

## Lona showcase removal and motion refinement

Removed the standalone Lona showcase from the shared collection, including its 25,000-user panel and product copy. The current role remains in Work and the hero. Added a sliding active-project rail, directional project transitions, horizontal touch selection, staggered scroll entrances and hover/focus feedback for work, talks and race rows. Motion stays optional; no hover-only content or auto-playing project carousel.

The verification harness serves generated files through browser request interception, with no project server. It checks the removed showcase, the active rail position, a horizontal touch gesture, keyboard selection, seven widths, reduced motion and disabled JavaScript, in addition to the prior route and navigation checks.

## Studio poster redesign

Alex requested a different design with more life. Rebuilt the landing composition around a stacked name, warm charcoal/orange palette, self-hosted Bricolage Grotesque display font and a prominent real portrait on a tilted print frame. Work becomes a compact two-column chronology on desktop. Projects use a split stage; race results close on a contrasting cream board. Hero entrances and portrait hover feedback join the existing scroll reveals and keyboard/touch project selection. No Writing, wallet showcase, Lona product section or consulting close has returned.

Validated generated HTML without launching a server: 43 HTML pages, 662 local references; interaction checks at seven widths, including keyboard, touch gestures, reduced motion and disabled JavaScript, pass. Captures wait for responsive layout to settle and show the actual 375px mobile page. The 82KB display font is self-hosted with its SIL Open Font License.

## Interactive race map

Replaced the full race-results board with a self-contained geographic map and one selected city panel. Barcelona groups both races; Valencia, Seville and San Sebastián each select their own result. The local Natural Earth outline is public domain. No PamPam account, subscription, tile service or framework dependency was added. Markers explicitly represent city locations rather than race courses.

Selection supports touch, click, Tab/Enter/Space and live result announcements. Zoom is bounded and offers a reset; mouse dragging and arrow keys pan while zoomed. Native page scrolling stays available. Reduced motion removes map/result animations. Without JavaScript, city links jump to all four visible groups and all five events remain readable. Checks use generated files with browser interception, without starting a project server.

## Motion study from juanmi.dev

Observed the live reference in a browser, including its cursor-responsive portrait and blur-to-focus headings. Adapted those behaviors to the existing orange poster layout using bounded CSS perspective, event-driven pointer updates and finite heading/project animations. No reference assets or code were copied. The map stays intact. See [motion study and validation](motion-reference.md) and the [12-second browser recording](screenshots/motion-preview.webm).

## Recruiter evidence and content corrections

The hero now leads with 10+ years and R0GUE co-founder experience, followed by wallets, trading products and blockchain infrastructure. Pop CLI's 114 GitHub stars are an explicitly dated snapshot. Paseo's co-lead maintainer role stays visible in the selector and its network impact uses the same featured layout. The Lona hero caption and all published 25,000-user statements were removed. Homepage talks omit dates; the archive retains all 19 dates. Valencia shows the verified 6 December 2026 date and Upcoming, with the finish time left for a verified post-race update. See [content evidence](content-evidence.md).

Generated-file browser checks pass for the revised copy, removed claims, project evidence, talk dates, Valencia status and all three project selections at seven widths. No server was started.

## Simplified company history

Removed the separate “Co-created Pop CLI. Co-lead maintainer of Paseo.” hero line. Work is now a semantic static list with five roles, logos, companies, dates and durations. Removed the plus icons, disclosure behavior, descriptions and nested product links. The original source data is retained for a future revision. Mobile/desktop rendering and generated links pass; no server was started.

## Travel subtitle and Marrakech

Added “I like to travel, run and do HYROX.” below Outside the keyboard. Added the verified Marrakech Half Marathon 2025 net result (1:48:27) with its official result link. The map now extends south into Morocco and keeps all five city markers on the initial view. A small local generator retains reproducibility of the geographic projection. Native zoom, map selection and the six-event no-JavaScript fallback remain available; no server or publication is required.
