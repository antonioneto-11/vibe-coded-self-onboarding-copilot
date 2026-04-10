#!/usr/bin/env bash
set -euo pipefail

S3_BUCKET="onboarding-prototypes-dev"
REGION="ca-central-1"
PROFILE="dealmaker_dev"

echo "=== Building ==="
npm run build

echo "=== Deploying to S3 ==="
aws s3 sync build/ "s3://$S3_BUCKET" --delete --profile "$PROFILE" --region "$REGION"

echo "=== Done ==="
echo "  http://$S3_BUCKET.s3-website.$REGION.amazonaws.com"
echo "  https://onboarding.dealmaker-labs.com"
