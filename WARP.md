# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Common commands

- Development server (uses Turbopack): `npm run dev`
- Production build (Turbopack): `npm run build`
- Start production server: `npm run start`
- Lint: `npm run lint`
  - ESLint flat config extends: next/core-web-vitals, next/typescript
  - Ignored paths: node_modules/**, .next/**, out/**, build/**, next-env.d.ts
- Tests: No test runner is configured in this repo (no jest/vitest config or scripts). There is no "run a single test" command. If tests are added later, they should introduce a test script.

## Architecture and structure

- Framework: Next.js 15 App Router with TypeScript and React 19
- Source: `src/app/`
  - RootLayout: `src/app/layout.tsx` (exports metadata; uses next/font with Geist and Geist_Mono)
  - Home route: `src/app/page.tsx`
- Styling: Tailwind CSS v4 via @tailwindcss/postcss (postcss.config.mjs)
  - Global styles are imported from `src/app/globals.css` in layout.tsx
- TypeScript: tsconfig.json (strict mode, moduleResolution: bundler, noEmit; paths alias @/* → ./src/*)
- Next config: next.config.ts is currently default (no custom options)
- Public assets: SVGs in /public used by the starter page

## Docs and rules

- From README: Start with `npm run dev` and edit `src/app/page.tsx` to change the first page.
- No CLAUDE, Cursor, or Copilot instruction files are present.

## Environment and tooling

- Package manager: npm (package-lock.json is committed). Others may work but are not committed here.
- macOS and zsh are common, but not required by this repo.