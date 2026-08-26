#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "==> Pulling latest changes"
git pull

echo "==> Building and restarting container"
docker compose up -d --build

echo "==> Cleaning up dangling images"
docker image prune -f

echo "==> Done. Current status:"
docker compose ps
