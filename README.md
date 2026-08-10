# Case Prep Buddy — WhatsApp bot (backend)

A real, deployable WhatsApp bot for the Product Management chatbot assignment: a
rule-based conversational flow (list menus + reply buttons, exact keyword triggers —
Scenario A from the concept note) with a live LLM layer bolted on for the two places
where intelligence actually matters — Mock Room scoring and in-case Q&A (Scenario B).

## Fastest path: the plain web version (no WhatsApp needed)

Every file in this folder is intentionally flat — no subfolders for the code — so
that uploading it through GitHub's browser drag-and-drop can't lose files by
mangling folder structure. Upload every file you see in this folder, as-is,
directly into a new GitHub repo's root (the `data/` folder is just a placeholder
so the app has somewhere to write to — its `.gitkeep` file is enough to bring the
folder along).

`npm start` boots **`webserver.js`** by default — the same tested `bot.js`
conversation logic, served as a normal webpage (`index.html`) instead of over the
WhatsApp API. Two steps to a public URL:

1. Get a free Gemini key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) (no card) and put it in `.env` as `GEMINI_API_KEY`.
2. Upload this folder to a GitHub repo → new free Web Service on [Render](https://render.com) → build command `npm install`, start command `npm start` → add `GEMINI_API_KEY` under Environment. Render gives you a public `https://your-app.onrender.com` URL — that's your live demo link, shareable with your professor directly, no phone number or WhatsApp account required.

Locally: `npm install && npm start`, then open `http://localhost:3000`.

The WhatsApp version (`npm run start:whatsapp`, i.e. `server.js`) still exists
and shares all the same logic — nothing about the plain web version forecloses
wiring up WhatsApp later if the assignment ends up requiring it after all.

## Does the assignment require hosting it?

The brief doesn't use the word "host," but it functionally requires it: it asks you to
build on WhatsApp via AiSensy/Lovable with a flow builder, then **"test your chatbot,
update your chatbot, and monitor your chatbot and report results."** You can't test or
monitor a bot that isn't live and reachable by WhatsApp — so yes, some form of hosting
is required, even though the sheet never spells it out.

## Why this isn't built on AiSensy

AiSensy's advertised free plan does **not** include Chatbot Flows — building and
publishing a live flow requires the Chatbot Flows add-on (₹2,500/month), and it's
excluded even from the 14-day free trial. That's a real cost the assignment sheet
doesn't mention. This project uses Meta's own WhatsApp Cloud API directly instead,
which is genuinely free for a class project:

- The Cloud API itself has no access cost.
- **Service conversations — any reply sent inside the 24-hour window opened by an
  inbound user message — are free and unlimited.** Since a prep bot only ever replies
  to messages the tester sent first, everything here falls in that free bucket; you'd
  only pay if you sent unsolicited marketing/template messages, which this bot never does.
- A Meta developer app gives you one free test phone number good for a handful of
  tester numbers (no business verification needed) — exactly what a class project needs.

## Architecture

```
WhatsApp user
     │
     ▼
Meta WhatsApp Cloud API  ──webhook──▶  your server (src/server.js)
                                              │
                                              ▼
                                        src/bot.js  (rule-based state machine)
                                              │
                              ┌───────────────┴───────────────┐
                              ▼                                ▼
                     src/whatsapp.js                    src/llm.js
                (sends text/buttons/lists)      (Gemini free tier, or Claude)
```

- **`src/content.js`** — the case bank, guesstimates, sector snippets, frameworks.
  Nine original cases across BFSI, FMCG, Tech, Healthcare, Retail, Energy.
- **`src/bot.js`** — the whole conversational flow as a pure function
  `handleEvent(state, event, deps) → { actions, state }`. No network calls live here,
  which is what makes it unit-testable (see `test/bot.test.js`).
- **`src/whatsapp.js`** — turns `bot.js` actions into real WhatsApp API calls, and
  parses incoming webhook payloads. Respects WhatsApp's real limits (max 3 reply
  buttons, max 10 list rows) — the same platform constraint your concept note called out.
- **`src/llm.js`** — the dynamic layer. Defaults to Gemini (free tier); swap
  `LLM_PROVIDER=claude` in `.env` if you'd rather spend Anthropic's small starter credit.
- **`src/state.js`** — per-user conversation state, in-memory + written to
  `data/users.json` so it survives a free host sleeping and waking. **Not a real
  database** — a redeploy wipes it. If you want state to survive redeploys during the
  testing window, add a free Postgres add-on (Render and Supabase both offer one) and
  swap `state.js`'s two functions for reads/writes against it; nothing else changes.

## Adding your own cases (IIMA/FMS casebooks)

I didn't reproduce any IIMA/FMS casebook text here — I don't have access to it, and
your own concept note (Section 7.3) already notes that redistributing it needs
permission from the originating institutes even for this academic use. To add your own
cases, push objects into the `CASES` array in `src/content.js` with this shape:

```js
{ id:'unique-id', sector:'...', difficulty:'Easy'|'Moderate',
  title:'...', prompt:'...(the opening scenario only)',
  facts:[ {label:'...', value:'...'}, ... ],
  solutionSteps:[ '...', '...', ... ] }
```

Nothing else in the flow needs to change — the menus, fact-reveal, and scoring all read
from this array generically.

## Setup

### 1. WhatsApp Cloud API
1. Create a Meta developer app at [developers.facebook.com](https://developers.facebook.com) → add the **WhatsApp** product.
2. Under **API Setup** you'll get a temporary access token and a test phone number ID — copy both into `.env`.
3. Add your own phone number as a test recipient (no business verification needed for testing).
4. Pick any random string for `WEBHOOK_VERIFY_TOKEN` — you'll enter the same value in Meta's dashboard when you configure the webhook.

### 2. Gemini (free dynamic layer)
1. Get a key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) — no credit card needed.
2. Put it in `.env` as `GEMINI_API_KEY`. Check Google's current model list before you deploy — `gemini-2.5-flash` is the default here, but confirm it's still current since Google rotates model names.

### 3. Install & test locally
```bash
npm install
cp .env.example .env   # fill in the values above
npm test                # runs the full conversation flow with mocked LLM calls, no network needed
npm start                # boots the webhook server on :3000
```

### 4. Deploy for free
Pick one:
- **Render** (simplest): new Web Service → connect this repo → build command `npm install`, start command `npm start` → add the `.env` values under Environment. Free tier sleeps after inactivity, so the first message after a quiet period will be slow (~30s cold start) — fine for a class demo, worth knowing before you present live.
- **Cloudflare Workers**: no cold starts and a very generous free tier (100k requests/day, no card), but needs the code adapted from Express to a Workers fetch handler — more setup, worth it only if the Render cold start bothers you.

Once deployed, take the public URL Render gives you (`https://your-app.onrender.com/webhook`) and enter it as the webhook URL in Meta's dashboard, with your `WEBHOOK_VERIFY_TOKEN`. Meta will call `GET /webhook` once to verify — `src/server.js` already handles that handshake.

### 5. Test, update, monitor (what the assignment asks for)
- Message your test number from WhatsApp and walk through the menu.
- `data/users.json` gives you a crude usage log per tester while the server is up — that plus the in-chat `/progress` view (streak, completion rate, fallback-tap count, mock scores) are the four KPIs your concept note defined in Section 9; screenshot them for the report.
- Every unrecognized free-text message increments the fallback counter — that's your signal for which keyword triggers or buttons to add next, exactly as the concept note's risk section describes.

## What's already verified

Every module here has been syntax-checked and the full conversation flow — greeting,
case picker, fact reveal, interviewer Q&A, structure commit, step-by-step solution,
Mock Room scoring, frameworks, fallback handling, progress, reset — has been run
end-to-end with a mocked LLM (`npm test`). The webhook server has also been booted
locally and verified against real WhatsApp-shaped payloads (verification handshake +
incoming message handling); the only thing untested is the live call to
`graph.facebook.com`, since that requires your real Meta credentials.
