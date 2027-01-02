#!/usr/bin/env bash
# Run from the validated checkout. This deploys only the social service.
set -euo pipefail
cd "$(dirname "$0")/../server/court81"
project=silk-society
region=europe-west1
source_id=0.83.0
sha256sum --check <<'HASHES'
4d2466f8f49cf95087358418d4eb6ad5c1a4c95e305fc303417f6c25ecac4562  engine.cjs
b2e41265ee57e2cab4b807055143a86977889ea07b71c5bc60809074355e9b35  index.js
7f2cff0848c191d350203b9a357804f62a5904026a74f5cb26872865fea0a5c8  package.json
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
