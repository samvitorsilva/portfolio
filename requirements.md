# Requirements — Sam's portfolio

Single-page developer portfolio for Sam Vitor Silva (github.com/samvitorsilva). Static site, no backend.

## Style
- Modern high-tech, premium, niche feel.
- Palette: dark blue, light (electric) blue, black. Dark theme only.
- Component feel inspired by 21st.dev and Kokonut UI (glowing cards, animated borders, spotlight), animation with Motion (motion.dev).

## Sections
1. Hero: name, tagline ("coding and learning languages"), glowing CTAs.
2. About: developer who builds from the ground up, learning languages.
3. Featured project: Vervfy — animated browser/player mockup, description, stack (Python, FastAPI, Next.js, React, TypeScript, PostgreSQL, Web Audio API), link to vervfy.com.
4. Featured project: Novae-OS — interactive desktop mockup, stack details, link to GitHub.
5. Vervfy feature explorer: tabs for Playback, Lyrics, Visualizer, Accounts.
6. Tech stack marquee (icon tiles).
7. GitHub activity: live public GitHub API data (repos, contribution graph, recent activity) with graceful fallback.
8. Contact/footer: GitHub, Vervfy live site. Email omitted (none public); can be added later.
9. Cursor spotlight, animated grid background, scroll reveals; responsive mobile→desktop.

## Data sources
- GitHub REST API: /users/samvitorsilva, /users/samvitorsilva/repos, /users/samvitorsilva/events/public
- Contribution graph: https://github-contributions-api.jogruber.de/v4/samvitorsilva?y=last (public mirror), fallback to event-derived data.
