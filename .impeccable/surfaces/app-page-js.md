---
version: 1
slug: "app-page-js"
primary_target: "app/page.js"
related_targets: ["app/topics/page.js","app/students/page.js","app/about/page.js","app/tournaments/page.js","app/contact/page.js"]
---

# Surface: whole site (home first)

Mode: Persuade. Audience: parents choosing a chess coach for their child, mostly on phones from Instagram. Action: message Rathish to start lessons (contact form / Instagram DM). Proof: 15 students' win photos, FIDE 1670, 8th at 2026 Nationals, 74 ordered topics with live boards. Constraints: keep all content and photos; user asked for "crazy" motion using famous component-library patterns (marquee, number ticker, magnetic button, spotlight, text reveal, tilt cards), translated into the world.

## Direction contract

THESIS: The site is Rathish's classroom demo board, the roll-up vinyl board every chess class hangs on the wall. It refuses the dark-portrait-plus-glass-stat-cards hero that every coach and component demo ships.

OWN-WORLD: Board green #1f5c3a and buff #e9dcb8 squares as the ground of whole regions; deep felt-wall green-black #0f1a13; marker red #ff4b2b for every action and annotation; chalk white #f6f1e4 text. Components are board objects: magnetic round piece tokens, square-cut tiles aligned to an 8-column grid, marker arrows and circles hand-drawn in SVG, coordinate labels a-h / 1-8 as wayfinding. Display type is a heavy condensed grotesk set like stencil lettering on the board; body in a sturdy humanist sans.

STORY: A parent sees a teacher at his board, understands the method is ordered and simple, sees real kids holding real trophies, and messages him.

FIRST VIEWPORT: Left 60%: a giant 8x8 board, squares at wall scale, with "CHESS, MADE SIMPLE." set across it and a red marker arrow drawing in; pieces slide to squares on load. Right: portrait pinned to the board with a magnet, stats as number tickers on square tiles, and a red magnetic "Message Rathish" piece-button. Below the fold edge: a marquee of student-win photos.

FORM: The Demo Board, position 6 of 7 on my list; seed:444a5198d91d0829. Signature interaction: marker annotations (arrows/circles) draw themselves as sections enter; primary buttons are magnetic pieces that follow the cursor. Motion grammar: pieces slide square-to-square with an ease-out snap; nothing floats or glows.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
