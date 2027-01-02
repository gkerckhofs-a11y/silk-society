#!/usr/bin/env bash
# Run from the validated checkout. This deploys only the social service.
set -euo pipefail
cd "$(dirname "$0")/../server/court81"
project=silk-society
region=europe-west1
source_id=0.83.0
sha256sum --check <<'HASHES'
4d2466f8f49cf95087358418d4eb6ad5c1a4c95e305fc303417f6c25ecac4562  engine.cjs
50439d9da1d381b789afc6ba3e1ce77bd7bae20b2bb9b857b18283e3295a0f28  index.js
1e0fb2aea9a2ed915c314d71682ee2bab1daacd57f0c1487f002ea25bdeaee55  package.json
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
