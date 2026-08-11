# Case Prep Buddy — mature version

A case-interview prep web app built to match the UI/UX of the reference "Case Buddy"
app you shared: top nav with a gradient brand mark, a filter screen (case style,
difficulty, company, **and a new college filter**), a case library grid, a detail
view, a live session (document panel + timer + interview assistant), a
weighted-rubric AI evaluation, and a full dashboard (score card, metric breakdown,
performance-by-type/difficulty/college charts, a case summary table, and a real
progress calendar).

## About the case content — please read before you submit this

The three casebook PDFs you uploaded (IIMA, SRCC, FMS) all carry explicit copyright
notices — IIMA's states outright that no part may be reproduced or transmitted
without written permission. I have **not** extracted or reproduced any text from
those PDFs. Every case in `content.js` (21 of them) is original writing, done for
this project. Each case is tagged with a `college` field (IIMA / SRCC / FMS / XLRI)
to support the college filter you asked for — that tag describes which casebook's
*style and difficulty tradition* the case is modeled after, not a claim that the
text was sourced from that casebook. Please represent it this way to your professor
too, so the sourcing is accurate.

If you get explicit permission from the relevant clubs to use their actual case
text, swap it in: `content.js` documents the exact shape (`facts` + `solutionSteps`)
each case needs, and nothing else in the app needs to change.

## What matches the reference app

- **Top nav** with the same gradient-brand treatment (blue → green), Inter font,
  Phosphor icons, slate/blue/green/amber/red palette — built with the same Tailwind
  CDN approach the reference site uses, so the visual language is a close match.
- **Filter screen**: case style (type), difficulty, a company multi-select modal,
  and a **college multi-select modal** (the new filter).
- **Library → Detail → Session flow**, matching the reference's structure.
- **Live session**: a document-style left panel (problem statement, request-a-fact
  buttons, ask-the-interviewer box, structure input, step-by-step model solution)
  paired with a right-hand "interview assistant" panel — Live Session badge, a
  running timer, a Pro Tip, and an "End Case & Evaluate" button, exactly like the
  reference's two-state assistant.
- **Weighted evaluation**, using the reference's exact rubric: Structure 35%,
  Understanding 25%, Delivery 25%, Creativity 15%, each scored 1-5 stars by the
  model, rolled into a 0-100 **Case Score** with the same Poor (<70) / Medium
  (70-84) / Good (85+) legend. The weighted math happens in code (`llm.js`), never
  trusted from the model's own arithmetic.
- **Voice input**: the mic button uses the browser's native Web Speech API
  (Chrome/Edge) to transcribe into the feedback box — free, no extra service.
  Firefox/Safari don't support it; the button disables itself gracefully and typing
  still works.
- **Dashboard**: Case Score card, metric breakdown (avg stars per criterion),
  performance bar charts by type/difficulty/**college**, a case summary table, and
  a real month-view progress calendar colored by the score legend.
- **Profile**: a lightweight name/username/college form, stored on-device only
  (`localStorage`) — no backend auth, matching the reference's "Skip for now" spirit.

## Setup

```bash
npm install
cp .env.example .env   # add your Gemini key — see below
npm test                 # full backend logic test, mocked LLM, no network needed
npm start                 # boots on :3000
```

Everything is intentionally flat (no subfolders) — this survives GitHub's
browser-upload flow without losing files to folder-structure quirks. Upload every
file in this download straight into your repo's root.

### Gemini key (free)
[aistudio.google.com/apikey](https://aistudio.google.com/apikey) — no card needed.
Put it in `.env` as `GEMINI_API_KEY`. Without it, evaluation and interviewer Q&A
fail gracefully (the app tells the user, doesn't crash) — you'll want it set before
you demo or deploy.

### Deploy on Render (free)
1. Create a GitHub repo, upload every file here straight into its root (GitHub's
   web upload — no git command line needed).
2. Render → New Web Service → connect the repo → build command `npm install` →
   start command `npm start` → add `GEMINI_API_KEY` under Environment.
3. Render gives you a public URL — that's what you share.

## What's already verified

Every file is syntax-checked, the full conversation/scoring logic is unit-tested
(`npm test` — mocked LLM, no network needed), and the entire UI has been driven
end-to-end against the real running server: filters (including the new college
modal), library browsing, the full live-session flow (fact reveal, interviewer
Q&A, structure, step-by-step solution), evaluation with the weighted rubric,
the dashboard (score card, metric breakdown, all three charts, summary table,
calendar), the frameworks page, and the profile modal. No window errors anywhere
in that pass. The only thing untested is a live call to Gemini itself, since that
needs your real API key.

## Still on the WhatsApp track?

`server.js` (run with `npm run start:whatsapp`) still exists and shares the same
`bot.js`/`content.js`/`llm.js` logic, wired to Meta's WhatsApp Cloud API instead of
a webpage — see the git history / earlier download if you need that path too.
