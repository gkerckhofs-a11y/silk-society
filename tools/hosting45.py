"""Publication limitée au catalogue et à la notice du pilote existant."""
import gzip, hashlib, importlib.util, json, sys, re, shutil, subprocess, tempfile, time
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import build_opener
from urllib.error import HTTPError, URLError
from build import ROOT, build, digest, SOURCE
from shared47 import web, WEB_FILES
from art52 import SAGA_ART, stage_illustrations

PROJECT='silk-society'
PILOT='31270224cef715a57156880b05c6f4b1350b0a52833d82c626afa6ed213110be'
from gallery49 import ATLASES
PREVIOUS_77={
    "index.html": "e9f74e2e796806e9edc720f854b19dedcd1f5ea3fe1b78e9db063479c8fc45a3",
    "ui.js": "6cdb3ad7d980260dec8ec45bd3bde81e449c36767844e08852322c5ba977b1f5",
    "style.css": "22deeabea2a082bbcc1d4bd1d87ecc3c2df9a0f7c6446a47cb07b7ebaac3bebf",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_76={
    "index.html": "43ddbb3729babef607375f59d6807f4d76c10e09678884438db86104ae6fab77",
    "ui.js": "17f0c618858e40f59f39c13e23b9addbedb442941b8ca514d49f1913c5be9b85",
    "style.css": "22deeabea2a082bbcc1d4bd1d87ecc3c2df9a0f7c6446a47cb07b7ebaac3bebf",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_75={
    "index.html": "0dbc6d690bcaa04d232243dcd7ebfceedda8ac20c49c43792d73fdb09c89ad92",
    "ui.js": "9ce963d1732e2077cbe132995f5b3bdb6948da0585b1ac9f81c7238008f252f7",
    "style.css": "22deeabea2a082bbcc1d4bd1d87ecc3c2df9a0f7c6446a47cb07b7ebaac3bebf",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_74={
    "index.html": "3fda9780e40188754a6069c8041bca7e5cb4d9c568c98e5801b732e23f3c6989",
    "ui.js": "3bc5cd8fe496f9e4c9711711bdac00dab3f73a4156fc4f5fae3c4b61af2abb9a",
    "style.css": "9a50e5f548a25ce387a60fa3ef676a96b879ea9509630753ff4a61e62acb2d8d",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_73={
    "index.html": "d285a4ce91eb523856833810be71927906709062515081b16ba4ee7dd68281fc",
    "ui.js": "f55d608e3c59aac1e46511bf389954bf46d1592db3b1895e9a3e0b0e81df34c7",
    "style.css": "88ba916f76ea378fb634e3c41cfc3dd1316871723f92f3451225c2192c6d2ff9",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_72={
    "index.html": "1c049d34f4715d5118d3541dd2fce1f938b30e3c73913f722dcdcbd2801c0d79",
    "ui.js": "3e6df68ca676790d0e1f0ff66bb270e15c7acee18477ccfd9bb0cd88b0100ac4",
    "style.css": "bc3c8777e4e3d2313970226de93d02c4c1e386167fd05c170c883069365781bc",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_70={
    "index.html": "c974ea347829b564baa993844c5dc816668bbad580eb0c2a6cb11699fb787eae",
    "ui.js": "8d6c3375121f960102fc18195bfb3ddbe2b81fa0428c4def3010d82d55821a3b",
    "style.css": "5a364e58b3ff55253e0fb54462916ab98f1ea25acee375125e578711a310c013",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "151b796073da35b0653c9b76f484c267f49aad7f9523b137873c657d6c315431",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_69={
    "index.html": "829e62a62ec280ddef0631c346d7ae10bb1bd8c141a0fa2eca1a580ad5f3eefb",
    "ui.js": "de6d6a897286e6810a92f5769105661da134031de6be49c89ceaa61b1bb2213a",
    "style.css": "b47f6a59d62bcddbb2e3e72534a66d14b0a508384cb4a31df60ba9fa706f2a5c",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "427268dab92a7db154e7e2fa3ae3b16a6bafcfd935a0afe1e1e49344f089bafb",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_51={
    "index.html": "d729f4997306d8787506fab08753c90bb927af9712e391e7e61185b90007d678",
    "ui.js": "834a3f9db0602a0c41d7d7c285325c33f320cf9249adbeb43b5311ea95f49bd8",
    "style.css": "2dc60f0e8d043c7bf05857cf4a02bbfa632342a0a554334480ec09f1ba94c99e",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "6b0e4a9a4c4b9014a9f1e4ba79cf5254af04b70b5184af48bf202af07a39e792",
    "game.js": "1e87cb660bcc91f524caaa2e78e36a6efa655708cb52060759946a9dcb3eab7b",
    "season.js": "6990d2a6f577ddc2dc6961fe38223eb0fe8eff5ec2324eb850ef65191d2f4938"
}
PREVIOUS_52={
    "index.html": "119eb43a0f19fd8defa94fde57a1f4ebf702257d267877a8af34287ef3b7b878",
    "ui.js": "b8061e4d492a3ea4b280900780db38412e62062517690b0348f3797e334bd706",
    "style.css": "f4f43434cd7898c1545df2320c495ec2283c22de0a02724334fee5e0182e72ad",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "6b0e4a9a4c4b9014a9f1e4ba79cf5254af04b70b5184af48bf202af07a39e792",
    "game.js": "4e8f6b3a41993fa4cbe8e6970af430d89d7bf761304b283c610d877a36aa95cd",
    "season.js": "15fd78a092b201e60fd9dbcf6fc86b1ea0072fcfcc944a48861c37d060a4b12e"
}
PREVIOUS_53={
    "index.html": "0780e4f54daddf74b216ed91f5ff7aea10b2fba8cf2096a17e1b6e4c13ee9559",
    "ui.js": "d960978c49f73e5b1af849424612e266ce615a2fef0e300f07852ec4b8ac4211",
    "style.css": "8c07ea4361a89483598a9b4baced2230b63641c229a025c3f8424df1729be91b",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "a68e05dde80aff42b1d1a6cca147caa7bfd567d286800211548e8d9672f1b138",
    "game.js": "d433f8bd16d70419141f40f397276086ab03f9e3923b72f1a0f4dc168bc39595",
    "season.js": "bc62e362aad970b2f72807ce63ac3c1a905cd9edd142efcbce234755f1288e5b"
}
PREVIOUS_54={
    "index.html": "ee851fa8f23a901f475b2ee38bf34d25a24c7b4f4357bdc3adcd1545dcf2e783",
    "ui.js": "a982cfa21d1844eccf5a2aa54c119800351edd3990cb23fc19f478d20d677333",
    "style.css": "7e3b5bfc89ed61b81ad1ab2ef1b2f726dba047caf62af5d152878ffeb0054284",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "c3253740291f10e7597f574b5d84c7c28c036fb74b20374c49ced20da40177ff",
    "game.js": "933e855c637b83f383eecc2d1d29323bf3b8bb6d259695e7242cc6c47e749ca6",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_55={
    "index.html": "93c78fae57b1e60128bb060272f98b892883851d00b1dc574e502f0ba35d3962",
    "ui.js": "b262370ab7985a02922ef6e8d1434f6701084be8d3b6bdfa1626ebaf929cdf1e",
    "style.css": "5e703b0fa08494b7b2b6a5c93e88150fe6590b5175be74468f3080bc88f4a8af",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "91cccc9467282cbbf1f515693532dfd90b04954f13fe8da2379754ad89154d45",
    "game.js": "94a1bae069a59b42213a7ee1dbef524fab052bbad44625c5c7648134ea2cc7a1",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_56={
    "index.html": "87af7830d5deee9ca4161b72738320f7d0e6afa7ca495bd25bddd79d706ec3b2",
    "ui.js": "767379c754a08cff06b0f4a9467bcf3b3ec11fc3baba659e7eb3979b29812a8e",
    "style.css": "198ad32e57d810eed900b8ae5f3980bf01975edda33976390f9726e0a8070d26",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "f195dc8fc64a5a38511421b13c70d61b402f8475676cbc345e2d7d041f14cd02",
    "game.js": "ed072ab746c2aeaa3e10ced0804c137b60d7d114194f730e965b1489cf796d8e",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_58={
    "index.html": "9bffbc5d23811e3245de0c46ee416f4416bb0ee20267c268896985069823a58d",
    "ui.js": "d0ed8fc1ab983e6989e1b9b3afd9e865f13aa7bd6be09a84e65c7e6ac6815992",
    "style.css": "4f6707ff90f04eb4516c000974d87e3f88be201d1ede73475c7c14ac7a2f5101",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "4f18e8e446a670957f5a726bb5110ee00ec3713acf24f0f76a2b1c25ae3340ff",
    "game.js": "7c81c9c1785af3fb5ab314d14aa91886a6322f2ff5ed00e538dd5565c0c06056",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
PREVIOUS_59={
    "index.html": "9bb0338f14d813d3917827a98708c68583ddd06f3a663846c7044821e641515f",
    "ui.js": "7cc8801124f446e53dc4eb5f19f769016d0d4078077fd555f0711b5a77f270ed",
    "style.css": "e046e581479135b107f09153c103f4bdf5cf5b667c4a38afca1a61b274f1deca",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "cloud.js": "802f93efed95006d854fa2305a565a41add1585cab98ae54af5acc1c5b01c807",
    "game.js": "3368fb64a8ef6b5ea2ab4bbd4e3fb8e629672f18b429068c0903820df7f692e8",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394"
}
REQUEST=ROOT/'releases/request.json'
INDEX='editions/v1/index.json'
NOTICE='confidentialite.html'
SPEC=importlib.util.spec_from_file_location('hosting',ROOT/'tools/deploy-hosting.py')
hosting=importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(hosting)

PREVIOUS_79={
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "5eee8d20ba0d043bc4841b595152df2745a9dba6d24cc998e496fba07f2e6fe3",
    "index.html": "726d54c0d57d1efb3892c45701b2e35abbad0e02103deae559adae2567393ef1",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "style.css": "fc774e2c5d4230923e27d31c33d0cb4d797e9f100f0171013ea8c7418e0eebae",
    "ui.js": "5d4f336d0fb702c40c23a1adee1983bcbf37b93344037b2aed3e15de399f05d5"
}

PREVIOUS_80={
    "cloud.js": "8e8e7bdae5d8aa1ee08436f51d74004c5434b4efa935821a811e64c765ef780d",
    "game.js": "5a719f4ee0ed368e9386b17d59b50f33022a8a40ae28b30dc8b22e5b270ee9f8",
    "index.html": "b9f0e3632a4ffa2a67e8e3d2a2eda02663e87bdb9ad7284203975f9188f560d0",
    "season.js": "0b20af3b5baddac1794dce5ebb9f51bdf50a9bfb8215e5a6afc88814ae430394",
    "society.js": "f6af3f70804623b8780a2bc019847c45cd7bfaaa37a7098d0a614d4750f04cfb",
    "style.css": "8a858d4a79702ed243fd23762c68208241afbffc19ad5f618374f0de22e637fa",
    "ui.js": "484c8bd42d17c6129a393610b1d40966bf4931f5de060e15e4994118d0b86310"
}

def package(out):
    m=build('pilot',out)
    assert digest(out/'manifest.json')==PILOT,'Version web différente du pilote vérifié'
    site=out/'site'
    m['version']=web(site)
    stage_illustrations(site)
    m['files'].update({name:digest(site/name) for name in WEB_FILES|ATLASES|SAGA_ART})
    subprocess.run(['node',str(ROOT/'tools/catalog44.cjs')],check=True)
    (site/NOTICE).write_bytes(subprocess.check_output(['node',str(ROOT/'tools/privacy45.cjs')]))
    directory=ROOT/'editions/firebase/v1'
    dest=(site/INDEX).parent
    dest.mkdir(parents=True)
    for f in directory.iterdir():
        assert not f.is_symlink() and f.is_file()
        if f.name!='index.json':
            assert re.fullmatch('[a-f0-9]{64}[.](webp|json)',f.name) and digest(f)==f.stem
        shutil.copyfile(f,dest/f.name)
    m['files'].update({f.relative_to(site).as_posix():digest(f) for f in [site/NOTICE,*dest.iterdir()]})
    (out/'manifest.json').write_text(json.dumps(m,sort_keys=True,indent=2)+'\n')
    print('Empreinte du paquet web',digest(out/'manifest.json'),flush=True)
    return {'target':'pilot','expectedPilot':PILOT,'manifestSha256':digest(out/'manifest.json'),
            'hostingMode':'preserve-live-v2','webVersion':m['version'],'catalogRevision':json.loads((site/INDEX).read_bytes())['revision']}

def public(path,host=PROJECT+'.web.app'):
    with build_opener(hosting.NoRedirect).open('https://'+host+'/'+path,timeout=25) as r:
        content=r.read()
        return gzip.decompress(content) if r.headers.get('Content-Encoding')=='gzip' else content

def listing(client,version):
    assert re.fullmatch(r'(?:projects/(?:silk-society|563266151591)/)?sites/silk-society/versions/[\w-]+',version)
    files={}
    query={'pageSize':1000}
    while True:
        page=client.api(client.base+version+'/files?'+urlencode(query))
        for f in page['files']:
            assert f['path'].startswith('/') and f['path'][1:] not in files
            files[f['path'][1:]]=f['hash']
        if not page.get('nextPageToken'):return files
        query['pageToken']=page['nextPageToken']

def additions(site,files):
    """Préserver chaque fichier hors interface, catalogue et notice."""
    allowed={NOTICE,INDEX}
    for path in (site/INDEX).parent.iterdir():
        if path.name=='index.json':continue
        assert re.fullmatch('[a-f0-9]{64}[.](webp|json)',path.name) and digest(path)==path.stem
        name=path.relative_to(site).as_posix()
        if name in files:
            assert public(name)==path.read_bytes(),'Édition existante différente'
        else:allowed.add(name)
    return allowed

def compare(site,files):
    local={p.relative_to(site).as_posix() for p in site.rglob('*') if p.is_file()}
    extra=set(files)-local
    print('Inventaire Hosting',len(files),'fichiers dont',len(extra),'supplémentaires conservés',flush=True)
    assert files and all(re.fullmatch('[a-f0-9]{64}',v) for v in files.values()),'Empreinte invalide'
    missing={f for f in local-set(files) if f not in ATLASES|SAGA_ART|{NOTICE} and not f.startswith('editions/')}
    assert not missing,('Fichiers du pilote manquants',len(missing),sorted(missing)[:3],sorted(extra)[:3])
    for n in (ATLASES|SAGA_ART)&files.keys():
        assert public(n)==(site/n).read_bytes(),('Illustration distante différente',n)
    if INDEX in files:
        old=public(INDEX)
        if old!=(site/INDEX).read_bytes():
            assert json.loads(old)['revision']<json.loads((site/INDEX).read_bytes())['revision'],'Révision en ligne plus récente ou concurrente'
        else:
            assert NOTICE in files and public(NOTICE)==(site/NOTICE).read_bytes(),'Notice modifiée'
            assert additions(site,files)=={INDEX,NOTICE},'Édition publique incomplète'
            return (ATLASES|SAGA_ART)<=files.keys()
    else:
        assert NOTICE not in files,'Notice déjà présente sans catalogue'
    return False

class CatalogHosting(hosting.Hosting):
    def upload(self,root,manifest):
        # Reprendre à l’identique les chemins et empreintes de la version active.
        live=self.api(self.base+self.previous)
        assert live['status']=='FINALIZED' and live.get('config'), 'Configuration Hosting indisponible'
        opts={'config':live['config'],'labels':live.get('labels',{})}
        files=self.original.copy()
        blobs={}
        # Add new illustrations only. Preserve existing hashes, including old atlases.
        new_images=(ATLASES|SAGA_ART)-files.keys()
        for name in sorted(additions(root,files)|WEB_FILES|new_images):
            path=root/name
            assert digest(path)==manifest['files'][name]
            content=gzip.compress(path.read_bytes(),compresslevel=9,mtime=0)
            sha=hashlib.sha256(content).hexdigest()
            files[name]=sha
            blobs[sha]=content
        assert all(files[k]==v for k,v in self.original.items() if k not in WEB_FILES|{INDEX,NOTICE})
        version=self.upload_paths(opts,{'/'+k:v for k,v in files.items()},blobs)
        assert listing(self,version)==files,'Inventaire du brouillon différent, activation annulée'
        assert self.api(self.base+version)['config']==opts['config'],'Configuration du brouillon différente'
        print('Brouillon vérifié',len(files),'fichiers, configuration identique',flush=True)
        return version

def verify(site):
    for attempt in range(8):
        try:
            if all(public(f,host)==(site/f).read_bytes() for host in (PROJECT+'.web.app','silksociety.app')
                   for f in [INDEX,NOTICE,'suppression.html',*sorted(WEB_FILES|ATLASES|SAGA_ART)]):
                print('SILK-45-OK · https://silk-society.web.app/'+INDEX,flush=True)
                return
        except (HTTPError,URLError,OSError):pass
        time.sleep(3)
    raise RuntimeError('Contrôle public incomplet. Vérifier la version dans Hosting avant toute autre action.')

def publish(out,r,token):
    assert __debug__ and r==json.loads(REQUEST.read_text()) and digest(out/'manifest.json')==r['manifestSha256']
    h=hosting.Hosting(PROJECT,PROJECT,token)
    release,previous=h.current()
    assert previous and release.get('message')=='silk-society-pilot16'
    print('Version initiale',previous,flush=True)
    site=out/'site'
    # Accept only the known pre-upgrade interface or the exact new one.
    current={name:public(name) for name in WEB_FILES}
    ready=all(current[n]==(site/n).read_bytes() for n in WEB_FILES)
    if not ready:
        fingerprints={n:hashlib.sha256(current[n]).hexdigest() for n in WEB_FILES}
        assert fingerprints in (PREVIOUS_51,PREVIOUS_52,PREVIOUS_53,PREVIOUS_54,PREVIOUS_55,PREVIOUS_56,PREVIOUS_58,PREVIOUS_59,PREVIOUS_69,PREVIOUS_70,PREVIOUS_72,PREVIOUS_73,PREVIOUS_74,PREVIOUS_75,PREVIOUS_76,PREVIOUS_77,PREVIOUS_79,PREVIOUS_80),'Interface concurrente'
        with tempfile.TemporaryDirectory() as td:
            build('pilot',Path(td)/'baseline')
            for name,body in current.items():
                (Path(td)/'baseline/site'/name).write_bytes(body)
            assert h.verify_public(Path(td)/'baseline/site'),'Pilote différent'
    else:
        assert h.verify_public(site),'Version distante différente'
    original=listing(h,previous)
    if not compare(site,original) or not ready:
        def client(project,name,credential):
            instance=CatalogHosting(project,name,credential)
            instance.previous=previous
            instance.original=original
            return instance
        req=out/'activation.json'
        req.write_text(json.dumps({'target':'pilot','expectedVersion':previous,'manifestSha256':r['manifestSha256']}))
        hosting.deploy(out,req,token,client)
    verify(site)

if __name__=='__main__':
    if not __debug__:raise SystemExit('Relancer sans optimisation.')
    with tempfile.TemporaryDirectory() as tmp:
        out=Path(tmp)/'pilot'
        r=package(out)
        if sys.argv[1:]==["--prepare"]:
            REQUEST.write_text(json.dumps(r,indent=2)+"\n")
            print("Demande préparée hors ligne",r["manifestSha256"])
            sys.exit(0)
        if sys.argv[1:]:raise SystemExit("Option inconnue")
        assert r==json.loads(REQUEST.read_text()),'Paquet non validé'
        token=subprocess.check_output(['gcloud','auth','print-access-token'],text=True).strip()
        assert token
        publish(out,r,token)
