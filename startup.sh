#!/bin/sh
# Restart contract: brings the dev server back after a hibernate/revive and is
# safe to run at any time.
#
#   sh startup.sh
#
# Idempotent: exits immediately when something already answers on :8080, and
# backgrounds the dev server otherwise so it returns at once. Everything is
# relative to this file, so the checkout can live anywhere (the old version
# hard-coded /workspace).
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$ROOT"

LOG_DIR="$ROOT/.runtime"
mkdir -p "$LOG_DIR"

healthy() {
  if command -v curl >/dev/null 2>&1; then
    curl -sf -o /dev/null --max-time 2 http://127.0.0.1:8080/
  else
    node -e "fetch('http://127.0.0.1:8080/').then((r)=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
  fi
}

# Migrations are additive and idempotent; without DATABASE_URL the script no-ops.
node scripts/migrate.mjs >>"$LOG_DIR/migrate.log" 2>&1 || true

if healthy; then
  exit 0
fi

# Free a stale preview server before starting a fresh one.
node scripts/preview.mjs stop >>"$LOG_DIR/preview.log" 2>&1 || true

# Serve the Flutter web build output (Trosmos OS launcher) on 0.0.0.0:8080.
export FLUTTER_WEB_ROOT="../_launcher_src/build/web"
nohup node scripts/serve-flutter.mjs >>"$LOG_DIR/dev.log" 2>&1 &
echo "[startup] Flutter web server starting on 0.0.0.0:8080 (log: $LOG_DIR/dev.log)"
