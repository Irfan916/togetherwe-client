# TogetherWe — Social Development Events Platform

**Live site:** [https://togetherwe-client.vercel.app](https://togetherwe-client.vercel.app)

**Server API:** [https://togetherwe-server-3.onrender.com](https://togetherwe-server-3.onrender.com) (free tier — first request after idle may take ~30–60s to wake)

TogetherWe is a community-driven platform where people in Dhaka can create, join and track
social service events in their local area — winter clothes distribution in Mirpur, tree
plantation drives in Mohammadpur, community cleanups, blood donation camps and more.
Small actions, big changes.

## Features

- **Discover events:** Home page shows the 6 most recent upcoming events from the database
  (MongoDB `.limit(6)`), and the Upcoming Events page lists every upcoming event with
  title search, category filters (Cleanup, Plantation, Donation, Blood Donation, Charity,
  Food Distribution, Others) and sorting. Past events never appear.
- **Event details & joining:** Public details page with organizer, date/time, location,
  joined count and capacity progress. Logged-in users can join (and leave) an event;
  joining is stored in the database and duplicates/full events are refused.
- **Create events:** Any logged-in user can create an event with title, description,
  category, thumbnail image URL, location, future date/time, end time and expected
  volunteers — with inline validation and a live preview. Past dates are rejected.
- **Manage & joined events:** A private dashboard shows real stats; users can update or
  delete only their own events (with a confirmation dialog) and see every event they
  joined, sorted by date.
- **Authentication:** Email/password registration and login with BetterAuth (password must
  have an uppercase letter, a lowercase letter and at least 6 characters), plus Google
  login when configured. Toast notifications for every success/error — no browser alerts.
- **JWT-protected API:** BetterAuth issues JWTs that the Express server verifies through
  the JWKS endpoint, so private API routes are protected end to end.
- **Profile:** View and update your name and profile picture.
- **Theme:** Light/dark theme toggle that restyles the whole system, responsive layout for
  mobile, tablet and desktop, loading skeletons and empty states throughout.

## Tech Stack

- **Frontend:** Next.js (App Router) + TypeScript, Tailwind CSS + DaisyUI, React Icons
- **Authentication:** BetterAuth with MongoDB adapter + JWT plugin (JWKS)
- **Backend:** Express.js + TypeScript ([togetherwe-server](https://github.com/Irfan916/togetherwe-server))
- **Database:** MongoDB (Mongoose on the server, BetterAuth collections in the same database)

## Getting Started

```bash
git clone https://github.com/Irfan916/togetherwe-client.git
cd togetherwe-client
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Express server must also be
running (see the server README), including `npm run seed` there for starter events.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `API_URL` | Express API base URL, e.g. `http://localhost:5000` (no trailing slash) |
| `BETTER_AUTH_SECRET` | Long random secret, e.g. from `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | This app's public URL, e.g. `http://localhost:3000` (must match the server's `AUTH_ISSUER`) |
| `MONGODB_URI` | MongoDB Atlas connection string (same database as the server) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional; enables "Continue with Google" |

Google OAuth redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google`.

## Deployment

Deploy the client on Vercel and the server on Render (or similar):

1. Deploy the server first; note its URL and set its `CLIENT_URL`, `AUTH_ISSUER` and
   `JWKS_URL` to the client's public URL (`JWKS_URL=<client>/api/auth/jwks`).
2. Deploy this client with `API_URL` set to the server URL and `BETTER_AUTH_URL` set to
   the client's own public URL.
3. Run `npm run seed` on the server once so Upcoming Events starts with real events.
4. Update the live site link at the top of this README.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — run the production build
- `npm run lint` — ESLint
