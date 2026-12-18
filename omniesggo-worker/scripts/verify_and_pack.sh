#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
npm run typecheck
npm run test:all
mkdir -p dist_releases
ARCHIVE="dist_releases/omniesggo-worker_release_$(date +%Y%m%d_%H%M%S).tar.gz"
tar -czf "$ARCHIVE" --exclude=node_modules --exclude=.git --exclude=.dev.vars --exclude=dist_releases .
echo "packed: $ARCHIVE"
