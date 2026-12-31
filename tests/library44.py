"""Simulate two publications on one installation, with no external network."""
import hashlib,json,shutil
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
root=base/'android/build/bundled'
origin='https://silk-society.web.app'
files={}
def put(data,ext='json'):
    if ext=='json':data=json.dumps(data).encode()
    h=hashlib.sha256(data).hexdigest()
    files[h+'.'+ext]=data
    return h
def tr(text):return {'fr':text,'en':'EN '+text}
def img(asset):return put((root/'assets'/f'{asset}.webp').read_bytes(),'webp')
cover=img('A00')
pic=img('R02')
def edition(version):
    book={'id':'ss0001','scenes':[
        dict(title=tr(title),body=tr('Le concert'),art=pic,choices=[
            dict(label=tr('Un duo'),reply=tr('Avec plaisir'),points=1,next=n+1),
            dict(label=tr('Un solo'),reply=tr('Très bien'),points=0,next=n+1)])
        for n,title in enumerate(['Invitation '+version,'Le piano '+version])],
        'endings':[dict(title=tr(title),body=tr('Fin'),art='A00',minimum=i,heart=i>0) for i,title in enumerate(['Adieu','Ensemble'])]}
    return dict(id='ss0001',file=put(book),cover=cover,name=tr('Clara'),place=tr('Liège'),
        title=tr('Un duo à minuit'),hint=tr('Le piano'),gender='women',level=2,shelf='legends')
first,second=edition('I'),edition('II')
patch=dict(id='R',level=3,cover=cover,file=put(dict(id='R',pictures={'R00':pic},scenes={'R00':dict(title=tr('Le billet recopié'),body=tr('Incognito'))})))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'))
 for device in ('fr-BE','en-US'):
  p=b.new_page(locale=device,viewport={'width':390,'height':844})
  p.set_default_timeout(6500)
  errors=[];sent=[];offline=False
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' and 'Failed to load resource' not in msg.text else None)
  index={'schema':1,'revision':1,'cards':[],'months':{}}
  def serve(route):
   u=urlparse(route.request.url)
   assert u.hostname=='silk-society.web.app'
   if u.path.startswith('/editions/'):
    key=u.path.split('/')[-1];sent.append(key)
    assert 'authorization' not in route.request.headers
    if offline:return route.abort()
    return route.fulfill(body=json.dumps(index).encode() if key=='index.json' else files[key],content_type='application/octet-stream')
   path=root/u.path.lstrip('/')
   if not path.is_file():errors.append(u.path);return route.abort()
   route.fulfill(path=path)
  p.route('**/*',serve)
  p.add_init_script('window.SilkDevice={laboratory:()=>false}')
  p.goto(origin+'/index.html')
  run=p.evaluate
  run('Shelf44.refresh()')
  def tap(action):p.locator('[data-do="'+action+'"]').first.click()
  def sync():run('Shelf44.refresh(true)')
  tap('begin');tap('house:Ravenshade');tap('faces')
  p.locator('#name').fill('Rose')
  for a in ('face:23','talents','profile:4','sign','seal','vault:later'):tap(a)
  run("data.p.level=9;data.p.rep=200;for(const k of Object.keys(STATS))data.p.base[k]=9;for(const id of 'FVLA')data.p.earned[id+'heart']=true;invitation('R')");tap('start:R')
  if run("Books69.price(data.p,'R')"):tap('buy69')
  assert 'Incognito' not in p.inner_text('.reader')
  tap('library')
  index.update(revision=2,cards=[first,patch],months={'2027-01':['ss0001','J']})
  sync()
  assert run("Shelf44.list().length===23 && Shelf44.list().includes('W') && invitations30('2027-01-19')[0]==='ss0001'")
  assert cover+'.webp' in sent and first['file']+'.json' not in sent and pic+'.webp' not in sent
  run("act('resume:R')")
  assert 'Incognito' not in p.inner_text('.reader')
  run("act('restart:R')");tap('start:R')
  p.locator('.reader').filter(has_text='Incognito').wait_for()
  assert p.locator('.stage img').get_attribute('src').startswith('blob:')
  tap('shelf:all')
  assert run("!visible29(data.p,{gender:'men',group:'all'}).includes('ss0001')")
  assert 'Clara' in p.inner_text('[data-person="ss0001"]')
  tap('invite:ss0001');tap('new44:ss0001')
  tap('move44:ss0001:0:0');tap('move44:ss0001:next:1')
  assert 'Le piano I' in p.inner_text('.reader')
  tap('journal');assert 'Avec plaisir' in p.inner_text('#app');tap('open44:ss0001')
  index.update(revision=3,cards=[second,patch])
  sync()
  assert second['file']+'.json' not in sent
  offline=True;sent.clear()
  p.reload()
  p.locator('.reader').filter(has_text='Le piano I').wait_for()
  assert 'Le piano II' not in p.inner_text('.reader')
  assert not any(f!='index.json' for f in sent),sent
  tap('move44:ss0001:0:1');tap('move44:ss0001:next:2')
  assert run("data.p.earned.ss0001heart && data.p.serial44.ss0001.finished")
  earned=run('data.p.coins')
  tap('restart44:ss0001');tap('new44:ss0001')
  p.wait_for_selector('[data-do="new44:ss0001"]')
  assert run("data.p.serial44.ss0001.finished")
  offline=False
  tap('new44:ss0001');tap('move44:ss0001:0:0');tap('move44:ss0001:next:1')
  assert 'Le piano II' in p.inner_text('.reader')
  tap('move44:ss0001:1:1');tap('move44:ss0001:next:2')
  assert run('data.p.coins')==earned
  index.update(revision=4,cards=[dict(second,name=tr('<img>'))])
  sync()
  assert run("Shelf44.cards.get('ss0001').file") ==second['file']
  files['b'*64+'.webp']=b'not an image'
  index.update(revision=5,cards=[dict(first,cover='b'*64)])
  sync()
  assert run("Shelf44.cards.get('ss0001').file") ==second['file']
  assert not errors,errors
  print(device,'OK · catalogue, filtres, choix, images, carnet, cache, migration, intégrité, rejouabilité')
  p.close()
 b.close()
