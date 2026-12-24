#!/usr/bin/env bash
# Regression test: the backup archive must not exist with a group/world-readable
# mode at any point. A stub tar records the archive mode at the moment it is
# created (honouring the umask), then runs the real tar.
set -euo pipefail

SCRIPT="${BACKUP_SCRIPT:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/backup_monad_config.sh}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$TMP/src" "$TMP/bin" "$TMP/dest"
echo "validator-config" > "$TMP/src/config.toml"

cat > "$TMP/bin/tar" <<'STUB'
#!/usr/bin/env bash
set -euo pipefail
archive=""
prev=""
for a in "$@"; do
  if [[ "$prev" == "-czf" ]]; then archive="$a"; fi
  prev="$a"
done
touch "$archive"
stat -c %a "$archive" > "$MODE_FILE"
exec "$REAL_TAR" "$@"
STUB
chmod +x "$TMP/bin/tar"

REAL_TAR="$(command -v tar)"
export REAL_TAR MODE_FILE="$TMP/mode"

(
  umask 022
  PATH="$TMP/bin:$PATH" SRC="$TMP/src" DEST_DIR="$TMP/dest" bash "$SCRIPT" >/dev/null
)

mode="$(cat "$TMP/mode")"
if [[ "$mode" != "600" ]]; then
  echo "FAIL: backup archive was created with mode $mode (expected 600 from the start)" >&2
  exit 1
fi
echo "backup-monad-config-test: ok"
