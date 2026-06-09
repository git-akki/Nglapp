# AnonMsg

An anonymous messaging web app — share your link, receive anonymous messages delivered to your phone via SMS. Inspired by NGL.app.

## How it works

1. Sign up with your phone number (verified via OTP)
2. You get a shareable link: `yourapp.com/u/yourusername`
3. Share it on Instagram, Twitter, or anywhere
4. Anyone visits your link and sends an anonymous message
5. You receive it as an SMS and it appears in your inbox

## Features

- Anonymous message form with 500-character limit
- Phone OTP verification (via Twilio Verify)
- SMS delivery on every new message (via Twilio)
- In-app inbox with unread indicators
- Shareable one-click copy link
- No sender tracking — senders are 100% anonymous

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth | NextAuth.js (JWT + Credentials) |
| Database | PostgreSQL via Prisma |
| SMS | Twilio Messaging + Twilio Verify |

## Setup

```bash
# 1. Clone and install
git clone https://github.com/git-akki/Nglapp
cd Nglapp
npm install

# 2. Configure environment
cp .env.example .env
# Fill in all values (see table below)

# 3. Push database schema
npm run db:push

# 4. Start dev server
npm run dev
```

## Environment variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | App base URL (e.g. `http://localhost:3000`) |
| `TWILIO_ACCOUNT_SID` | Twilio Account SID (starts with `AC`) |
| `TWILIO_AUTH_TOKEN` | Twilio Auth Token |
| `TWILIO_PHONE_NUMBER` | Twilio phone number in E.164 format |
| `TWILIO_VERIFY_SERVICE_SID` | Twilio Verify Service SID (starts with `VA`) |

## Twilio setup

1. Create a [Twilio account](https://twilio.com)
2. Get a phone number with SMS capability
3. Create a Verify service at `console.twilio.com/verify/services`
4. Copy the Account SID, Auth Token, phone number, and Verify Service SID into `.env`
