# Portfolio: every project is a booster pack

Diego Alvarez's portfolio. Each project is a sealed card pack: tear it open and
five cards explain it (problem, how it works, hard part, what I'd change, demo).
Visitors have about 60 seconds, often on a phone. The animation must never make
the content harder to reach.

## Working rules

- One branch and one pull request per phase. Small commits that say why.
- At the end of a phase, stop, show what to click, and wait for Diego's OK.
- Explain anything new: the reason, the rejected alternative, and what to say
  about it in an interview. Go slower on Astro, Hono, D1 and GSAP.
- Ask before pushing, deploying, deleting, or touching any other repo.
- Check the current official docs before installing or configuring anything.
- Never ask for a secret in chat. Give the command and Diego types it in.

## Content rules

- Never invent facts: no made-up metrics, clients, testimonials, years of
  experience or skill levels. Ask, or leave it out.
- The project's code is the source of truth. If notes disagree, the code wins.
- No placeholder text on `main`. Plain, personal copy in sentence case.
- The card game is original. Nothing that names or imitates a real brand.

## Technical rules

- Every page is readable HTML without JavaScript. Every project has a normal
  page at `/projects/<slug>`.
- Everything works by keyboard and with `prefers-reduced-motion`. WCAG 2.2 AA.
- Works from 360 px wide. Under 120 KB of compressed JavaScript on the home page.
- Motion only answers the visitor. Animate `transform` and `opacity`.
- The pack is an explicit state machine, never chained timeouts.
- Adding a project means one content file and one illustration, no code changes.
- English at `/`, Spanish at `/es`.
- API: validate every input, prepared statements only, never store IP addresses.
- No Tailwind, component library, analytics, login, CMS or blog. No Three.js
  without asking.

## Layout

- `src/`: the Astro site, built ahead of time as plain HTML.
- `worker/`: the Hono API. It runs only for `/api/*`.
- `e2e/`: browser and accessibility tests.

## Commands

Node 26 (`.node-version`). With fnm: `fnm exec --using=26 -- cmd /c npm run <script>`.

- `npm run dev`: the site with live reload, without the API.
- `npm run start`: the built site and the API together, on port 8787.
- `npm run format`: fix formatting.
- `npm run check:format`, `check:types`, `test:api`, `test:site`: what CI runs.
