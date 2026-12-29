"""Construit la copie Android à partir des sources, sans modifier Hosting."""
from build import ROOT, build
import shutil, tempfile
dest=ROOT/'android/build/bundled'
with tempfile.TemporaryDirectory() as td:
    src=ROOT/'android/web'
    stage=ROOT/'android/build'
    stage.mkdir(exist_ok=True,parents=True)
    package=build('pilot',td+'/pilot')
    assert package['projectId']=='silk-society'
    shutil.rmtree(dest,ignore_errors=True)
    shutil.copytree(td+'/pilot/site',dest)
    for name in ('resultats.html','results.js','results-source.js','results.css'):
        (dest/name).unlink()
    def change(file,a,b,minimum=1):
        p=dest/file
        t=p.read_text()
        assert t.count(a)>=minimum,(file,a)
        p.write_text(t.replace(a,b))
    # Les pages distantes, cadres, formulaires et scripts externes sont exclus.
    change('index.html','<meta charset="utf-8">',"""<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://www.googleapis.com https://firebaseinstallations.googleapis.com https://europe-west1-silk-society.cloudfunctions.net; base-uri 'none'; form-action 'none'; frame-src 'none'">""")
    change('index.html','<script src="language.js">','<script src="mobile43.js"></script><script src="language.js">')
    change('ui.js',"case 'notices':","case 'reminder43':return SilkDevice.reminders(SilkLanguage.current());\n  case 'notices':")
    change('ui.js',"pop('Préférences',","pop('Préférences',small('reminder43','Mes rappels de lecture')+")
    change('ui.js','V0.42','V0.43')
    change('cloud.js','const url=URL.createObjectURL','if(window.SilkDevice)return SilkDevice.exportCopy(JSON.stringify(file,null,2));\n  const url=URL.createObjectURL')
    change('wallet.js',"if(!window.SilkEnvironment?.emulator||location.protocol!=='http:'||location.port!=='8080')return;","if(!window.SilkDevice?.laboratory())return;")
    change('wallet.js',"if(!w.revision)h+=main('economy:welcome','Recevoir 130 perles de test · Gratuit');\n  else h+=", "if(w.account)h+=window.Mobile43.shop(w.account);\n  h+=")
    change('wallet.js',"if(k==='welcome')body.action='welcome';","if(k==='play')return window.Mobile43.order(u,sku);")
    change('wallet.js',"http://127.0.0.1:8081/wallet41","https://europe-west1-silk-society.cloudfunctions.net/wallet43")
    change('wallet.js','Recette locale · Aucun paiement réel.', 'Laboratoire Google Play · Carte de test uniquement.')
    change('wallet.js','if(!active())return;\n   if(!response.ok)',"if(!active())return;\n   if(response.ok&&w.account)window.Mobile43.bind(u,w.account);\n   if(!response.ok)")
    shutil.copyfile(src/'mobile43.js',dest/'mobile43.js')
