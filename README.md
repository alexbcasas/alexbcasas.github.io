# Alex Bean’s portfolio

Custom Hugo site. No theme, Node packages, external fonts, or client framework is required to build it.

Repository: `alexbcasas/alexbcasas.github.io`. GitHub Pages URL: `https://alexbcasas.github.io/`.

Earlier review snapshot: https://alex-bean-portfolio-review.alejandrobeancasas.chatgpt.site

The current Hallmark redesign is local pending review. Run `hugo server` to see its animations at `http://localhost:1313/`. No repository rename, merge or GitHub Pages deployment has been performed.

## Preview and check

Use Hugo **0.155.3 extended**, matching GitHub Actions:

```sh
hugo server --disableFastRender
```

Open `http://localhost:1313/`. The site uses the root path in local preview and at `https://alexbcasas.github.io/`.

For a production build and validation:

```sh
hugo --minify
python3 scripts/check-links.py --public-dir public --base-url https://alexbcasas.github.io/
```

The validator checks generated internal links, fragments, images, stylesheets, scripts, fonts and the absence of a stale CNAME. It runs before Pages uploads the build.

## Content

- `data/profile.json`: name and social profiles. LinkedIn is the only contact destination.
- `data/work.json`: roles, descriptions, logos and dates. Dates use `YYYY-MM-DD`; month-only dates use the first day of that month. Set `current` for ongoing roles. Durations calculate in the browser. Unknown dates are omitted, rather than inferred.
- `content/projects/`: project descriptions and ordering; `featured: true` includes a project on the homepage.
- `content/talks/`: all talks, ordered by date. `externalLink` points to the recording or event.
- `data/races.json`: personal events and verified finish times for “Outside the keyboard”. Valencia is upcoming; completed results link to the official classifications. Source notes are in `docs/race-sources.md`.
- `docs/archive/writing/`: original articles preserved as Markdown outside Hugo. Writing and its article routes are no longer generated.

Employment dates were verified against the supplied CV. The CV PDF and email are not included in the website source or published output. Pop CLI, Paseo and ink! appear as projects within R0GUE, rather than separate employers. LinkedIn is the site’s contact destination; the CV download and email buttons are hidden. The original request supplies Lona’s August 2026 start date and takes precedence over older material.

## Deploy

Push to `master` to run the existing GitHub Pages workflow, or trigger it manually. Its `configure-pages` result overrides `baseURL`, so a repository rename or custom domain uses GitHub’s current Pages configuration. Also update `baseURL` in `hugo.toml` to keep local builds consistent. No custom domain is configured and `static/CNAME` has been removed.

Typography is self-hosted DM Sans and Bricolage Grotesque. Font licenses are kept in `static/fonts/` and `docs/licenses/`. The current direction uses a warm charcoal/orange palette, stacked name, real portrait, project selector and contrasting race-results board. Company icons are local assets.

Product logos for Pop CLI, Paseo and ink! are sourced from https://www.r0gue.io/products and stored in `static/images/brands/`.

## Optional assets to supply

- A new portrait, if you want to replace the existing avatar.
- Real screenshots for Lona, Pop CLI, Paseo and ink!. Current project visuals use official logos and verified facts; product screenshots are not simulated.

Employment dates and the original CV have been supplied. A separate Paseo employment date is unnecessary because it is a project within R0GUE.

## Design and motion review

The landing page was redesigned using [Hallmark](https://github.com/Nutlope/hallmark), with a recorded before/after audit and independent hero and finish reviews. See [the review notes](docs/design-review.md) and [desktop](docs/screenshots/desktop.png) / [mobile](docs/screenshots/mobile.png) screenshots.

Motion uses native CSS and a small IntersectionObserver fallback: staggered name entrance, scroll-linked project panels, and disclosure transitions. Reduced-motion preferences show the static end state; navigation and native accordions work without JavaScript. No animation framework is required.

The current landing page is a personal profile: Work, Open source projects, Talks and workshops, and Outside the keyboard. Lona remains in the Work history; its hero caption and separate showcase section were removed. The identity-wallet showcase and consulting-style closing section were removed at Alex’s request. Parity and GIRT use official company logo assets.

Project selection supports touch, click and Left/Right/Home/End keys. With JavaScript disabled, all projects remain visible. Sticky navigation tracks the current section and page progress. Reduced motion keeps the same content and controls without transitions. See `docs/interaction-direction.md` for the requested landing-page-design skill application.

The Outside section now has an interactive city map. `data/races.json` assigns each event to a location in `data/race_locations.json`; `static/images/race-map-spain-morocco.svg` is the local basemap. Details and geographic data sources are in `docs/race-sources.md`. Markers show cities rather than race courses. All results remain visible without JavaScript.

Project metrics are dated, manually verified snapshots rather than live counters. Current sources and pending content updates (including Valencia's post-race result) are documented in `docs/content-evidence.md`.

To regenerate the Spain–Morocco basemap after changing city coordinates, use `python3 scripts/build-race-map.py /path/to/ne_50m_admin_0_countries.geojson`. The geographic source is public-domain Natural Earth; the command runs offline.
