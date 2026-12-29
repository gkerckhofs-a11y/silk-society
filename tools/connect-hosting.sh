#!/usr/bin/env bash
# Configuration unique après choix et vérification du projet cible. Aucun accès aux données joueur.
set -euo pipefail
cd "$(dirname "$0")/.."
target="${1:-pilot}"
case "$target" in pilot|staging|production);;*) echo 'Cible attendue : pilot, staging ou production';exit 1;;esac
project=$(python3 - "$target" <<'PY'
import json,sys
x=json.load(open('config/environments.json'))[sys.argv[1]]
assert x['status'] in ('existing','configured') and x['projectId'] and x['hostingSite']
print(x['projectId'])
PY
)
number=$(gcloud projects describe "$project" --format='value(projectNumber)')
[[ "$number" =~ ^[0-9]+$ ]]
if [[ "$target" == pilot ]]; then [[ "$project" == silk-society && "$number" == 563266151591 ]];fi
pool=silk-source-ci
provider=github-actions
account_id=silk-source-publisher
account="${account_id}@${project}.iam.gserviceaccount.com"
repo_id=1512520252
condition="assertion.repository_id == '1512520252' && assertion.repository_owner_id == '331737602' && assertion.ref == 'refs/heads/main' && assertion.workflow_ref == 'gkerckhofs-a11y/silk-society/.github/workflows/publish.yml@refs/heads/main' && assertion.event_name == 'push' && assertion.environment == '$target'"
mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id'
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com --project="$project"
if ! gcloud iam workload-identity-pools describe "$pool" --location=global --project="$project" >/dev/null 2>&1;then
 gcloud iam workload-identity-pools create "$pool" --project="$project" --location=global --display-name='Silk Society Source CI'
fi
if ! gcloud iam workload-identity-pools providers describe "$provider" --project="$project" --location=global --workload-identity-pool="$pool" >/dev/null 2>&1;then
 gcloud iam workload-identity-pools providers create-oidc "$provider" --project="$project" --location=global --workload-identity-pool="$pool" --display-name='Silk Society publication' --issuer-uri='https://token.actions.githubusercontent.com' --attribute-mapping="$mapping" --attribute-condition="$condition"
fi
providers=$(gcloud iam workload-identity-pools providers list --project="$project" --location=global --workload-identity-pool="$pool" --format=json)
PROVIDERS="$providers" EXPECTED_CONDITION="$condition" PROVIDER="$provider" python3 - <<'PY'
import os,json
providers=json.loads(os.environ['PROVIDERS'])
assert len(providers)==1
p=providers[0]
assert p['name'].endswith('/providers/'+os.environ['PROVIDER'])
assert p.get('state')=='ACTIVE' and not p.get('disabled')
assert p['oidc']['issuerUri']=='https://token.actions.githubusercontent.com'
assert p['attributeCondition']==os.environ['EXPECTED_CONDITION']
assert p['attributeMapping']=={'google.subject':'assertion.sub','attribute.repository_id':'assertion.repository_id'}
PY
if ! gcloud iam service-accounts describe "$account" --project="$project" >/dev/null 2>&1;then
 gcloud iam service-accounts create "$account_id" --project="$project" --display-name='Silk Society Source Publisher'
fi
[[ "$(gcloud iam service-accounts describe "$account" --project="$project" --format='value(displayName)')" == 'Silk Society Source Publisher' ]]
gcloud projects add-iam-policy-binding "$project" --member="serviceAccount:$account" --role=roles/firebasehosting.admin --condition=None >/dev/null
gcloud projects add-iam-policy-binding "$project" --member="serviceAccount:$account" --role=roles/serviceusage.serviceUsageConsumer --condition=None >/dev/null
gcloud iam service-accounts add-iam-policy-binding "$account" --project="$project" --role=roles/iam.workloadIdentityUser --member="principalSet://iam.googleapis.com/projects/$number/locations/global/workloadIdentityPools/$pool/attribute.repository_id/$repo_id" --condition=None >/dev/null
echo "Dans l'environnement GitHub $target :"
echo "GCP_WORKLOAD_IDENTITY_PROVIDER=projects/$number/locations/global/workloadIdentityPools/$pool/providers/$provider"
echo "GCP_HOSTING_SERVICE_ACCOUNT=$account"
echo SILK-SOURCE-READY
