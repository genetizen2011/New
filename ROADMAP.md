# Frontier Index build roadmap

## Product direction

Build a research companion for curious students. Combine guided science, a personal research workspace and balanced policy cases. Clearly distinguish established evidence, emerging work, uncertainty and speculation. Keep the visual language cinematic, readable and restrained.

## Phase 1. Foundation and quality

- Verify desktop and mobile layouts, keyboard navigation, reduced motion, accessible labels and contrast.
- Audit scientific claims and link each substantial claim to a dated source. Add an editorial review date and mark illustrative content.
- Improve the app shell, navigation, loading states, errors and responsive typography.
- Test all existing routes, storage, backup, reading timer and scenario flows.

## Phase 2. Accounts and Supabase

- Add Supabase Auth with email sign-in and a clear guest mode.
- Model profiles, papers, collections, reading progress, personal notes, questions and policy decisions. Use stable IDs and timestamps.
- Enable row-level security for every user-owned table. Scope select, insert, update and delete policies to the authenticated user's ID. Test isolation with two accounts and anonymous requests.
- Keep editorial science content public and user notes private. Never place a service-role key in browser code.
- Add explicit, one-time local-data import after sign-in. Preview conflicts and require confirmation before any replacement. Preserve a downloadable backup.
- Handle offline changes, network errors, session expiry and sync conflicts visibly. Avoid silently overwriting local work.

## Phase 3. Research workspace

- Let users add papers by title, author, DOI or URL, including manual metadata and source links. Identify user-supplied records separately from reviewed editorial entries.
- Add collections, tags, paper-specific notes, progress, search and filters. Make reading sessions resumable.
- Provide export and restore, deletion controls and understandable sync status.

## Phase 4. Science and exploration

- Develop the remaining four field guides with central questions, source-linked evidence, limitations and curated reading paths.
- Improve the topic connections view and add accessible, text-supported interactives where they clarify a scientific concept.
- Label the status and date of research claims. Do not imply predictions or personalised expert advice.

## Phase 5. Policy lab

- Expand the mosquito scenario with an evidence timeline, stakeholder perspectives, uncertainties and comparative options.
- Preserve decisions and reasoning per user, with revision history only after its storage and deletion behavior is designed.
- Test content for balance and traceability. Do not score a single policy choice as universally correct.

## Phase 6. Deployment and release

- Connect the repository to Vercel. Configure separate preview and production environment values where practical.
- Apply reviewed migrations to the intended Supabase project, verify policies, and test authentication redirect URLs for each deployment.
- Add automated checks for builds, core interactions and data isolation. Test on mobile and desktop before release.
- Introduce monitoring that avoids storing personal notes or other sensitive content in logs.

## Out of scope until designed and verified

Automated paper discovery, real-time science feeds, AI-generated summaries, collaboration and personalised recommendations require additional integrations, source validation and privacy design. They are not current features.
