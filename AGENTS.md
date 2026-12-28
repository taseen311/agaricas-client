<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# agaricas-client

Next.js 16.5.3 (App Router) client for "Agaricas Cloud Kitchen". Plain JavaScript — no TypeScript, no tests, no typecheck, no CI, no formatter. `npm run lint` is the only automated check.

## Commands

- `npm run dev` — dev server. Tailwind v4 is wired as a Turbopack loader rule in `next.config.mjs`; there is no `tailwind.config`/`postcss.config` — do not create one. Theme tokens live as CSS variables at the top of `src/app/globals.css`.
- `npm run build` — must pass; it prerenders with `cacheComponents` (see build rules below).
- `npm run lint` — ESLint 10 flat config, lints the whole repo (script has no file args). **Baseline is not clean**: 1 pre-existing error (`src/components/custom-cursor.jsx:41` setState-in-effect) plus ~7 `no-img-element` warnings. Don't assume lint failures are from your change, and don't mass-fix warnings unless asked.

## Architecture

- Single package; all app code under `src/`. Alias `@/*` → `./src/*` (`jsconfig.json`).
- Sibling backend `../agaricas-server` (Express, port 5000, CORS locked to `localhost:3000`): `npm run dev` to run it, `npm run seed` to (re)seed the packages collection — idempotent upsert by slug/name. The client reads its base URL from `NEXT_PUBLIC_API_URL` in `.env.local`.
- `src/lib/api.js` is the browser-safe API client plus view-model mappers (`toPackageCard`, `toPackageDetail` — the mappers normalize seeded menu-item shapes, so keep them tolerant) and authenticated calls (`createBooking` fetches a JWT via `authClient.token()` per request). Package consumers: homepage `featured-packages`, `/packages`, `/packages/[id]`, `/booking`.
- Everything else in `src/lib/` imports `server-only` — never import those from client components.
- `src/app/layout.js` already renders `Navbar`, `Footer`, `CustomCursor`, and `GlobalMushroomBackground` on every page — don't re-add them in pages. (`src/app/page.js` currently re-renders Navbar/CustomCursor, duplicating them; drop the page-level copies when editing that file.)
- Remote images are allowlisted to `images.unsplash.com` in `next.config.mjs` — other hosts must be added there. Several components still use raw `<img>` (source of the lint warnings).

## Build rules this Next version enforces (errors, not warnings)

`next build` fails when:
- A client component calls `new Date()` / `Date.now()` during render — read it on the server with `"use cache"` + `cacheLife` and pass it down (see the copyright-year pattern: `layout.js` → `Footer year` prop). Event handlers may call `new Date()` freely.
- `useParams` / `usePathname` / `useSearchParams` used outside `<Suspense>` — wrap the component that reads the hook in `<Suspense>` with a themed loading fallback (see `packages/[id]/page.jsx` and `booking/page.jsx`). Don't reach for `export const instant = false` unless there is genuinely no static shell to prerender.

## Auth & environment

- `.env.local` required at runtime: `MONGODB_URI`, `DB_NAME` (both hard-throw when `src/lib/mongodb.js` is imported), `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`.
- `src/lib/auth.js` (server-only) = Better Auth + MongoDB adapter + JWT plugin. JWT payload is `{ id, email, role }` with `role` defaulting to `customer` — consumed by the sibling backend `../agaricas-server` (Express + `jose`, verifies via the Better Auth JWKS endpoint). One catch-all route: `src/app/api/auth/[...all]/route.js`. Client wrapper: `src/lib/auth-client.js`.
- Auth UI: `/login` page (email/password + Google, sign-in/sign-up toggle, `?next=` redirect support); navbar shows session state via `authClient.useSession()`. Google OAuth needs the redirect URI `http://localhost:3000/api/auth/callback/google` registered in Google Console.
- Booking requires auth: `/booking` gates on session and `POST /api/bookings` needs a Bearer JWT. Backend endpoints: `POST /api/bookings` (any signed-in user), `GET /api/bookings/my`, `GET /api/bookings` (admin/catering_manager only).
