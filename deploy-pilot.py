#!/usr/bin/env python3
"""Publication du pilote de Silk Society depuis un Cloud Shell autorisé.
Exécuter python3 deploy-pilot.py depuis la racine du paquet. Aucune clé locale.
Documentation technique :
https://firebase.google.com/docs/hosting/api-deploy
https://firebase.google.com/docs/reference/rules/rest
https://cloud.google.com/identity-platform/docs/reference/rest/v2/projects/updateConfig
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request, urlopen
import datetime, gzip, hashlib, json, re, secrets, subprocess, sys, time

PROJECT = 'silk-society'
BASE = 'projects/' + PROJECT
HOME = 'https://' + PROJECT + '.web.app'
CONSOLE = 'https://console.firebase.google.com/project/' + PROJECT
DB = 'https://firestore.googleapis.com/v1/' + BASE + '/databases/(default)'
RULES = 'https://firebaserules.googleapis.com/v1/'
AUTH = 'https://identitytoolkit.googleapis.com/admin/v2/' + BASE + '/config'
FB = 'https://firebase.googleapis.com/v1beta1/'
HOST = 'https://firebasehosting.googleapis.com/v1beta1/'
SITE = HOST + BASE + '/sites/' + PROJECT
MARK = 'silk-society-pilot16'
BEGIN, END = '// BEGIN ' + MARK, '// END ' + MARK
ROOT = Path(__file__).resolve().parent
TOKEN = None

def require(test, message):
    if not test:
        raise RuntimeError(message)

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def api(url, method='GET', obj=None, missing=False, retry=False):
    """Les journaux ne doivent contenir ni identifiants, ni corps de requête."""
    host = urlsplit(url)
    require(host.scheme == 'https' and host.hostname in {
        'firestore.googleapis.com', 'firebaserules.googleapis.com', 'firebase.googleapis.com',
        'identitytoolkit.googleapis.com', 'firebasehosting.googleapis.com',
        'upload-firebasehosting.googleapis.com'}, 'API non autorisée')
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

def files():
    root = ROOT / 'public' / 'pilot'
    paths, blobs = {}, {}
    for path in sorted(root.rglob('*')):
        require(not path.is_symlink(), 'Lien symbolique refusé')
        if not path.is_file():
            continue
        rel = path.relative_to(root).as_posix()
        if not re.fullmatch(r'(?:[\w-]+\.(?:html|css|js)|assets/[\w-]+\.(?:webp|woff|txt)|vendor/[\w.-]+\.(?:js|txt))', rel):
            continue
        binary = gzip.compress(path.read_bytes(), compresslevel=9, mtime=0)
        digest = hashlib.sha256(binary).hexdigest()
        paths['/' + rel] = digest
        blobs[digest] = binary
    for name in ('/index.html','/resultats.html','/ui.js','/game.js','/eleanor.js','/arthur.js',
                 '/results.js','/results-source.js','/firebase-session.js','/study.js',
                 '/dracula.js','/assets/masquerade.webp','/circles.js','/cloud.js','/season.js','/society.js','/influence.js','/assets/iris.webp','/assets/julian.webp','/assets/noor.webp','/style.css','/results.css','/vendor/firebase-app-compat.js',
                 '/vendor/firebase-auth-compat.js','/vendor/firebase-firestore-compat.js'):
        require(name in paths, 'Fichier manquant dans public/pilot : ' + name)
    require(len(paths) >= 70, 'Illustrations manquantes')
    return paths, blobs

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
    if BEGIN in old:
        require(old.index(BEGIN) < old.index(END), 'Balisage des règles inversé.')
        old = re.sub(r'\n    ' + re.escape(BEGIN) + r'.*?' + re.escape(END) + r'\n', '', old, flags=re.S)
        require(BEGIN not in old, 'Bloc des règles modifié manuellement.')
    visible = re.sub(r'//[^\n]*', lambda m:' '*len(m[0]), old)
    require('/*' not in visible and re.search(r"rules_version\s*=\s*['\"]2['\"]", visible),
            'Vérifier manuellement la syntaxe des règles existantes. Version 2 attendue.')
    matches = list(re.finditer(r'match\s+/databases/\{database\}/documents\s*\{', visible))
    require(len(matches)==1, 'Déclaration Firestore ambiguë.')
    require(not re.search(r'\b(?:silkConfig|silkReaders|silkResults|rooms22|seats22|blocks22|reports22|offers22|visits21|vault21)\b', visible), 'Collision de collections.')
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
    if release:
        source = api(RULES + release['rulesetName'])['source']['files']
        require(len(source) == 1, 'Fusion manuelle requise pour plusieurs fichiers de règles.')
        name, old = source[0]['name'], source[0]['content']
    else:
        name, old = 'firestore.rules', "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n  }\n}\n"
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
    item = {'name':release.get('name', BASE + '/releases/cloud.firestore'), 'rulesetName':version}
    if release:
        api(RULES + item['name'], 'PATCH', {'release':item})
    else:
        api(RULES + BASE + '/releases', 'POST', item)
    require(current_rules().get('rulesetName') == version, 'Publication des règles non confirmée.')

def init_auth():
    try:
        config = api(AUTH, missing=True)
        if not (config or {}).get('signIn',{}).get('anonymous',{}).get('enabled'):
            api(AUTH + '?updateMask=signIn.anonymous.enabled', 'PATCH', {'signIn':{'anonymous':{'enabled':True}}})
            require(api(AUTH)['signIn']['anonymous']['enabled'], 'Connexion anonyme inactive.')
        email = api(AUTH).get('signIn',{}).get('email',{})
        require(not email.get('enabled') or email.get('passwordRequired'), 'Connexion sans mot de passe déjà configurée. Vérifier les fournisseurs.')
        if not email.get('enabled'):
            api(AUTH + '?updateMask=signIn.email.enabled,signIn.email.passwordRequired','PATCH',{'signIn':{'email':{'enabled':True,'passwordRequired':True}}})
    except RuntimeError as err:
        raise RuntimeError(f'{err}\nActiver la connexion Anonyme sous {CONSOLE}/authentication/providers puis relancer le script. Aucun passage à Identity Platform payant.') from None

def webapp(site):
    if site and site.get('appId'):
        return site['appId']
    endpoint = FB + BASE + '/webApps'
    apps = api(endpoint).get('apps', [])
    if not apps:
        action = api(endpoint, 'POST', {'displayName':'Silk Society · Pilote'})
        for _ in range(45):
            if action.get('done'):
                break
            time.sleep(2)
            action = api(FB + action['name'])
        require('response' in action, 'Création de l’application Web non confirmée.')
        return action['response']['appId']
    return apps[0]['appId']

def live_version():
    live = api(SITE + '/channels/live', missing=True) or {}
    rel = live.get('release') or {}
    if rel:
        require(rel.get('message') == MARK, 'La racine Firebase Hosting contient une autre version. Aucune substitution.')
    return rel.get('name')

def upload(paths, blobs):
    headers = {'Cache-Control':'no-cache','X-Robots-Tag':'noindex, nofollow',
               'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}
    opts = {'config':{'headers':[{'glob':'**','headers':headers}]},'labels':{'pilot':MARK}}
    version = api(SITE + '/versions','POST',opts)['name']
    todo = api(HOST + version + ':populateFiles','POST',{'files':paths})
    def push(digest):
        api(todo['uploadUrl'].rstrip('/') + '/' + digest,'POST',blobs[digest],retry=True)
    with ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(push,todo.get('uploadRequiredHashes',[])))
    api(HOST + version + '?updateMask=status','PATCH',{'status':'FINALIZED'})
    return version

def invitation():
    collection = DB + '/documents/silkConfig'
    config = api(collection + '/pilot16', missing=True)
    if not config:
        fields = {'active':{'booleanValue':True},'invite':{'stringValue':secrets.token_hex(16)},
                  'readerKey':{'stringValue':secrets.token_hex(16)}}
        config = api(collection + '?documentId=pilot16','POST',{'fields':fields})
    f = config['fields']
    invite, reader = f['invite']['stringValue'], f['readerKey']['stringValue']
    require(invite != reader and all(re.fullmatch('[a-f0-9]{32}',x) for x in [invite,reader]),
            'Configuration silkConfig/pilot16 non reconnue.')
    require(f.get('active',{}).get('booleanValue') is True, 'Campagne désactivée dans silkConfig/pilot16.')
    return invite

def check_live():
    for attempt in range(10):
        try:
            for path in ('/index.html','/resultats.html','/__/firebase/init.json'):
                with urlopen(HOME + path,timeout=12) as res:
                    body = res.read()
                    if res.headers.get('Content-Encoding') == 'gzip':
                        body = gzip.decompress(body)
                    if path.endswith('.json'):
                        config = json.loads(body)
                        if config.get('projectId') != PROJECT or not config.get('apiKey'):
                            break
                    elif body != (ROOT/'public'/'pilot'/path[1:]).read_bytes():
                        break
            else:
                return True
        except (URLError, ValueError, OSError):
            pass
        time.sleep(3)
    return False

def main():
    global TOKEN
    paths, blobs = files()
    TOKEN = subprocess.check_output(['gcloud','auth','print-access-token'], text=True).strip()
    require(bool(TOKEN),'Ouvrir une session gcloud autorisée.')
    print('Contrôle de Silk Society, de la région et des règles…',flush=True)
    require(api(FB+BASE).get('projectId') == PROJECT, 'Projet Firebase inattendu.')
    require(api(DB).get('locationId') == 'europe-west1','Base Firestore belge introuvable.')
    site = api(SITE, missing=True)
    expected = live_version() if site else None
    release, payload = prepare_rules()
    app = webapp(site)
    init_auth()
    if not site:
        api(HOST + BASE + '/sites?siteId=' + PROJECT,'POST',{'appId':app})
    elif not site.get('appId') and not expected:
        api(SITE+'?updateMask=appId','PATCH',{'name':BASE + '/sites/' + PROJECT,'appId':app})
    print('Transfert des fichiers du pilote…',flush=True)
    version = upload(paths, blobs)
    require(live_version()==expected,'Le site a changé depuis le contrôle.')
    activate_rules(release,payload)
    invite = invitation()
    require(live_version()==expected,'Le site a changé depuis le contrôle.')
    api(SITE+'/channels/live/releases?'+urlencode({'versionName':version}),'POST',{'message':MARK})
    confirmed = check_live()
    print('Publication vérifiée.' if confirmed else 'Publication effectuée. Vérification du site ou de sa configuration encore incomplète.')
    print('Lien réservé aux testeurs adultes\n'+HOME+'/#test='+invite)
    print('Tableau privé\n'+HOME+'/resultats.html')
    print('Clé du tableau pour l’organisateur uniquement, champ readerKey\n'+CONSOLE+'/firestore/databases/-default-/data/~2FsilkConfig~2Fpilot16')
    if not confirmed:
        sys.exit(2)

if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError, subprocess.SubprocessError, KeyError, ValueError) as err:
        sys.exit('Déploiement interrompu. '+str(err))
