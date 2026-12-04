#!/bin/sh
set -e
cd "$(dirname "$0")"

# Fail before installing anything: the Onyx demo's build needs Node >= 22.18 (see README)
if ! node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 22 || (a === 22 && b >= 18) ? 0 : 1)'; then
  echo "This app needs Node >= 22.18; found $(node --version)." >&2
  exit 1
fi

if [ ! -d node_modules ]; then
  npm install
fi

npm run dev
