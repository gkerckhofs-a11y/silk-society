#!/usr/bin/env python3
"""Mise à jour ponctuelle du pilote existant dans une session Cloud Shell authentifiée."""
import datetime, hashlib, importlib.util, json, re, subprocess, tempfile, time
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode,urlsplit
from urllib.request import build_opener,Request
from build import ROOT,build,digest
spec=importlib.util.spec_from_file_location('hosting',ROOT/'tools/deploy-hosting.py')
hosting=importlib.util.module_from_spec(spec)
spec.loader.exec_module(hosting)
NoRedirect=hosting.NoRedirect
PROJECT='silk-society'
BASE='projects/'+PROJECT
RULES='https://firebaserules.googleapis.com/v1/'
AUTH='https://identitytoolkit.googleapis.com/admin/v2/'+BASE+'/config'
MARK='silk-society-pilot16'
BEGIN,END='// BEGIN '+MARK,'// END '+MARK
TOKEN=None

def require(test, message):
    if not test: raise RuntimeError(message)

def api(url, method='GET', obj=None, missing=False, retry=False):
    """Les journaux ne doivent contenir ni identifiants, ni corps de requête."""
    host = urlsplit(url)
    require(host.scheme == 'https' and host.hostname in {
        'firebaserules.googleapis.com', 'firebase.googleapis.com',
        'identitytoolkit.googleapis.com',
        }, 'API non autorisée')
    raw = isinstance(obj, bytes)
    payload = obj if raw else (None if obj is None else json.dumps(obj).encode())
    headers = {'Authorization': 'Bearer ' + TOKEN, 'X-Goog-User-Project': PROJECT,
               'Content-Type': 'application/octet-stream' if raw else 'application/json'}
    for attempt in range(4):
        try:
            request = Request(url, payload, headers, method=method)
            with build_opener(NoRedirect).open(request, timeout=60) as response:
                return {} if raw else json.loads(response.read() or b'{}')
        except HTTPError as exc:
            if exc.code == 404 and missing:
                return None
            if (method == 'GET' or retry) and attempt < 3 and exc.code in (429, 500, 502, 503, 504):
                time.sleep(2**attempt)
                continue
            hint = ''
            try:
                error = json.loads(exc.read())['error']
                reasons = [d.get('reason') for d in error.get('details', [])]
                if 'SERVICE_DISABLED' in reasons:
                    hint = ' Vérifier que le service est activé dans le projet.'
            except (KeyError, ValueError, AttributeError):
                pass
            raise RuntimeError(f'{method} {host.hostname}{host.path} · HTTP {exc.code}.{hint}') from None

def current_rules():
    path = RULES + BASE + '/releases'
    found = []
    url = path
    while url:
        page = api(url)
        found.extend(r for r in page.get('releases', []) if r['name'].split('/releases/')[-1]
                     in ('cloud.firestore', 'cloud.firestore/(default)'))
        cursor = page.get('nextPageToken')
        url = path + '?' + urlencode({'pageToken':cursor}) if cursor else None
    require(len(found) <= 1, 'Plusieurs règles Firestore par défaut. Vérifier la console.')
    return found[0] if found else {}

def merge_rules(old, snippet):
    # Ne faire aucune transformation d’une règle existante hors du bloc balisé.
    require(old.count(BEGIN) == old.count(END) <= 1, 'Balisage des règles ambigu.')
    require(BEGIN in old and END in old, 'Bloc du pilote antérieur introuvable.')
    if BEGIN in old:
        require(old.index(BEGIN) < old.index(END), 'Balisage des règles inversé.')
        old = re.sub(r'\n    ' + re.escape(BEGIN) + r'.*?' + re.escape(END) + r'\n', '', old, flags=re.S)
        require(BEGIN not in old, 'Bloc des règles modifié manuellement.')
    visible = re.sub(r'//[^\n]*', lambda m:' '*len(m[0]), old)
    require('/*' not in visible and re.search(r"rules_version\s*=\s*['\"]2['\"]", visible),
            'Vérifier manuellement la syntaxe des règles existantes. Version 2 attendue.')
    matches = list(re.finditer(r'match\s+/databases/\{database\}/documents\s*\{', visible))
    require(len(matches)==1, 'Déclaration Firestore ambiguë.')
    require(not re.search(r'\b(?:wallet41|receipts41|progress41|suspended40|court17|season18|advice17|silkConfig|silkReaders|silkResults|rooms22|seats22|blocks22|reports22|offers22|visits21|vault21)\b', visible), 'Collision de collections.')
    start = matches[0].end()
    # Bloquer les règles génériques, sauf refus inconditionnel ou test déjà expiré.
    # Les règles propres à des collections nominatives restent intactes.
    suffix = visible[start:]
    root = re.compile(r'match\s+/\{\w+(?:=\*\*)?\}\s*\{([^{}]*)\}', re.S)
    for wild in root.finditer(suffix):
        clauses = re.findall(r'allow\s+[^:]+:\s*if\s*(.*?)\s*;', wild.group(1), re.S)
        require(len(clauses) == len(re.findall(r'\ballow\b', wild.group(1))), 'Autorisations génériques non reconnues.')
        for clause in clauses:
            expiry = re.fullmatch(r'request\.time\s*<\s*timestamp\.date\(\s*(\d{4}),\s*(\d+),\s*(\d+)\s*\)', clause)
            ended = expiry and datetime.date(*map(int, expiry.groups())) <= datetime.datetime.now(datetime.timezone.utc).date()
            require(clause == 'false' or ended, 'Accès générique Firestore encore actif. Refus de publier des données privées.')
    leftover = root.sub('',suffix)
    require(not re.search(r'match\s+/\{',leftover),
            'Règle générique Firestore à contrôler avant publication.')
    require('match /silkResults/' in snippet and 'match /silkReaders/' in snippet, 'Règles du pilote incomplètes.')
    return old[:start] + '\n    ' + BEGIN + '\n' + snippet.rstrip() + '\n    ' + END + '\n' + old[start:]

def prepare_rules():
    release = current_rules()
    require(release, 'Aucune règle déployée trouvée. Vérifier la cible.')
    source = api(RULES + release['rulesetName'])['source']['files']
    require(len(source) == 1, 'Fusion manuelle requise pour plusieurs fichiers de règles.')
    name, old = source[0]['name'], source[0]['content']
    new = merge_rules(old, (ROOT/'pilot-additions.rules').read_text(encoding='utf-8'))
    payload = {'source':{'files':[{'name':name, 'content':new}]}}
    report = api(RULES + BASE + ':test', 'POST', payload)
    errors = [i.get('sourcePosition',{}).get('line') for i in report.get('issues',[]) if i.get('severity') in ('ERROR','FATAL')]
    require(not errors, 'Compilation Firestore refusée aux lignes ' + str(errors))
    return release, payload if new != old else None

def activate_rules(release, payload):
    if not payload:
        return
    version = api(RULES + BASE + '/rulesets', 'POST', payload)['name']
    require(current_rules().get('rulesetName') == release.get('rulesetName'), 'Les règles ont changé depuis le contrôle.')
    item = {'name':release['name'], 'rulesetName':version}
    api(RULES + item['name'], 'PATCH', {'release':item})
    require(current_rules().get('rulesetName') == version, 'Publication des règles non confirmée.')

def auth_config():
    conf=api(AUTH)
    signin=conf.get('signIn',{})
    require(signin.get('anonymous',{}).get('enabled'),'Connexion anonyme du pilote inactive.')
    email=signin.get('email',{})
    require(not email.get('enabled') or email.get('passwordRequired'),'Fournisseur e-mail sans mot de passe à examiner.')
    domains=conf.get('authorizedDomains',[])
    require('silk-society.firebaseapp.com' in domains,'Domaines Firebase inattendus.')
    return domains,email.get('enabled',False)

def enable_access(expected):
    require(auth_config()==expected,'Modification concurrente de la configuration de connexion.')
    domains,enabled=expected
    patch={};fields=[]
    if not enabled:
        fields+=['signIn.email.enabled','signIn.email.passwordRequired']
        patch['signIn']={'email':{'enabled':True,'passwordRequired':True}}
    wanted=list(dict.fromkeys([*domains,'silk-society.web.app','silksociety.app']))
    if wanted!=domains:
        fields.append('authorizedDomains')
        patch['authorizedDomains']=wanted
    if fields:api(AUTH+'?updateMask='+','.join(fields),'PATCH',patch)
    current,enabled=auth_config()
    require(enabled and set(wanted)==set(current),'Vérification des domaines impossible.')

def main():
    global TOKEN
    require(__debug__, 'Exécuter sans optimisation Python.')
    with tempfile.TemporaryDirectory() as td:
        out=Path(td)/'pilot'
        manifest=build('pilot',out)
        require(manifest['projectId']==manifest['hostingSite']==PROJECT and manifest['version']=='0.42','Cible incorrecte.')
        require(digest(out/'manifest.json')=='31270224cef715a57156880b05c6f4b1350b0a52833d82c626afa6ed213110be','Le paquet diffère de la version validée.')
        TOKEN=subprocess.check_output(['gcloud','auth','print-access-token'],text=True).strip()
        require(TOKEN,'Session Google Cloud indispensable.')
        info=api('https://firebase.googleapis.com/v1beta1/'+BASE)
        require(info['projectId']==PROJECT and str(info['projectNumber'])=='563266151591','Projet incorrect.')
        class Pilot(hosting.Hosting):
            def before_release(self):
                require(current_rules()['rulesetName']==original['rulesetName'],'Les règles ont changé.')
                enable_access(conf)
                activate_rules(original,payload)
        service=Pilot(PROJECT,PROJECT,TOKEN)
        release,previous=service.current()
        require(previous and release.get('message')==MARK,'Version de départ inconnue.')
        print('Version précédente à conserver :',previous,flush=True)
        require(re.fullmatch(r'(?:projects/(?:silk-society|563266151591)/)?sites/silk-society/versions/[\w-]+',previous),'Version inattendue.')
        with build_opener(NoRedirect).open('https://silk-society.web.app/ui.js',timeout=30) as resp:
            current=resp.read()
        if current==(out/'site/ui.js').read_bytes() and service.verify_public(out/'site'):
            print('V0.42 déjà en ligne.');return
        require(b'V0.31' in current and hashlib.sha256(current).hexdigest()=='8337495e9f04e63bde5cdb9f5829b0f69714d75355c2907d8f60a15cbb7b5911','Le site ne correspond plus à la V0.31 contrôlée. Publication annulée.')
        conf=auth_config()
        original,payload=prepare_rules()
        print('Version des règles précédente :',original['rulesetName'],flush=True)
        request=Path(td)/'request.json'
        request.write_text(json.dumps({'target':'pilot','expectedVersion':previous,'manifestSha256':digest(out/'manifest.json')}))
        hosting.deploy(out,request,TOKEN,Pilot)
        print('V0.42 contrôlée. Aucun compte, document joueur ou abonnement modifié.')
if __name__=='__main__':main()
