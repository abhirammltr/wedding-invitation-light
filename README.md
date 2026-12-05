# Wedding Invitation — Light

Sage/moss "B & A" wedding invite for Bhavya & Abhiram (12 April 2027). A Vite + React +
TypeScript + Tailwind v4 port of the Claude Artifact, deployed as a real site on Vercel
with a working RSVP pipeline and a password-gated metrics dashboard, backed by a real
Postgres database (no Google Sheets involved).

## Stack

- Vite + React 19 + TypeScript (frontend)
- Tailwind v4 (CSS-first `@theme` config in `src/styles/index.css`)
- GSAP + ScrollTrigger for the scroll-scrubbed hero and the vine motif that threads
  behind every section (see `src/components/vine/Vine.tsx`)
- Vercel Serverless Functions (`/api`) + Postgres via `@neondatabase/serverless` (backend)

## Local development

```sh
npm install
npm run dev      # http://localhost:5173 — frontend only, /api routes 404 here
npm run build    # typecheck + production build into dist/
npm run lint     # oxlint
```

Plain `vite dev` doesn't run the `/api` serverless functions — the site still works
(RSVP/analytics calls fail silently, dashboard shows a clear error) but to exercise the
full flow locally, use the Vercel CLI instead: `npx vercel dev` (after `vercel link` and
`vercel env pull` once you've set up the project on Vercel, see below).

## Backend: Postgres + Vercel Functions

1. **Provision a database.** In the Vercel dashboard: your project → **Storage** → add a
   Postgres database (Vercel's Marketplace integration, powered by Neon — any Postgres
   works, this is just the path of least resistance from inside Vercel). This sets a
   `DATABASE_URL` environment variable on your project automatically.
2. **Create the tables.** Run `db/schema.sql` once against that database — easiest via
   the Neon/Vercel Postgres dashboard's SQL editor, or `psql "$DATABASE_URL" -f db/schema.sql`
   locally.
3. **Set the dashboard login.** Add two more environment variables in Vercel's Project
   Settings → Environment Variables: `DASHBOARD_USERNAME` and `DASHBOARD_PASSWORD`.
   These are checked server-side in `api/dashboard.ts` — they never appear in the
   shipped frontend code, unlike a client-side password check would.
4. Redeploy (or restart `vercel dev`) after adding/changing env vars.

### API routes

- `POST /api/rsvp` — insert one RSVP row `{ name, attending, events, message }`
- `POST /api/analytics` — insert one event row `{ kind: "pageview" | "scroll_bottom" }`
- `POST /api/dashboard` — `{ username, password }` → on match, returns aggregated stats
  + the full response list; otherwise `401`

All three are plain Vercel Functions using the Web-standard `Request`/`Response` signature
— no extra framework needed. `api/_db.ts` is the shared Postgres client helper.

### Security model (read this before trusting it with anything sensitive)

- **Writes (RSVP + analytics) are unauthenticated** — anyone who finds your deployed URL
  could POST junk rows. Your data stays private in the database either way; the risk is
  spam, not a leak.
- **The dashboard login is real** (checked server-side against env vars, not hardcoded in
  the client bundle) but Vercel Functions have no built-in rate limiting, so it won't
  stop a determined, automated password-guessing attempt. Fine for keeping casual
  visitors out of a wedding guest list; not a substitute for real auth if the data were
  ever more sensitive.

## Dashboard

`/dashboard` — a login form, then a metrics view: page views, visitors who scrolled to
the bottom, total RSVPs, attending/declined counts, separate attending-wedding /
attending-reception counts (derived from the `events` array each RSVP submits), and a
list of individual responses. Login state is cached in `localStorage` (the stored
password is re-sent on every dashboard load — the price of not building a real session
system, reasonable given the security model above).

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import** this repo. Vercel auto-detects Vite for the
   frontend and the `/api` folder for the serverless functions — no config needed beyond
   `vercel.json` (already included: rewrites every path to `index.html` so `/dashboard`
   doesn't 404 on direct navigation, without breaking `/api/*`).
3. Add a Postgres database and the `DASHBOARD_USERNAME` / `DASHBOARD_PASSWORD` env vars
   (see above) before or after the first deploy; redeploy if added after.

## Project structure

```
api/
  _db.ts          Shared Postgres client (reads DATABASE_URL)
  rsvp.ts         POST — insert an RSVP
  analytics.ts    POST — insert a pageview/scroll_bottom event
  dashboard.ts    POST — password-gated aggregated stats
db/
  schema.sql      Run once against your database
src/
  components/
    navigation/   NavBar
    opening/      Hero (OpeningSection)
    details/      Ceremony + reception card
    countdown/    Countdown + progress bar
    rsvp/         RSVP form
    closing/      Footer
    vine/         Reusable scroll-scrubbed vine motif
    ui/           Button, SectionHeading
  pages/
    DashboardRoute.tsx   Login form + metrics dashboard (served at /dashboard)
  data/
    weddingConfig.ts     All content (names, dates, venues) — single source of truth
    rsvpService.ts       Calls POST /api/rsvp
    analyticsService.ts  Calls POST /api/analytics
    dashboardService.ts  Calls POST /api/dashboard
  hooks/
    useCountdown.ts
    useReducedMotion.ts
    useScrollBottomTracking.ts
  utils/               cn (classnames), gsapSetup (ScrollTrigger registration)
  styles/index.css     Design tokens (sage/moss palette, fonts)
```
