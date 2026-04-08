#!/usr/bin/env bash
# sync-catalyst.sh
#
# Syncs the Catalyst component library snapshot from the DealMaker main repo
# into this standalone prototype repo.
#
# Usage:
#   ./sync-catalyst.sh                          # assumes dealmaker-rails is at ../dealmaker-rails
#   ./sync-catalyst.sh /path/to/dealmaker-rails

set -euo pipefail

MAIN_REPO="${1:-../dealmaker-rails}"
FRONTEND="$MAIN_REPO/application/app/frontend"

# Validate source
if [ ! -d "$FRONTEND" ]; then
  echo "Error: Could not find frontend directory at $FRONTEND"
  echo ""
  echo "Usage: ./sync-catalyst.sh /path/to/dealmaker-rails"
  echo ""
  echo "Make sure dealmaker-rails is cloned locally and the path is correct."
  exit 1
fi

echo "Syncing component library from: $MAIN_REPO"
echo ""

rsync -a --delete "$FRONTEND/Catalyst/"    ./catalyst/           && echo "  catalyst/              synced"
rsync -a --delete "$FRONTEND/components/"  ./frontend-components/ && echo "  frontend-components/   synced"
rsync -a --delete "$FRONTEND/utility/"     ./frontend-utility/    && echo "  frontend-utility/      synced"
rsync -a --delete "$FRONTEND/types/"       ./frontend-types/      && echo "  frontend-types/        synced"

echo ""
echo "Done. Review changes with:"
echo "  git diff --stat"
echo ""
echo "When ready to commit:"
echo "  git add catalyst/ frontend-components/ frontend-utility/ frontend-types/"
echo "  git commit -m \"Sync Catalyst components from dealmaker-rails ($(date +%Y-%m-%d))\""
