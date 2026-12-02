# Motion study: juanmi.dev

Studied https://juanmi.dev/ in a real browser on 2 December 2026, including the public `script.js`, `style.css` and `plate.js` assets. The live hero has a pointer-responsive WebGL halftone portrait; section titles blur into focus; selecting a product changes its story and gallery. These are references for behavior, not copied assets or source code.

Adapted to Alex's existing studio-poster design:

- The real portrait stays an HTML image with a CSS print frame. A small, bounded perspective tilt follows a mouse pointer; leaving the frame restores it. Updates are event-driven and batched to animation frames. No continuous render loop, WebGL requirement or new dependency.
- Section headings briefly sharpen from a 6px blur, with a smaller arrival movement. Lists retain a shorter stagger. All content is visible without JavaScript.
- A project change introduces its logo, then its title, description and skills. Rapid changes cancel animations in hidden panels, rather than leaving them running.
- Reduced-motion preference removes these effects and clears pointer state immediately. Coarse/touch pointers keep the static portrait. The race map and existing keyboard interactions remain intact.

Validation uses generated files through browser request interception, with no local project server. Checks cover pointer depth and reset, heading arrival and settled state, project sequencing/cancellation, reduced motion, touch input and disabled JavaScript. The build validates 43 HTML pages and 668 local references.

[Motion preview](screenshots/motion-preview.webm) shows actual browser interaction with the local build. [Pointer-state screenshot](screenshots/portrait-motion.png) shows the portrait in motion; the full desktop/mobile screenshots remain the settled page.
