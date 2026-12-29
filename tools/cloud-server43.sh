#!/usr/bin/env bash
# Google Cloud Shell. Déploiement ciblé, sans secret exporté ni activation de ventes.
set -euo pipefail
cd "$(dirname "$0")/.."
project=silk-society
number=563266151591
region=europe-west1
service=silk-wallet43
account="$service@$project.iam.gserviceaccount.com"
role=silkWallet43
permissions=datastore.databases.get,datastore.entities.get,datastore.entities.create,datastore.entities.update,firebaseauth.users.get
[[ $(gcloud projects describe "$project" --format='value(projectNumber)') == "$number" ]] || { echo "Projet inattendu"; exit 1; }
[[ $(gcloud billing projects describe "$project" --format='value(billingEnabled)') =~ ^[Tt]rue$ ]] || { echo 'Facturation non confirmée'; exit 1; }
python3 tools/server43.py
cd dist/functions43
(
 cd functions
 npm ci --omit=dev --ignore-scripts --no-fund --no-audit
 GCLOUD_PROJECT="$project" node - <<'JS'
const {wallet43}=require('./server/function43.cjs'),e=wallet43.__endpoint;
require('node:assert').ok(e.maxInstances===1&&e.minInstances===0&&e.region[0]==='europe-west1'&&e.serviceAccountEmail==='silk-wallet43@silk-society.iam.gserviceaccount.com');
JS
)
gcloud services enable cloudfunctions.googleapis.com run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com iam.googleapis.com androidpublisher.googleapis.com --project="$project"
active=$(gcloud functions list --project="$project" --regions="$region" --filter='name:wallet43' --format='value(name)')
if [[ -n "$active" ]]; then
  existing=$(gcloud functions describe wallet43 --v2 --region="$region" --project="$project" --format='value(serviceConfig.serviceAccountEmail)')
  [[ "$existing" == "$account" ]] || { echo 'Fonction homonyme à examiner'; exit 1; }
fi
if ! gcloud iam service-accounts describe "$account" --project="$project" >/dev/null 2>&1; then
 gcloud iam service-accounts create "$service" --display-name='Silk Society wallet43 test' --project="$project"
fi
[[ $(gcloud iam service-accounts describe "$account" --project="$project" --format='value(displayName)') == 'Silk Society wallet43 test' ]] || { echo 'Compte de service inattendu'; exit 1; }
if ! gcloud iam roles describe "$role" --project="$project" >/dev/null 2>&1; then
 gcloud iam roles create "$role" --title='Silk Society wallet43 test' --stage=GA --permissions="$permissions" --project="$project"
fi
gcloud iam roles describe "$role" --project="$project" --format=json | python3 -c 'import json,sys
r=json.load(sys.stdin)
if sorted(r["includedPermissions"])!=sorted(sys.argv[1].split(",")) or r.get("deleted"):sys.exit("Rôle inattendu")' "$permissions"
gcloud projects add-iam-policy-binding "$project" --role="projects/$project/roles/$role" --member="serviceAccount:$account" --condition=None >/dev/null
# Cloud Shell fournit les identifiants Google par défaut. Ne pas utiliser --force.
npx --yes firebase-tools@16.0.0 deploy --project "$project" --only functions:silk43:wallet43
gcloud functions describe wallet43 --project="$project" --v2 --region="$region" --format=json | python3 -c 'import json,sys
f=json.load(sys.stdin)
s=f["serviceConfig"]
if f["state"]!="ACTIVE" or s.get("minInstanceCount",0)!=0 or s["maxInstanceCount"]!=1 or s["serviceAccountEmail"]!=sys.argv[1]:sys.exit("Contrôler la configuration dans Firebase")' "$account"
url=https://europe-west1-silk-society.cloudfunctions.net/wallet43
code=$(curl -sS --max-time 60 -o probe.json -w '%{http_code}' -H 'Origin: https://silk-society.web.app' -H 'Content-Type: application/json' --data '{"action":"restore"}' "$url")
[[ "$code" == 401 ]] && grep -q '"error":"auth"' probe.json || { echo "Vérification du refus anonyme non concluante (HTTP $code)"; exit 1; }
echo 'wallet43 active. Accès anonyme refusé. Aucun compte testeur ajouté et aucun paiement réel activé.'
