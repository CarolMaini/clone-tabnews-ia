# GitHub Copilot instructions

Read `AGENTS.md` before working in this repository. It contains the durable repository conventions and AI-assisted workflow.

## Project context

- This is an educational and experimental Next.js project for studying software development with AI.
- Preserve critical thinking, validate generated changes, and keep course exercises clear and reviewable.
- Use Next.js App Router, React, strict TypeScript, plain CSS, npm, and the versions declared in `package.json` and `package-lock.json`.
- Do not infer framework behavior from knowledge of older Next.js or React releases.

## Repository conventions

- Keep changes small, focused, complete, and easy to review.
- Prefer existing file structure and simple, readable implementations.
- Keep user-facing text and metadata consistent with the project's Portuguese-Brazilian context when applicable.
- Do not add dependencies or tooling without a clear need.
- Never commit secrets or environment files containing credentials.
- Keep session-specific progress and temporary plans out of repository instructions.

## Before implementation

- Inspect the relevant code and documentation before editing.
- Read the relevant guides under `node_modules/next/dist/docs/` for App Router APIs or framework behavior.
- If a requirement is ambiguous and affects implementation behavior, ask before making a significant assumption.

## Validation

- Use `npm run dev`, `npm run build`, and `npm run start` when relevant.
- Run `npm run build` for Next.js or routing changes.
- Run the smallest available test or lint command for the affected code.
- Confirm affected behavior locally when practical.
- Report validation that could not be completed and never claim unexecuted tests passed.
