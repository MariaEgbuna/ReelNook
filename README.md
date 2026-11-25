# ReelNook

ReelNook is a movie discovery app. Browse what's trending, search for any movie, watch the trailer, check the cast, or let the app pick something for tonight. Sign in to keep a watchlist and a shelf of movies you've already watched.

**Live demo:** https://reelnook-dusky.vercel.app (sign ups are open, so please use a throwaway email and password)

![Home page](docs/screenshots/home.png)

| Details | Watchlist | Sign in |
|---|---|---|
| ![Details](docs/screenshots/details.png) | ![Watchlist](docs/screenshots/watchlist.png) | ![Sign in](docs/screenshots/sign-in.png) |

## Features

- **Trending, with a Day/Week toggle.** A hero shows the top trending movie, and the toggle lives in the URL (`/?range=week`).
- **Search.** The term lives in the URL (`/search?q=batman`), so results can be refreshed, bookmarked and shared.
- **Details page.** Backdrop, poster, rating ring, genres, runtime, overview, trailer and top cast.
- **Random pick.** One click opens a random well-reviewed movie, skipping anything you've watched. Signed-in users can also pick from their own watchlist.
- **Accounts and watchlist.** Email and password sign in, a "To watch" list and a "Watched" shelf, stored in PostgreSQL. Each user only ever sees their own lists.
- **RSS feed.** `/feed.xml` lists this week's trending movies.
- **About and Privacy pages.**
- **Cinematic dark theme and responsive layout.** Built phone-first, with loading, empty, error and not-found states.

## Tech stack

| Tool | Why |
|---|---|
| Next.js 16 (App Router) | Server components keep API keys and database calls on the server. |
| TypeScript | Typed TMDB responses and database tables. |
| Tailwind CSS v4 | Colors are named variables (`surface`, `muted`, `accent`), so the theme lives in one place. |
| TMDB API | Free movie data, images, cast and trailers. |
| PostgreSQL, Drizzle ORM | Typed queries and migration files that record how the database changed. |
| Better Auth | Sign up, sessions and password hashing, stored in my own database. |
| Neon, Vercel | Hosted database and hosting, deployed from `main`. |

Fonts: Oswald for headings and Hanken Grotesk for text, loaded with `next/font`.

## Getting started

You need Node.js 24, PostgreSQL 16+, and a free [TMDB API key](https://www.themoviedb.org/settings/api).

```bash
git clone https://github.com/MariaEgbuna/ReelNook.git
cd ReelNook
npm install
```

Create a database and a user for the app:

```sql
CREATE USER movie_app_user WITH PASSWORD 'choose-a-password';
CREATE DATABASE movie_app OWNER movie_app_user;
```

Create `.env.local` in the project root (it's already in `.gitignore`):

```
TMDB_API_KEY=your_tmdb_key
DATABASE_URL=postgres://movie_app_user:choose-a-password@localhost:5432/movie_app
BETTER_AUTH_SECRET=a_long_random_value   # openssl rand -base64 32
BETTER_AUTH_URL=http://localhost:3000
```

Then create the tables and start the app:

```bash
npx drizzle-kit migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Other commands: `npm run build`, `npm run lint`, and `npm run dev:ipv4` for networks where Node times out.

## Deploying

The demo runs on Vercel with a Neon database. For your own copy:

1. Create a Neon project. Use the pooled connection string (host contains `-pooler`) for the app and the direct string for migrations.
2. Run `npx drizzle-kit migrate` once from your machine with `DATABASE_URL` set to the direct string.
3. Import the repo in Vercel and set `TMDB_API_KEY`, `DATABASE_URL` (pooled), `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` (the exact production address, no trailing slash) before the first deploy.
4. When a later change adds a migration, apply it to the live database before the new code goes live.

## Project structure

```
app/
  page.tsx              Home: hero, search, Day/Week toggle, trending grid
  movie/[id]/           Details page and its loading skeleton
  search/               Search results
  watchlist/            Signed-in lists (To watch / Watched)
  sign-in/, sign-up/    Auth pages
  about/, privacy/      Static pages
  feed.xml/route.ts     RSS feed
  random/route.ts       Picks a random movie and redirects
  api/auth/[...all]/    Better Auth route handler
  actions/watchlist.ts  Server action: set a movie's status
components/             Header, Footer, MovieCard, RatingRing, AuthShell, AuthForm, ...
db/                     auth-schema.ts (generated) and watchlist-schema.ts (mine)
drizzle/                Migration files
lib/                    tmdb.ts, db.ts, auth.ts, auth-client.ts, session.ts, watchlist-queries.ts
proxy.ts                Redirects signed-out visitors away from /watchlist
```

## Database

Better Auth creates five tables (`user`, `session`, `account`, `verification`, `rate_limit`). I added one, **`watchlist_item`**:

- `user_id` references `user` with `ON DELETE CASCADE`.
- `status` is `to_watch` or `watched`, enforced by a CHECK constraint, so the database refuses anything else.
- A unique constraint on (`user_id`, `movie_id`) means a movie can't be saved twice or be in two states at once. Changing its state is a single upsert.
- Title, poster, date and rating are stored so lists can render without asking TMDB again.

My table is in its own file, so re-running the Better Auth CLI can't overwrite it.

## Security

- Passwords are hashed by Better Auth, and sessions use an HttpOnly cookie.
- The watchlist page is checked twice: `proxy.ts` redirects visitors with no cookie, then the page validates the session on the server.
- The user id always comes from the server session, never from the browser, and every watchlist query filters by it.
- Server actions validate their input, and the database checks the status again.
- Rate limiting is stored in the database, so it works across serverless instances. Sign-in errors are generic and don't reveal which emails exist.

## What I learned

- **Restart the dev server after changing `next.config.ts`**, and never delete its `export default` line.
- **Testing on a phone needs two settings in development.** `allowedDevOrigins` in `next.config.ts` lets Next.js load its scripts, and `trustedOrigins` in the Better Auth config lets sign up through. Neither belongs in production.
- **Node timed out on TMDB while `curl` worked.** Preferring IPv4 fixed it, and retries plus a timeout give weak connections a friendly error.
- **Serverless needs a small database pool** and the pooled Neon address. Rate-limit counters must live in the database, not in memory.
- **Let the database enforce the rules.** A CHECK constraint refused a misspelled status that TypeScript could never have caught.
- **Add a column to a live database safely** by applying the migration first and deploying the code second, with a default value so the old code keeps working.
- **Design for the phone first.** The first redesign looked right on desktop and was far too big on a phone, so sizes now start small and grow from `sm:` up.
- **A good question from a stranger is a design review.** Two replies on X led to the watched shelf and the two random pick sources.

## Known limits and ideas

- No email verification, password reset or account deletion yet.
- The free Neon database sleeps when idle, so the first request after a quiet spell can be slow.
- Ideas: TV shows and series recommendations, GitHub sign in, a genre filter, search-as-you-type, and a custom domain.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images are provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).