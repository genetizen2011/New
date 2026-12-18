# Product and design specification

## Experience

The application opens with a cinematic editorial overview and transitions into a focused research workspace. Use midnight navy, restrained cyan and violet, generous spacing, large editorial headlines and readable sans-serif body text. Reserve amber for uncertainty and coral for consequential risk. Avoid dense grids, heavy blur and decorative motion.

Build an app shell with clear navigation for Home, Observatory, Research, Policy Lab and Settings. On mobile, use a compact accessible navigation and preserve comfortable tap targets. Motion must respect reduced-motion preferences. Supply static and text alternatives for every video or visualization.

## Home

Show an editorial hero, a clearly dated featured item, links to five areas, selected connections, and a personalised continue-reading panel. Featured items must be manually curated or identify their source and date. The page must not claim to predict the future.

## Observatory

Each field should contain a central question, conceptual primer, established developments, active research, limitations, uncertainty, ethical and policy questions, and sources. Offer short guided paths with progress tracking. Add interactive visual explanations with keyboard access and text equivalents.

## Research workspace

Allow users to add and edit their own paper records, organise collections and tags, annotate papers, capture questions, track progress and search across their own library. Support a structured evidence note with claim, evidence, limitations and follow-up. Provide 15-minute reading sessions, import/export and explicit sync status.

## Policy lab

Present choices with public health, ecology, cost, regulation, community and international considerations. Allow users to record their reasoning, compare stakeholder perspectives and revisit decisions. Clearly distinguish scenario assumptions from cited evidence.

## Settings and trust

Offer account settings, privacy information, backup, import, export, deletion and reduced motion. Explain which information remains local and which is synced. Add sign-in and sync only after authenticated storage and row-level security have been tested. Avoid inaccessible data, silent loss and misleading security promises.

## Delivery sequence

1. Audit existing features and correct visual and interaction defects.
2. Rebuild navigation, design tokens and core layouts. Test on mobile and desktop.
3. Add Supabase authentication, a reviewed schema, row-level security and two-user isolation tests.
4. Build paper management, collections, evidence notes and local-to-cloud migration.
5. Expand science guides and policy scenarios using reviewed sources.
6. Complete accessibility, performance, security and deployment verification.

All features in this specification are planned unless already visible in the current app. The current app has no cloud accounts or sync.

