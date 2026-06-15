#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "📦 Building SketchToArt..."
npx next build

echo "🔗 Creating standalone symlinks..."
STANDALONE=".next/standalone/projects/sketch-to-art"
NEXT_DIR="${STANDALONE}/.next"

# Remove stale links/dirs first
[ -L "${NEXT_DIR}/static" ] && rm "${NEXT_DIR}/static"
[ -d "${NEXT_DIR}/static" ] && rm -rf "${NEXT_DIR}/static"
[ -L "${STANDALONE}/public" ] && rm "${STANDALONE}/public"
[ -d "${STANDALONE}/public" ] && rm -rf "${STANDALONE}/public"

# Create fresh symlinks
ln -s "$(pwd)/.next/static" "${NEXT_DIR}/static"
ln -s "$(pwd)/public" "${STANDALONE}/public"

echo "✅ Build complete. Static/Public symlinks ready."

# Auto-restart if PM2 process exists
if pm2 describe sketch-to-art &>/dev/null; then
  echo "🔄 Restarting PM2 process..."
  pm2 restart sketch-to-art
  echo "✅ All done."
else
  echo "ℹ️  No PM2 process found. Start manually: pm2 start start-standalone.sh --name sketch-to-art"
fi
