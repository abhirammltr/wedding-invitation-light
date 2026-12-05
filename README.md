# Wedding Invitation — Light

Sage/moss "B & A" wedding invite for Bhavya & Abhiram (12 April 2027). A Vite + React +
TypeScript + Tailwind v4 port of the Claude Artifact, built to deploy as a real site on
Vercel with a working RSVP pipeline.

## Stack

- Vite + React 19 + TypeScript
- Tailwind v4 (CSS-first `@theme` config in `src/styles/index.css`)
- GSAP + ScrollTrigger for the scroll-scrubbed hero and the vine motif that threads
  behind every section (see `src/components/vine/Vine.tsx`)

## Local development

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run lint     # oxlint
```

## RSVP storage (Google Sheet via Apps Script)

The RSVP form posts to a Google Apps Script web app, the same pattern used by the
`wedding-invitation-it` sibling project — see `src/data/rsvpService.ts` for the exact
setup steps (create a Sheet, add the Apps Script `doPost` handler, deploy as a web app,
copy the URL).

Once you have that URL, set it as an environment variable rather than hardcoding it:

```sh
# .env.local (gitignored) for local testing
VITE_RSVP_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
```

On Vercel: **Project Settings → Environment Variables → `VITE_RSVP_WEBHOOK_URL`**, then
redeploy. Until it's set, submissions still work in the UI (optimistic success state) but
aren't persisted anywhere — `rsvpService.ts` falls back to a simulated success so the form
stays testable before the webhook exists.

**Security note:** the Apps Script URL has no authentication — treat it as a semi-public
write endpoint. Your RSVP data stays private inside the Sheet; the only real risk is spam
submissions from someone who finds the URL. If that matters, add a shared-secret check
inside the Apps Script's `doPost()` and send the same secret from the client.

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import** this repo. Vercel auto-detects Vite — no config
   needed (build command `npm run build`, output directory `dist`).
3. Add the `VITE_RSVP_WEBHOOK_URL` environment variable (see above) before or after the
   first deploy; redeploy if added after.

## Project structure

```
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
  data/
    weddingConfig.ts   All content (names, dates, venues) — single source of truth
    rsvpService.ts     Google Sheets webhook integration
  hooks/               useCountdown, useReducedMotion
  utils/               cn (classnames), gsapSetup (ScrollTrigger registration)
  styles/index.css     Design tokens (sage/moss palette, fonts)
```
