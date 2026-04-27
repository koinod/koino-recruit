# Deploy koino-recruit

## Recommended: Vercel (one click)

**One-click import URL** (signs you into Vercel and pre-selects this repo):

https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkoinod%2Fkoino-recruit&project-name=koino-recruit&repository-name=koino-recruit

Or manually:

1. Visit https://vercel.com/new
2. Choose team **koino-capital** (`team_pJvMbbxEvFNZ3l8qXG3PEsGT`)
3. Import `koinod/koino-recruit`
4. Framework preset: **Next.js** (auto-detected)
5. Add env vars from `.env.example` (paste everything you want; missing ones gracefully no-op)
6. Click **Deploy**

> **Why no autonomous deploy from this session:** the Vercel MCP `deploy_to_vercel` tool only emits guidance ("run `vercel deploy`"); the `vercel` CLI isn't installed and there's no `VERCEL_TOKEN` in this environment. One-click import in the browser takes ~30 seconds and is the safer path anyway because it lets you set env vars before first build.

The site goes live at `https://koino-recruit.vercel.app`. Bind a custom domain
(`careers.koinocapital.com` or `join.koinocapital.com`) under Project Settings →
Domains.

## Production env vars to set in Vercel

| Var | Notes |
|-----|-------|
| `TELEGRAM_BOT_TOKEN` | `8032105073:AAGzbWhyhrHzWUM-oT42kUXraVdxEeIUMqM` |
| `TELEGRAM_CHAT_ID` | `7836416954` (Ian's DM) |
| `SMTP_HOST` | e.g. `smtp.resend.com`, `smtp.postmarkapp.com`, etc. |
| `SMTP_PORT` | usually `587` |
| `SMTP_USER` / `SMTP_PASS` | provider creds |
| `SMTP_FROM` | `"Koino Capital Insurance <careers@koinocapital.com>"` |
| `NEXT_PUBLIC_ORG_NAME` | `"Koino Capital Insurance"` |
| `NEXT_PUBLIC_OWNER_NAME` | `"Ian Meeks"` |
| `NEXT_PUBLIC_CALENDLY_URL` | real Calendly link |

## Important: storage limitation on Vercel

`data/applications.jsonl` writes will succeed in the build phase but the
Vercel runtime filesystem is ephemeral / read-only on most plans. The
durable receipts are:

1. **Telegram alerts** to Ian's DM (instant)
2. **SMTP confirmation email** to the applicant (also CC the team if desired)

When volume justifies it, replace `persistApplication()` in `lib/notify.ts`
with a Supabase insert. Schema:

```sql
create table applications (
  id uuid primary key default gen_random_uuid(),
  submitted_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  state text not null,
  license_status text not null,
  years_experience text,
  current_agency text,
  why text not null,
  referral_source text,
  ip text,
  user_agent text
);
```

## Alternative: self-host

```bash
npm run build
npm run start  # binds 3000
```

Anywhere that runs Node 18+ works. The `data/` directory must be writable for
JSONL persistence to be durable.
