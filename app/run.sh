#!/bin/sh
set -e
cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  npm install
fi

# The Onyx demo (onyx.html) reads the gem's build output, which isn't committed
if [ ! -d ../gems/onyx/dist ]; then
  (cd ../gems/onyx && npm install && npm run build)
fi

npm run dev
