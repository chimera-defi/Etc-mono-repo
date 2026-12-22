#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out
uv run --quiet --script audio/make.py data.json out/track.wav
