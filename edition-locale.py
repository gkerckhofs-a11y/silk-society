"""Construit un exemplaire autonome de la V0.41 pour la lecture hors ligne."""
from pathlib import Path
import base64, json, re
base=Path(__file__).resolve().parent
pilot=base/'public/pilot'
files=pilot/'assets'
def data(path):
    kind='image/webp' if path.suffix=='.webp' else 'font/woff'
    return 'data:'+kind+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
def rep(s,old,new):
    assert s.count(old)==1,old
    return s.replace(old,new)
html=(pilot/'index.html').read_text()
css=(pilot/'style.css').read_text()
css=re.sub(r'url\("?assets/([\w.-]+)"?\)',lambda m:'url("'+data(files/m[1])+'")',css)
assert 'assets/' not in css
html=rep(html,'<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
art={a.stem:data(a) for a in sorted(files.glob('*.webp'))}
prelude='<script>window.localCourt=true; const localArt='+json.dumps(art,separators=(',',':'))+';</script>\n'
def inline(m):
    name=m[1]
    if name in ['environment-config','environment','firebase-session','study','cloud','wallet']:
        return ''
    code=(pilot/(name+'.js')).read_text()
    if name=='ui':
        code=rep(code,"assets/'+esc(id)+'.webp","'+localArt[id]+'")
        code=rep(code,'silk.season16.v1','silk.portable.v27')
        code=code.replace('silk.selected','silk.portable.selected')
        code=rep(code,'Pour changer d’appareil, déposez une copie dans le coffre.', 'Cette édition hors ligne conserve votre progression dans ce navigateur uniquement.')
        code=rep(code,'The Social Season · V0.41 · Aucun paiement réel','Édition hors ligne · V0.41 · Aucun paiement réel')
    if name=='society':
        code=rep(code,"'assets/'+stories[k].portrait+'.webp'","localArt[stories[k].portrait]")
    assert '</script' not in code.lower()
    return '<script>\n'+code+'\n</script>\n'
html=rep(html,'</head>',prelude+'</head>')
html=re.sub(r'<script src="([\w-]+)\.js"></script>',inline,html)
assert 'assets/' not in html and '<script src' not in html
licences='\n'.join(f.read_text() for f in files.glob('*-LICENSE.txt'))
html=rep(html,'</body>','<!--'+licences.replace('--','—')+'-->\n</body>')
(base/'Silk-Society.html').write_text(html)
