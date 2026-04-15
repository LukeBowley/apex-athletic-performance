# APEX Athletic Performance

Modern athlete performance product site built with Next.js and Tailwind CSS.

## Product flow

- Public landing page (`/`) for marketing and conversion
- Real account signup/login (`/signup`, `/login`) with session auth
- Onboarding flow (`/onboarding`) to guide signup, app download, and device connection
- Pricing page (`/pricing`) with one-time Stripe checkout button ($30)
- Payment success/cancel states (`/success`, `/cancel`)
- Real dashboard (`/dashboard`) for tracking and analytics
- Installable PWA flow (`/download`) with home-screen install support
- Email verification flow (`/verify`) before login/payment

## Features now implemented

- User account creation and login with secure password hashing
- Email verification via tokenized confirmation links
- SQLite persistence via Prisma (`DailyMetric`, `Workout`, `Nutrition`, `ConnectedDevice`)
- Dashboard values calculated from each user's own saved logs
- Dynamic recovery score + fatigue heatmap based on workout entries
- AI rule-based recommendations that adapt to real logged data
- Stripe one-time checkout route (`/api/create-checkout-session`)
- Stripe webhook fulfillment (`/api/stripe-webhook`) to unlock paid access
- Purchase confirmation emails after successful payment
- PWA installability (manifest + service worker)
- Gemini AI insights for recovery/strain guidance from logged data
- Wearable fallback calculations from manual workout/run inputs

## Run locally

```bash
npm install
npm run db:generate
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stripe setup

1. Copy env file:
   ```bash
   cp .env.example .env.local
   ```
2. In Stripe Dashboard, create a product + one-time $30 price.
3. Add these values into `.env.local`:
   - `DATABASE_URL` (for local: `file:./prisma/dev.db`)
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRICE_ID`
   - `STRIPE_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_APP_URL` (your deployed domain in production)
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`
   - `GEMINI_API_KEY`
4. Configure a Stripe webhook endpoint: `https://your-domain.com/api/stripe-webhook`, and subscribe to `checkout.session.completed`.
5. In Stripe Dashboard, complete **Settings -> Business -> Bank accounts and scheduling** to connect your bank for payouts.
