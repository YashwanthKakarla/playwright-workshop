# Playwright CLI Workshop

Personal reference for generating, configuring, and debugging web UI automation with Playwright, plus light use of AI assistants for tests and debugging.

**Locator tooling:** [SelectorsHub](https://selectorshub.com/selectorshub/) — browser extension to generate and verify Playwright locators, XPath, and CSS (including shadow DOM and iframes).

---

## Objective

Use the Playwright CLI to generate, configure, and debug tests. Use an AI coding assistant (for example Claude Code) at a basic level to extend tests and interpret failures.

## Prerequisites

- **Node.js** installed ([nodejs.org](https://nodejs.org/))
- **npm** (bundled with Node)

## Introduction

[Playwright](https://playwright.dev/) is an open-source end-to-end testing framework from Microsoft. It drives real browsers to automate clicks, forms, and navigation the way a user would.

## Core Concepts

| Topic | Summary |
| --- | --- |
| **Tests** | Live in `*.spec.ts` files; use `test()` and `expect()` from `@playwright/test`. |
| **Locators** | Find elements; prefer `getByRole()` and `getByLabel()` over raw CSS when possible. |
| **Actions** | `click()`, `fill()`, `press()`, `selectOption()`, etc. |
| **Assertions** | `toBeVisible()`, `toHaveURL()`, `toHaveText()`, `toContainText()`, etc. |
| **Configuration** | `playwright.config.ts` — browsers, timeouts, `baseURL`, reporters, parallelism, projects. |

## Installation

```bash
mkdir playwright-testing && cd playwright-testing
npm init playwright@latest
# Equivalent non-interactive scaffold (this repo):
# npm create playwright@latest <folder> -- --quiet --browser=chromium --lang=ts
```

When prompted, typical choices:

- **TypeScript** or JavaScript (TypeScript is default)
- **Tests folder** — default `tests` (or `e2e` if `tests` exists)
- **GitHub Actions** — recommended for CI (adds a workflow under `.github/workflows/` that runs `npx playwright test` on push/PR)
- **Install browsers** — yes (or run `npx playwright install` later)

This repo was already scaffolded with `npm create playwright@latest`.

## What’s Installed

Playwright downloads browser binaries and creates a scaffold like this (exact files depend on options chosen at init):

```text
playwright.config.ts    # Test configuration
package.json
package-lock.json       # Or yarn.lock / pnpm-lock.yaml
tests/
  example.spec.ts       # Minimal starter (this repo also has exercise*.spec.ts)
```

- **`playwright.config.ts`** — browsers, timeouts, retries, projects, reporters, parallelism, `use` defaults.
- **`tests/`** — starter tests; in existing projects, dependencies are added to your current `package.json`.

## Generating Tests with Codegen

```bash
npx playwright codegen <url>
```

- Opens a browser at `<url>`.
- Perform the UI flow; Playwright records actions and suggested locators.
- Copy the generated script into your spec file and refine assertions.

**Why codegen?** There is no built-in “export locators for this workflow” without recording. AI can infer locators from HTML, but that can be slower and more expensive than codegen plus small edits. [SelectorsHub](https://selectorshub.com/selectorshub/) helps validate and refine selectors in the browser.

Scripts can follow default spec style or be adapted to BDD-style steps if your team uses that.

## Generating Tests with Claude (or similar)

Provide:

1. The user story or acceptance criteria.
2. Optional: codegen output as a starting point.

Ask for resilient locators (`getByRole`, labels), explicit waits avoided in favor of auto-waiting, and clear assertions.

## Locators (built-in)

- `page.getByRole()` — roles and accessible names.
- `page.getByText()` — visible text.
- `page.getByLabel()` — form controls by label.
- `page.getByPlaceholder()` — placeholder text.
- `page.getByAltText()` — images.
- `page.getByTitle()` — `title` attribute.
- `page.getByTestId()` — `data-testid` (attribute name is configurable).
- `page.locator()` — CSS / XPath string (escape hatch).

See [Other locators](https://playwright.dev/docs/other-locators) in the Playwright docs for advanced cases.

## Debugging with Screenshots and Videos

In `playwright.config.ts`, under `use`:

```ts
use: {
  baseURL: process.env.BASE_URL ?? 'https://playwright.dev',
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
  actionTimeout: 15_000,
},
```

If your internal slides used a private training URL as `baseURL`, set `BASE_URL` to your own environment when you automate it. This repo defaults to Playwright’s public site so clones run without VPN or credentials.

| Option | Values / notes |
| --- | --- |
| `screenshot` | `'off'`, `'on'`, `'only-on-failure'` |
| `trace` | `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'` |
| `video` | `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'` |

After failures: check `test-results/`, or run `npx playwright show-report` for HTML report with screenshots and video.

## Debugging with `--debug`

```bash
npx playwright test path/to/spec.ts --debug
```

Runs headed with the Inspector (step through, explore locators).

## Configuration and CLI Options

CLI flags **override** the same settings in config when both apply.

### Common options (config and CLI)

| Config | CLI | Description |
| --- | --- | --- |
| `forbidOnly` | `--forbid-only` | Fail if `test.only` present |
| `fullyParallel` | `--fully-parallel` | Parallelize across files |
| `globalTimeout` | `--global-timeout <ms>` | Max time for full run |
| `grep` | `-g`, `--grep <regex>` | Filter by test title |
| `grepInvert` | `--grep-invert <regex>` | Exclude by title |
| `ignoreSnapshots` | `--ignore-snapshots` | Skip snapshot checks |
| `maxFailures` | `--max-failures <N>` | Stop after N failures |
| `outputDir` | `--output <dir>` | Artifact directory |
| `repeatEach` | `--repeat-each <N>` | Repeat each test N times |
| `reporter` | `--reporter <name>` | Reporter(s) |
| `retries` | `--retries <N>` | Flake retries |
| `shard` | `--shard cur/total` | Sharding |
| `timeout` | `--timeout <ms>` | Per-test timeout |
| `workers` | `-j`, `--workers <N>` | Parallel workers |
| `updateSnapshots` | `-u`, `--update-snapshots` | Update snapshots |
| `tsconfig` | `--tsconfig <path>` | TypeScript project |
| `failOnFlakyTests` | `--fail-on-flaky-tests` | Fail if flaky detected |
| `use.trace` | `--trace <mode>` | Trace mode |
| `quiet` | `--quiet` | Less stdout |

**Often used in config:** reporter, video, screenshot, retries, timeout.

**Often used on CLI:** `--last-failed`, `--workers`.

### Config-only options

These are set in `playwright.config.ts` only (no single CLI flag for each):

| Option | Description |
| --- | --- |
| `testDir` | Directory to scan for test files |
| `testMatch` / `testIgnore` | Glob or regex to include or exclude test files |
| `globalSetup` / `globalTeardown` | Modules run once before / after all tests |
| `preserveOutput` | When to keep artifacts (`always`, `never`, `failures-only`) |
| `reportSlowTests` | Threshold and count for slow-test reporting |
| `snapshotDir` / `snapshotPathTemplate` | Control where snapshot files live |
| `webServer` | Launch dev server(s) before tests |
| `expect` | Assertion defaults (timeout, screenshot thresholds) |
| `projects` | Array of project configs (and optional dependencies between projects) |
| `use` | Browser / context defaults: `baseURL`, `headless`, `viewport`, `locale`, `geolocation`, `screenshot`, `video`, `proxy`, `storageState`, etc. |
| `metadata` | Key-value pairs attached to reports |
| `respectGitIgnore` | Skip files matched by `.gitignore` |

### CLI-only flags

| Flag | Description |
| --- | --- |
| `-c`, `--config <file>` | Path to config file |
| `--debug` | Run with Inspector (`PWDEBUG=1`, headed, 1 worker) |
| `--headed` | Visible browsers (config equivalent: `use.headless: false`) |
| `--list` | List tests without running |
| `--last-failed` | Re-run tests that failed in the previous run |
| `--no-deps` | Skip project dependencies |
| `--only-changed [ref]` | Run only changed test files |
| `--pass-with-no-tests` | Exit 0 if no tests are found |
| `--ui`, `--ui-host`, `--ui-port` | Interactive UI mode (and bind options) |
| `--browser <name>` | Select browser by name (in config you usually use `projects` instead) |
| `-x` | Shorthand for `--max-failures=1` |

## Environment-Specific Config

```ts
use: {
  baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
},
```

```bash
BASE_URL=https://staging.example.com npx playwright test
BASE_URL=https://example.com npx playwright test --grep @smoke
```

Use read-only smoke flows against production.

---

## Hands-on exercises (files in `tests/`)

### Exercise 1 — Record and run your first test

1. Start an app locally or use `https://playwright.dev`.
2. `npx playwright codegen https://playwright.dev`
3. Record a short flow; save code to `tests/exercise1.spec.ts` (replace the starter body if you like).
4. `npx playwright test tests/exercise1.spec.ts --headed`

### Exercise 2 — Write a test with Claude Code

Ask your assistant to open `https://playwright.dev`, open **Docs**, and assert you reached the documentation (for example URL contains `/docs/` and the **Installation** heading is visible). The homepage hero text changes over time; the intro doc is stable for assertions.

### Exercise 3 — Screenshots and video on failure

1. Confirm `screenshot` / `video` in `playwright.config.ts` (already set in this repo).
2. Run: `npx playwright test tests/exercise3-failure.spec.ts`
3. Inspect `test-results/` and `npx playwright show-report`.

Default `npm test` **excludes** this failing demo; use `npm run test:all` to run everything.

### Exercise 4 — Debug a failing test

1. See `tests/exercise4-debug.spec.ts` (wrong locator on purpose).
2. Run the test, capture the error, paste into your AI assistant for explanation.
3. Run with `npx playwright test tests/exercise4-debug.spec.ts --debug` to confirm.

### Exercise 5 — Second browser

Firefox is enabled as a second **project** in `playwright.config.ts`.

```bash
npx playwright test --project=firefox
```

`tests/exercise5-firefox.spec.ts` is a small smoke test for any project.

---

## Quick reference

| Command | Action |
| --- | --- |
| `npx playwright test` | Run all tests |
| `npx playwright test --debug` | Inspector |
| `npx playwright test --ui` | UI mode |
| `npx playwright test --headed` | Headed browsers |
| `npx playwright test --trace=on` | Always trace |
| `npx playwright show-report` | HTML report |
| `npx playwright show-trace <file>` | Open trace |
| `npx playwright codegen <url>` | Record |
| `npx playwright install` | Install browsers |
| `npx playwright --version` | Version |

---

## Scripts in this repo

| Script | Purpose |
| --- | --- |
| `npm test` | All tests except intentional failure demos |
| `npm run test:all` | Full suite including failure demos |
| `npm run test:headed` | Headed default grep |
| `npm run test:ui` | UI mode |
| `npm run test:chromium` / `test:firefox` | Single project |
| `npm run codegen` | `playwright codegen` |
| `npm run report` | `playwright show-report` |
