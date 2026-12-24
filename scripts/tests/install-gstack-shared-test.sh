#!/usr/bin/env bash
# Regression: install-gstack-shared.sh must not delete an existing GSTACK_DIR
# that is not a plain git checkout (no .git dir), e.g. a non-git directory or a
# git worktree whose .git is a file. GSTACK_REPO points at a missing path so the
# test never reaches the network.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
INSTALL="$REPO_ROOT/scripts/skills/install-gstack-shared.sh"

tmp="$(mktemp -d)"
cleanup() { rm -rf -- "$tmp"; }
trap cleanup EXIT

run_case() {
  local label="$1" gstack="$tmp/$2"
  mkdir -p "$tmp/home"
  set +e
  HOME="$tmp/home" GSTACK_DIR="$gstack" GSTACK_REPO="$tmp/no-such-repo" \
    bash "$INSTALL" >"$tmp/out" 2>&1
  local status=$?
  set -e
  [[ "$status" -ne 0 ]] || { echo "FAIL($label): install unexpectedly succeeded"; cat "$tmp/out"; exit 1; }
  [[ -f "$gstack/unlanded-notes.txt" ]] || { echo "FAIL($label): user file deleted by install script"; cat "$tmp/out"; exit 1; }
  echo "ok($label): exit $status, user file preserved"
}

mkdir -p "$tmp/plain"
echo "keep me" > "$tmp/plain/unlanded-notes.txt"
run_case "non-git dir" plain

mkdir -p "$tmp/worktree"
echo "keep me" > "$tmp/worktree/unlanded-notes.txt"
echo "gitdir: $tmp/elsewhere" > "$tmp/worktree/.git"
run_case "worktree .git file" worktree

echo "PASS install-gstack-shared regression"
