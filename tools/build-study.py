"""Bundle the isolated test. No account SDK, hosted settings or network needed."""
from pathlib import Path
import base64, json, re, sys
root=Path(__file__).resolve().parents[1]/'public'
page=(root/'essai.html').read_text()
def asset(name):
    kind='font/ttf' if name.endswith('.ttf') else 'image/webp'
    return 'data:'+kind+';base64,'+base64.b64encode((root/name).read_bytes()).decode()
def css(m):
    text=(root/m[1]).read_text()
    return '<style>'+re.sub(r'url\(([^)]+)\)',lambda u:'url('+asset(u[1])+')',text)+'</style>'
def js(m):
    text=(root/m[1]).read_text()
    assert '</script' not in text
    return '<script>'+text+'</script>'
assets={str(f.relative_to(root)):asset(str(f.relative_to(root))) for pattern in ('*-art/*.webp','arc?.webp','scenes/*.webp') for f in root.glob(pattern)}
books={id:json.loads((root/'stories'/(id+'.json')).read_text()) for id in ['lot','loge','maree','cygne']}
page=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,page)
page=page.replace('<script src="src/study-start.js">','<script>window.testArt='+json.dumps(assets)+';window.testStories='+json.dumps(books).replace('<','\\u003c')+'</script><script src="src/study-start.js">')
page=re.sub(r'<script src="([^"]+)"></script>',js,page)
page=page.replace('<title>',"""<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'"><title>""")
page+='\n<!-- '+(root/'OFL.txt').read_text()+' -->'
Path(sys.argv[1]).write_text(page)
