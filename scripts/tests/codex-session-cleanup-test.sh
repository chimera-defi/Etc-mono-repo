#!/usr/bin/env bash
# Regression: codex-session-cleanup.sh must honour --max-age-hours. A fake ps
# on PATH supplies the process list; --dry-run means nothing is killed.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
CLEANUP="$REPO_ROOT/scripts/agenthost/codex-session-cleanup.sh"

tmp="$(mktemp -d)"
cleanup() { rm -rf -- "$tmp"; }
trap cleanup EXIT

mkdir -p "$tmp/bin"
cat > "$tmp/bin/ps" <<'FAKEPS'
#!/usr/bin/env bash
echo "  101 03:00:00 codex app-server --listen"
echo "  102 00:10:00 codex app-server --listen"
echo "  103 2-01:00:00 codex app-server --listen"
FAKEPS
chmod +x "$tmp/bin/ps"

run() { PATH="$tmp/bin:$PATH" bash "$CLEANUP" --dry-run "$@"; }

out="$(run --max-age-hours 2)"
echo "$out"
[[ "$out" == *"would kill: 101 103"* ]] || { echo "FAIL: --max-age-hours 2 should select the 3h and 2d processes"; exit 1; }

out="$(run)"
echo "$out"
[[ "$out" == *"would kill: 103"* ]] || { echo "FAIL: default 24h threshold should select only the 2-day process"; exit 1; }

echo "PASS codex-session-cleanup max-age regression"
