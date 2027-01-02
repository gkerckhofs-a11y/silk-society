#!/usr/bin/env bash
# Run from the validated checkout. This deploys only the social service.
set -euo pipefail
cd "$(dirname "$0")/../server/court81"
project=silk-society
region=europe-west1
source_id=0.84.0
sha256sum --check <<'HASHES'
1068672a487035094cef0861fb6b2f7937f12c2ec45b77d1c6001cfc0bbb7a6a  engine.cjs
63d4e755bffbc580f900177caa082ca7c4e5db0fd8a68466cffdb6e3a53a543b  index.js
2778198f71a8b0cf4781268b9aa7ae9a921e005ad1fb36cd72edd150dba6afde  package.json
HASHES
test "$(gcloud projects describe "$project" --format='value(projectNumber)')" = 563266151591
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
cp index.js engine.cjs package.json "$dir/"
echo "Silk Society · court81 · $region · Code $source_id"
echo "Service HTTP public avec contrôle du jeton Firebase dans la fonction. Projet Blaze, coûts possibles. Aucune modification du site ni de Play."
read -r -p "Déployer ce service ? [oui/N] " confirm
test "$confirm" = oui
gcloud functions deploy court81 --project="$project" --gen2 --region="$region" --runtime=nodejs22 --entry-point=court81 --source="$dir" --trigger-http --allow-unauthenticated --min-instances=0 --max-instances=2 --memory=256MiB --timeout=30s
url="https://europe-west1-silk-society.cloudfunctions.net/court81"
test "$(curl -sS -X OPTIONS -H 'Origin: https://silksociety.app' -w '%{http_code}' -o /dev/null "$url")" = 204
test "$(curl -sS -H 'Origin: https://silksociety.app' -H 'Content-Type: application/json' --data '{}' "$url")" = '{"error":"auth"}'
echo "Service joignable, appel sans jeton refusé. Tester sur deux appareils."
