"""One atlas per 16 portraits. Preserve original IDs across local and cloud saves."""
from build import ROOT
import shutil
ATLASES={f'portraits49/{i}.webp' for i in range(4)}

def apply(dest,change):
    mobile=ROOT/'android/web'
    (dest/'portraits49').mkdir(exist_ok=True)
    for name in ATLASES:shutil.copyfile(mobile/name,dest/name)
    with (dest/'style.css').open('a') as f:f.write('\n'+(mobile/'gallery49.css').read_text())
    change('game.js','d.face>=24','d.face>=408')
    change('cloud.js','p.face>=24','p.face>=408')
    def ui(old,new):change('ui.js',old,new)
    ui('function intro(){',(mobile/'gallery49.js').read_text()+'\nfunction intro(){')
    ui("const art=(id,alt='',cls='')=>", """const art=(id,alt='',cls='')=>/^face[0-9]+$/.test(id)&&+id.slice(4)>=24?Gallery49.paint(+id.slice(4)):""")
    old=next(l for l in (dest/'ui.js').read_text().splitlines() if l.startswith("  html=title('La galerie'"))
    ui(old, """  html=title('La galerie','Votre portrait')+Gallery49.gallery(d)+""" +old[old.index("""'<label for="name">"""):])
    ui("case 'gallery':d.gallery=k;stay=true;break;","""case 'type49':case 'filter49':case 'reset49':
   if(p||data.page!=='faces')return;
   d.filters49??=[];
   if(a==='reset49')d.filters49=[];
   else if(a==='type49')d.filters49[0]=k==='all'?'':k;
   else d.filters49[+k]=n;
   d.page49=0;stay=true;break;
  case 'page49':
   d.page49=Math.max(0,Math.min((d.page49||0)+Number(k),Math.ceil(Gallery49.list(d).length/12)-1));stay=true;break;
  case 'iris49':
   if(p||d.face<24||!(/^[0-5]$/).test(k))return;
   d.face=Gallery49.base(d.face)+64*Number(k);stay=true;break;""")
    ui("case 'face':d.face=+k;", """case 'face':if(!Number.isInteger(+k)||+k<0||+k>=88)return;
   d.face=+k>=24?+k+Gallery49.shade(d.face)*64:+k;""")
    ui("if(a==='house'&&window.innerWidth", """if(a==='face')app.querySelector('.preview49')?.scrollIntoView({block:'nearest'});
 if(a==='page49')app.querySelector('.atelier49')?.scrollIntoView({block:'start'});
 if(a==='house'&&window.innerWidth""")
