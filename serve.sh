#!/usr/bin/env bash
cd "$(dirname "$0")"
echo
echo "  Serving at http://localhost:8000  (Ctrl+C to stop)"
echo
if command -v python3 >/dev/null; then python3 -m http.server 8000
elif command -v python >/dev/null; then python -m http.server 8000
elif command -v npx >/dev/null; then npx --yes serve -l 8000 .
else echo "  No Python or Node found. Open index.html directly instead."; fi
