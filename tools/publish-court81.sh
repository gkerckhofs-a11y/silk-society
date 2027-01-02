#!/usr/bin/env bash
# Run from the validated checkout. This deploys only the social service.
set -euo pipefail
cd "$(dirname "$0")/../server/court81"
project=silk-society
region=europe-west1
source_id=c5b7bcd6e85a72d753493ae2a263914c2288e43e
sha256sum --check <<'HASHES'
5a1220bc5dc2c7813f22a880c1c70ecf95ee53f358f94e7cabe791dd39fae4a3  engine.cjs
a247dcf02daec30936cea7ef398ba6501cb83b2f05be4d5af811a2df47d8988c  index.js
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
