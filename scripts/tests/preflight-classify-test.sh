#!/usr/bin/env bash
# Regression test: a sibling directory whose name starts with the repo root
# (e.g. repo-old next to repo) must be classified as machine-scoped.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLASSIFY="$SCRIPT_DIR/../workflow/preflight-classify.sh"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$TMP/repo" "$TMP/repo-old"
git -C "$TMP/repo" init -q

out="$(cd "$TMP/repo" && bash "$CLASSIFY" "$TMP/repo-old/x.txt" "$TMP/repo/a.txt")"

if [[ "$out" != *"machine: $TMP/repo-old/x.txt"* ]]; then
  echo "FAIL: sibling dir repo-old/x.txt not classified as machine-scoped:" >&2
  echo "$out" >&2
  exit 1
fi
if [[ "$out" != *"repo:    $TMP/repo/a.txt"* ]]; then
  echo "FAIL: file inside the repo not classified as repo-scoped:" >&2
  echo "$out" >&2
  exit 1
fi
echo "preflight-classify-test: ok"
