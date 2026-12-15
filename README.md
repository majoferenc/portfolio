# Marian Ferenc Portfolio

My personal portfolio and technical blog built with Next.js!

## Requirements

- [Bun](https://bun.com/docs/installation)
- Node.js 24 or newer

## Local development

```bash
bun install
bun run dev
```

Open <http://localhost:3000>.

## Quality checks

```bash
bun run format:check    # Verify formatting
bun run lint            # Run ESLint
bun run typecheck       # Run TypeScript without emitting files
bun run test:run        # Run unit and component tests once
bun run test:coverage   # Run tests with an HTML and LCOV coverage report
bun run check           # Run the complete local CI suite
```

## Storybook

```bash
bun run storybook
```

Open <http://localhost:6006>. To verify the static Storybook build, run:

```bash
bun run build-storybook
```

## Production build

```bash
bun run build
bunx serve out -s -l 8080
```

The Next.js static export is written to `out/`.

## Git hooks

Husky installs the repository hooks when `bun install` runs. Before every commit, lint-staged formats and lints staged files, then the hook runs the complete ESLint, TypeScript, and unit-test checks.

To run the same checks manually:

```bash
bun run check:commit
```

## Continuous integration

GitHub Actions checks formatting, linting, types, unit-test coverage, Storybook and the production build. Pushes to `main` also publish the static export to GitHub Pages.
