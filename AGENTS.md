# AGENTS.md

## Purpose

This repository is an educational and experimental project for studying software development with AI tools. Preserve critical thinking, validate generated changes, and keep course exercises easy to understand and review.

The repository context, objectives, and study scope are documented in `README.md`.

## Technology

- Next.js App Router
- React
- TypeScript with strict compiler settings
- Plain CSS
- npm with `package-lock.json`
- Vercel-compatible configuration

Use the versions and scripts declared in `package.json` and `package-lock.json`. Do not infer framework behavior from knowledge of older Next.js or React releases.

## Repository layout

- `app/` contains application routes and UI.
- `app/layout.tsx` defines the required root layout and shared document structure.
- `app/page.tsx` contains the root route.
- `app/globals.css` contains global styles.
- `public/` is the conventional location for static assets when it is used.
- `README.md` describes the educational purpose and study scope.
- `vercel.json` contains deployment configuration.

Use the Next.js App Router conventions: folders define route segments, `page.tsx` exposes a route, and `layout.tsx` provides shared UI.

## Development commands

- `npm run dev` starts the development server on `0.0.0.0`.
- `npm run build` creates a production build.
- `npm run start` starts the production server on `0.0.0.0`.

When dependencies or framework APIs change, update the lockfile through npm and validate the resulting build.

## Code quality and formatting

- Run `npm run lint` to check code with ESLint and the Next.js Core Web Vitals and TypeScript rules.
- Use `npm run lint:fix` to apply safe ESLint fixes, then review the resulting changes.
- Run `npm run format` to format project files with Prettier and `npm run format:check` to verify formatting.
- Keep formatting and linting as separate checks; run both when validating code changes.
- The Husky pre-commit hook uses lint-staged to run ESLint and Prettier on staged source files; review and include any automatic fixes.

## Working conventions

- Make small, focused, complete changes.
- Preserve existing behavior unless the task explicitly requires a change.
- Use TypeScript and keep strict type safety.
- Prefer existing file structure and simple, readable implementations.
- Keep user-facing text and metadata consistent with the project's Portuguese-Brazilian context when applicable.
- Do not add dependencies or tooling without a clear need.
- Update directly related documentation when behavior or project conventions change.
- Remove temporary debugging code and generated artifacts from source changes.
- Never commit secrets or environment files containing credentials.

## GitHub Flow

- Before starting work, update `main` from `origin` with a fast-forward-only pull, then create a dedicated branch from that updated `main`.
- Do not commit work directly to `main`; push the dedicated branch and submit changes through a pull request targeting `main`.
- After the pull request is merged, delete both the remote branch and its local branch.

## Validation

Before finishing an implementation, run the smallest relevant validation:

1. Use the project's scripts and existing test or lint tooling when available.
2. Run `npm run build` for Next.js or routing changes.
3. Confirm the affected behavior locally when practical.
4. Report any validation that could not be completed.

Do not claim that tests passed if no test command was run.

## End-to-end route tests

- Every route must have an end-to-end test that sends a request to a real Next.js server and exercises the real PostgreSQL database running in Docker. Do not mock the server or database in these tests.
- Start the local database with `docker compose up -d` before running the end-to-end tests.

## Next.js documentation

The installed Next.js package is the source of truth for framework behavior in this repository.

Before changing App Router files or APIs, read the relevant guide under `node_modules/next/dist/docs/`. This is especially important for layouts, pages, routing, metadata, Server and Client Components, caching, and dynamic parameters.

Because dependencies are ignored and may be reinstalled, prefer the documentation requirement over copying version-specific examples into source instructions.

## AI-assisted workflow

- Understand the request and inspect the relevant code before editing.
- Before starting a React, Next.js or performance task, check `.agents/skills/` for a relevant installed skill and read the matching `SKILL.md` before implementation.
- When applicable, apply the skill's instructions and its linked rule files; do not rely only on general framework knowledge.
- If a skill is listed in `.agents/skills/` but is not available through the skill loader, read it directly from the workspace and state that it was applied from the local file.
- Re-check available skills whenever the task type changes (for example, from React UI work to GitHub or browser automation).
- Separate durable repository conventions from session-specific observations.
- Keep session-specific progress, decisions, and temporary plans out of this file.
- Review generated code for correctness, security, maintainability, and unintended behavior.
- Use the repository's own conventions and documentation instead of assuming patterns from another project.
- If requirements are ambiguous and affect implementation behavior, ask before making a significant assumption.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
