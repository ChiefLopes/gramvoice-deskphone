# AGENTS.md — deskphone-frontend

Read `../AGENTS.md` first for cross-repo context.

## `.env.local` points at production, not a local backend

`API_URL=https://prov.gramvoice.com` — that's the live `deskphone` backend on
`deskphoneserver` (143.198.182.145), reading the live production database.
There is no "safe" local backend to point at by default; if you need to test
against a non-prod backend, run `deskphone` locally (`make run` there) and
override `API_URL` explicitly. `API_URL` is read at **build time**
(`next.config.js` rewrites `/api/*` to it) — changing it requires a rebuild,
not just an env reload.

## This app and `gramvoice-deskphone-admin` are a real fork, not a copy

`lib/api.ts`, `lib/auth-context.tsx`, `lib/types.ts`, and most route pages
differ between the two apps — they diverged deliberately (customer-facing
store/onboarding/wallet vs. admin customers/dids/orders), but shared logic
(auth flow shape, API client conventions) can silently drift out of sync too.
Before changing something that looks like it should apply to "the deskphone
frontend" generically, check whether `gramvoice-deskphone-admin` needs the
same change — there's no shared package between them, so nothing enforces it.
