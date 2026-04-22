#!/usr/bin/env bash
# One-shot setup for playwright-workshop: Node deps + Playwright browsers.
# Usage: ./setup.sh   OR   bash setup.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

echo "==> Project: $ROOT"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js is not installed. Install from https://nodejs.org/" >&2
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "Error: npm is not installed (it ships with Node.js)." >&2
  exit 1
fi

echo "==> Node $(node --version) | npm $(npm --version)"

if [[ -f package-lock.json ]]; then
  echo "==> npm ci (reproducible install from lockfile)"
  npm ci
else
  echo "==> npm install"
  npm install
fi

echo "==> Install Playwright browsers (chromium + firefox, matches playwright.config.ts)"
npx playwright install chromium firefox

echo "==> Smoke test (excludes intentional failure demos)"
npm test

echo "==> Done. Next:"
echo "    cd \"$ROOT\""
echo "    npm run codegen -- https://playwright.dev"
echo "    npm test"
