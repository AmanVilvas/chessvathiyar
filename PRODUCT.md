# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primarily parents choosing a chess coach for their child. They arrive wanting to know whether Rathish Ravi can teach their kid well, and look for proof: students' results, his own rating, and a clear way to start.

## Product Purpose
The personal site of ChessVathiyar (Rathish Ravi, chess teacher, creator and entrepreneur). Success is a parent messaging him to start lessons, via the contact form or an Instagram DM.

## Positioning
A teacher who orders 74 topics from zero to 1500 (Chess.com rapid) in the sequence he teaches them, with interactive example boards and puzzles, backed by students' tournament wins in India, the US, Europe and Malaysia between 2022 and 2026.

## Operating Context
Visitors often come from the @chessvathiyar Instagram, usually on phones. Pages: home, topics (accordion roadmap with boards, puzzles, printable worksheets), students' wins (photo gallery with lightbox), tournaments (Lichess / Chess.com community events), about, contact.

## Capabilities and Constraints
- Next.js 15 App Router, plain JS and plain CSS (no Tailwind).
- Contact form has no email backend yet (`CONTACT_EMAIL` is empty); it copies the message and opens Instagram DM.
- The user confirmed that only content and photos must survive a redesign; copy, palette and typeface are open.

## Brand Commitments
- Name: ChessVathiyar ("vathiyar" is Tamil for teacher). Greeting "Vanakam!".
- Facts: FIDE rating 1670; 8th at the 2026 Nationals for Tamil Nadu; 5 levels, 74 topics.

## Evidence on Hand
- Photos in `public/images` (portraits, tournaments, ISB) and 15 student-win photos in `public/images/wins`.
- No testimonials, prices or class schedules exist; do not invent them.

## Product Principles
1. Proof first: students' wins and real results persuade parents more than claims.
2. Every page points toward messaging Rathish.
3. Chess made simple: the structure must feel approachable for a child's parent, not a chess insider.
