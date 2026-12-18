# Frontier Index

A Next.js application for exploring science, recording research and examining policy choices.

## Current application

The app includes five topic overviews, a genome engineering guide, an illustrative research library, local notes and bookmarks, a reading timer and a fictional policy case. Personal workspace data currently remains in browser storage. Export a backup from the workspace before changing browsers or devices.

## Run locally

Use Node.js 20.9 or later. Run `npm ci` and then `npm run dev`. Run `npm run build` to create the static export in `out/`.

## Deploy to Vercel

Import this repository into Vercel and select Next.js. The default build command is `npm run build`. The project uses a static Next.js export. The supplied Supabase project details are planned configuration, and the application does not yet connect to Supabase. Do not expect account creation or cloud sync from this version.

For future integration, configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` as Vercel environment variables. These are public browser configuration values. Never put a Supabase secret or service role key in a public variable or repository. Database access must be controlled with authenticated policies and row-level security.

See [ROADMAP.md](ROADMAP.md) for the implementation sequence and safeguards.

