#!/bin/bash
# Static export build for GitHub Pages (demo mode). The repository contains
# server API route handlers which cannot be statically exported, so they are
# temporarily stashed for the duration of the build and restored afterwards —
# including on failure (trap). The running dev server is untouched (isolated
# distDir). Output lands in out/.
set -euo pipefail
cd "$(dirname "$0")/.."

STASH=".api-stash"
restore() {
  if [ -d "$STASH" ]; then
    mv "$STASH" src/app/api
    echo "api routes restored"
  fi
}
trap restore EXIT

if [ -d src/app/api ]; then
  mv src/app/api "$STASH"
  echo "api routes stashed for export"
fi

export STATIC_EXPORT=1
export NEXT_PUBLIC_DEMO=1
export PAGES_BASE_PATH="${PAGES_BASE_PATH:-/zabanandan}"
rm -rf out .next-export
bunx next build
# Next 16 Turbopack writes the export into distDir (.next-export) — sync to out/
rm -rf out
mkdir -p out
cp -r .next-export/. out/
echo "export OK: out/ ready"
