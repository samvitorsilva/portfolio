# Architecture

Static Vite + React 19 + Tailwind 4 SPA (`client/src`), no server/database. Entry `client/src/pages/Home.tsx` composes section components in `client/src/components/portfolio/`. Animation via `motion` (motion.dev). Live GitHub data fetched client-side in `client/src/lib/github.ts` (cached with sessionStorage, graceful fallback). Routes: `/` only (`public/manus-routes.json`).

## Design

**Design Movement**: Instrument-panel minimalism — the aesthetic of a premium audio interface (dark brushed black glass, precise tick marks, glowing signal indicators), borrowing the spotlight/border-glow interaction language of 21st.dev and Kokonut UI.

**Core Principles**
- Black first: near-black canvas (#04060B) with navy depth, light only where it means signal.
- Precision: mono labels, tick marks, coordinates, fine 1px hairlines.
- Depth through light, not shadow: radial glows and inner highlights instead of heavy drop shadows.
- Restraint: one accent (signal blue) used sparingly for state, links and focus.

**Color Philosophy**: Deep navy (#070B16 / #0B1222) reads as space and calm; black (#03050A) frames sections like an anodized chassis. Electric light blue (#5CC8FF → #7DD3FC) is "signal" — the color of playback, activity and links. Muted slate (#8A97B0) for body copy so the glow always wins attention.

**Layout Paradigm**: Asymmetric split layouts; project showcases alternate mockup side (left/right), sections offset with mono index labels ("01 / ABOUT") on a left rail rather than centered grids.

**Signature Elements**
- Animated conic-gradient border that travels around cards on hover (Kokonut-style "GlowCard").
- Background grid with radial mask + cursor spotlight.
- Mono tick-mark rulers and coordinate labels framing sections.

**Interaction Philosophy**: Every hover feels like a knob turning: border glow travels, cards tilt slightly (3D transform), buttons lift with a soft bloom. Cursor spotlight follows the pointer everywhere.

**Animation**: Motion with spring/ease-out curves. Reveals: fade + 24px rise, staggered 60–80ms. Hero elements animate in sequence. Equalizer bars loop infinitely. Respect `prefers-reduced-motion`.

**Typography System**: Display — Nippo (400–700, tight tracking) for Sam Silva, Vervfy, and section headers. Body/UI — Red Hat Display (400–700). Labels/code — JetBrains Mono (uppercase, 0.18em tracking, 11–12px). Hero name in clamp(3.5rem, 10vw, 9rem).

**Brand Essence**: A portfolio for a builder who ships complete systems — player, desktop, backend — and makes them feel premium. Precise, nocturnal, signal-driven.

**Brand Voice**: Terse, confident, technical. e.g. "I build whole systems, not mockups." / "Pick a track. It's yours."

**Wordmark**: Plain "Sam Silva" text in the glass navigation; no website logo mark or favicon.

**Signature Brand Color**: Signal Blue `#5CC8FF`.

## Revision 3 — real product capture
The Vervfy hero uses the supplied “Don’t Stop” by JYT screenshot, while the featured-project section adds a second supplied artist-library capture for AJ Vitanzza. These replace the fabricated player visual with real product surfaces. Track examples reference “Which One” by JYT and “Means I Care” by Tate McRae.

## Revision 2 — quiet redesign (after Impeccable critique)
Mode: Experience (portfolio) — the artifact leads, the interface recedes. Removed the availability pill, eyebrow kickers and section numbers (Impeccable ban), gradient text, glass/blur decoration, glow borders, spotlight, noise, marquee, floating chips, hero-metric stats and mono-as-costume labels. Type: Space Grotesk display, Inter body; monospace only for real code/data. Motion: a few purposeful moments (player, dock window, tab indicator, contribution grid reveal), 150–500ms, expo ease-out / springs. Off-screen player pauses via `useInView`. MotionScore runtime audit: S (79/100), all animations S-tier. Motion AI Kit installed via `npx motion-ai` (.claude/skills/motion + MCP).
