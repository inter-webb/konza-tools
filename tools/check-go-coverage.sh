#!/usr/bin/env bash
# Fails when total backend test coverage is below the minimum.
# Usage, from backend/: go test ./... -coverpkg=./... -coverprofile=coverage.out && bash ../tools/check-go-coverage.sh 85
set -euo pipefail
total=$(go tool cover -func=coverage.out | awk '/^total:/ { sub(/%/, "", $3); print $3 }')
[ -n "$total" ] || { echo "FAIL no coverage total found"; exit 1; }
echo "backend coverage: ${total}% (minimum $1%)"
awk -v got="$total" -v min="$1" 'BEGIN { exit !(got + 0 >= min + 0) }'
