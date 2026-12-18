# Frontier Index

A student research app built with Next.js, TypeScript and Tailwind. The observatory includes five field guides, an illustrated CRISPR sequence, an energy storage calculator and short knowledge checks. The policy lab offers three perspectives on a fictional dengue prevention decision.

## Run and deploy

Use Node.js 22 or 24, run npm ci and npm run dev. The production build uses npm run build. Vercel serves the static export from out as specified in vercel.json. The app uses fragment navigation so links work directly from a static host.

## Workspace

The sample library has seven readings. My papers accepts personal records with optional DOI or HTTPS source, collections, tags, progress and evidence notes. The workspace is local by default. Export a JSON backup to transfer it between browsers or from the earlier portable app.

## Supabase setup

1. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in the deployment environment before building. Use the public project URL and sb_publishable_ key only.
2. Run supabase/migrations/20261219_workspace.sql in the intended Supabase project. It creates frontier_workspaces with one row per authenticated account and row-level ownership policies. Anonymous users have no table access.
3. Enable email and password authentication and add the production URL to allowed confirmation redirects in Supabase Auth settings.
4. Open Account, create an account, confirm the email if needed and sign in. Sign-in credentials are sent directly to Supabase. The session is held in memory. Refreshing the page requires signing in again.
5. Save to cloud explicitly copies this browser's workspace into the signed-in account. Restore replaces the local workspace after confirmation. Changes are not continuously synchronised. Refresh before saving after another device has made changes. A revision check rejects stale writes. The local copy remains available to other people using the same browser profile after sign-out.

The workspace and guides work without a database. Account transfers require a configured project and migration. No administrative key belongs in this repository.
