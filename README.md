# koino-recruit

The public recruiting funnel for Ian Meeks's insurance agency. Sits in front of
the [KOINO Insurance OS](https://github.com/koinod/koino-insurance-os) platform.

> "Build a 7-figure book of business — without the IMO BS."

A single Next.js 14 page that converts:
**Hero → Trust strip → What you get → Who this is for → Comp strip → FAQ → Apply form → /welcome**

---

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- `zod` for input validation
- `nodemailer` for SMTP confirmation emails (optional)
- File-based JSONL persistence at `data/applications.jsonl` (DB later)
- Telegram bot alerts to Ian (optional)

## Local dev

```bash
npm install
cp .env.example .env.local
npm run dev
# open http://localhost:3000
```

`npm run build` to verify production build.

## How the apply form works

1. User submits form → `POST /api/apply`
2. Zod validates payload
3. Application is appended to `data/applications.jsonl` (one JSON per line)
4. Confirmation email sent via SMTP **if `SMTP_HOST` is set** (else logged to console)
5. Telegram alert sent to Ian's DM **if `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set**
6. Returns `{ ok: true, next_step_url: "/welcome" }`
7. Client redirects to `/welcome`

The JSONL approach means zero DB to maintain. When volume justifies, swap
`persistApplication()` in `lib/notify.ts` for a Supabase insert.

> Note: Vercel's filesystem is ephemeral. For production, Telegram alerts +
> SMTP confirmations are the durable receipts; the JSONL is best-effort. The
> first thing to add when you go live is a real backing store.

## Env vars

See `.env.example`. All are optional except for Telegram if you want phone alerts.

| Var | Purpose |
|-----|---------|
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM` | Confirmation email transport |
| `TELEGRAM_BOT_TOKEN` | Bot for new-application alerts |
| `TELEGRAM_CHAT_ID` | Where to send the alert (Ian's DM = `7836416954`) |
| `NEXT_PUBLIC_ORG_NAME` | Public org name shown in nav/footer |
| `NEXT_PUBLIC_OWNER_NAME` | Owner name in footer |
| `NEXT_PUBLIC_CALENDLY_URL` | Booking link on `/welcome` and email templates |

## Replacing placeholder copy

All copy lives in `components/*.tsx`. Easiest places to edit:

- `Hero.tsx` — headline, subhead, CTA copy
- `WhatYouGet.tsx` — three-up value prop
- `WhoFor.tsx` — fit / not-fit lists
- `FAQ.tsx` — questions + answers (six)
- `ApplyForm.tsx` — fields and option lists
- `app/welcome/page.tsx` — onboarding 4-step

Swap carrier names in `TrustStrip.tsx` once Ian has confirmed appointments.

## Email templates

Static HTML in `emails/` — paste into your email tool of choice or wire up to a
worker later. They use mustache-style `{{first_name}}`, `{{calendly_url}}`,
`{{org_name}}`, `{{platform_url}}`, `{{username}}`, `{{personal_note}}`.

- `01-confirmation.html` — fire on apply
- `02-day1-call-link.html` — day 1 follow-up if no Calendly booking
- `03-day3-no-response.html` — gentle nudge
- `04-week1-welcome.html` — after activation in the platform

## Deploy

See `DEPLOY.md` for one-click Vercel import.

Quick path:
```bash
gh repo create koinod/koino-recruit --public --source=. --push
# Then import the repo in Vercel under team koino-capital, set env vars, deploy.
```

## File map

```
app/
  layout.tsx            # root, fonts, metadata
  page.tsx              # landing: composes all sections
  globals.css           # tailwind + tokens
  welcome/page.tsx      # post-apply onboarding overview
  api/apply/route.ts    # POST handler
components/             # Nav, Hero, TrustStrip, WhatYouGet, WhoFor,
                        # CompStrip, FAQ, ApplyForm, Footer
lib/notify.ts           # persist + email + telegram helpers
emails/                 # HTML templates
data/                   # applications.jsonl (gitignored)
```
