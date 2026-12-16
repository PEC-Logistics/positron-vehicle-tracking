# Positron Vehicle Tracking

A dispatch operations workspace for Positron Engineering Corporation, built with Next.js static export and Supabase.

## Included
- Supabase email/password sign-in
- Dispatch creation and searchable dispatch list
- Vehicle, customer, route and dispatch-status fields
- Manual shareable tracking links
- Public shipment status page
- Supabase Row Level Security starter schema

## Cloudflare Pages
- Framework preset: Next.js (Static HTML Export)
- Build command: `npx next build`
- Build output directory: `out`
- Production branch: `main`

Set these environment variables for Production (and Preview if needed):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Never put a Supabase secret/service-role key in client-side code or GitHub.

## Supabase setup
Run `supabase/schema.sql` in Supabase Dashboard > SQL Editor. Create team login accounts in Authentication > Users. Insert matching rows in `public.profiles` and set the administrator role to `admin`; other users should be `dispatch`.

## Local build
`npm install` then `npm run build`. The static site is generated in `out/`.
