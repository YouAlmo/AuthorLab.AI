# AuthorLab.AI

Premium ethical AI writing refinement SaaS built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn-style UI primitives, Supabase, Stripe, and an OpenAI-compatible API.

## Features

- Landing page with interactive dual-pane refinement demo
- AI Humanizer / writing refinement tool with modes, tone, language, strength, word counter, copy/download actions, loading states, and toast notifications
- AI Quality Checker with readability, naturalness, repetition, grammar, clarity, and tone consistency scoring
- Pricing pages for Free, Starter, Plus, and Pro plans
- Dashboard, usage history, account/billing, login/register, blog/resources, FAQ, terms, privacy, and academic integrity pages
- Supabase auth/database schema with row-level security
- Stripe checkout and webhook skeleton
- OpenAI-compatible `/api/refine` route with local fallback when no API key is configured
- Ethical positioning: no detector-bypass marketing, citation verification warnings, and academic integrity policy

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

OPENAI_API_KEY=
OPENAI_BASE_URL=
OPENAI_MODEL=gpt-4o-mini

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_STARTER_PRICE_ID=
STRIPE_PLUS_PRICE_ID=
STRIPE_PRO_PRICE_ID=
```

`OPENAI_BASE_URL` is optional and supports compatible providers. If `OPENAI_API_KEY` is omitted, the refinement API returns a deterministic local demo response.

## Supabase

Run `supabase/schema.sql` in your Supabase SQL editor. The schema includes:

- `profiles`
- `subscriptions`
- `documents`
- `usage_events`
- `api_keys`
- RLS policies for user-owned rows
- New-user profile trigger

Before production, wire Stripe webhook events to update `profiles.plan`, `profiles.daily_limit`, and `subscriptions`.

## Stripe

Create recurring Stripe prices for:

- Starter: `$19/month`
- Plus: `$49/month`
- Pro: `$99/month`

Add each price ID to `.env.local`. The checkout route is available at:

```text
/api/stripe/checkout?plan=starter
/api/stripe/checkout?plan=plus
/api/stripe/checkout?plan=pro
```

Configure the webhook endpoint:

```text
/api/stripe/webhook
```

## API

`POST /api/refine`

```json
{
  "text": "Draft text...",
  "mode": "Academic",
  "tone": "Natural",
  "language": "English",
  "strength": 2,
  "preserveCitations": true
}
```

The route validates input, checks rate limits, enforces plan word limits, calls the OpenAI-compatible client, estimates writing quality, and stores history for logged-in Supabase users.

## Production Notes

- Move in-memory rate limiting to Redis or Upstash.
- Complete Stripe webhook plan synchronization.
- Add billing portal route with `stripe.billingPortal.sessions.create`.
- Add team workspace tables if Pro team collaboration is enabled.
- Add integration tests for usage limits, RLS, checkout, and refinement failure states.
- Review all policy copy with legal counsel before launch.
