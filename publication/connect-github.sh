#!/usr/bin/env bash
# Configuration unique. Aucune clé JSON et aucune opération sur les comptes joueurs.
set -euo pipefail
project=silk-society
number=563266151591
pool=silk-github-ci
provider=github-actions
account_id=silk-hosting-publisher
account="${account_id}@${project}.iam.gserviceaccount.com"
repo_id=1512520252
condition="assertion.repository_id == '1512520252' && assertion.repository_owner_id == '331737602' && assertion.ref == 'refs/heads/publication-firebase' && assertion.workflow_ref == 'gkerckhofs-a11y/silk-society/.github/workflows/silk-publish.yml@refs/heads/publication-firebase' && assertion.event_name == 'push'"
mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id'
actual=$(gcloud projects describe "$project" --format='value(projectNumber)')
[[ "$actual" == "$number" ]] || { echo "Numéro de projet inattendu. Aucun changement." >&2; exit 1; }
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com --project="$project"
if ! gcloud iam workload-identity-pools describe "$pool" --location=global --project="$project" >/dev/null 2>&1; then
  gcloud iam workload-identity-pools create "$pool" --project="$project" --location=global --display-name='Silk Society GitHub'
fi
# Un fournisseur inconnu ne doit jamais être modifié ou étendu.
if ! gcloud iam workload-identity-pools providers describe "$provider" --project="$project" --location=global --workload-identity-pool="$pool" >/dev/null 2>&1; then
  gcloud iam workload-identity-pools providers create-oidc "$provider" --project="$project" --location=global --workload-identity-pool="$pool" --display-name='Silk Society branche publication' --issuer-uri='https://token.actions.githubusercontent.com' --attribute-mapping="$mapping" --attribute-condition="$condition"
fi
# Le pool ne doit pas comporter d'autre fournisseur capable d'émettre ce principal.
providers=$(gcloud iam workload-identity-pools providers list --project="$project" --location=global --workload-identity-pool="$pool" --format=json)
PROVIDERS="$providers" EXPECTED_CONDITION="$condition" PROVIDER="$provider" python3 - <<'PY'
import os,json
providers=json.loads(os.environ['PROVIDERS'])
assert len(providers)==1, 'Plusieurs fournisseurs dans le pool. Arrêt.'
p=providers[0]
assert p['name'].endswith('/providers/'+os.environ['PROVIDER'])
assert p.get('state')=='ACTIVE' and not p.get('disabled')
assert p['oidc']['issuerUri']=='https://token.actions.githubusercontent.com'
assert p['attributeCondition']==os.environ['EXPECTED_CONDITION']
assert p['attributeMapping']=={'google.subject':'assertion.sub','attribute.repository_id':'assertion.repository_id'}
PY
if ! gcloud iam service-accounts describe "$account" --project="$project" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$account_id" --project="$project" --display-name='Silk Society Hosting Publisher'
fi
# Vérifier l'identité, puis attribuer les droits nécessaires à Hosting uniquement.
[[ "$(gcloud iam service-accounts describe "$account" --project="$project" --format='value(displayName)')" == 'Silk Society Hosting Publisher' ]] || { echo 'Compte de service inattendu'; exit 1; }
gcloud projects add-iam-policy-binding "$project" --member="serviceAccount:$account" --role=roles/firebasehosting.admin --condition=None >/dev/null
# Le déploiement REST transmet X-Goog-User-Project. Utilisation de quota nécessaire.
gcloud projects add-iam-policy-binding "$project" --member="serviceAccount:$account" --role=roles/serviceusage.serviceUsageConsumer --condition=None >/dev/null
gcloud iam service-accounts add-iam-policy-binding "$account" --project="$project" --role=roles/iam.workloadIdentityUser --member="principalSet://iam.googleapis.com/projects/$number/locations/global/workloadIdentityPools/$pool/attribute.repository_id/$repo_id" --condition=None >/dev/null
echo 'Connexion configurée. Aucun compte de joueur ni aucune donnée Firestore modifiés.'
echo 'SILK-GITHUB-READY'
