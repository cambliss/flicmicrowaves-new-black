#!/usr/bin/env bash
# Build public site + admin and (re)start the service. Run from anywhere.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"       && npm ci && npm run build
cd "$ROOT/admin" && npm ci && npm run build
cd "$ROOT/backend" && npm ci --omit=dev
sudo systemctl restart flic-website 2>/dev/null || echo "service not installed yet; see deploy/README-LAN.md"
