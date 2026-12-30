"""Append episode one to the two derived editions, leaving the frozen pilot intact."""
import json
from build import ROOT
from salon52 import apply as salon
from courrier52 import apply as letters


def apply(change):
    assets = ROOT / 'android/web'
    def read(name):
        return (assets / name).read_text()
    def game(old,new):
        change('game.js',old,new)
    def js(obj):
        return json.dumps(obj,ensure_ascii=False,indent=1)
    pairs = {}
    for part in ('a','b'):
        pairs.update(json.loads(read('milady52'+part+'.json')))
    tips={}
    reveals={}
    def translate(pair):
        fr,en=pair
        pairs[fr]=en
        fr_lines,en_lines=fr.split('\n\n'),en.split('\n\n')
        assert len(fr_lines)==len(en_lines)
        pairs.update(zip(fr_lines,en_lines))
        return fr
    secret=json.loads(read('confidences52.json'))
    heading,body=map(translate,secret.pop('letter'))
    for src,row in secret.items():
        a,b,c,d=map(translate,row)
        tips[src]=[a,b]
        reveals[src]=[c,d]
    game("const stories={",read('milady52.js')+'\nObject.assign(window.SilkEnglish??=Object.create(null),'+js(pairs)+');\nconst stories={\n W:episode52,')
    game("'T','O','A'];","'T','O','A','W'];")
    game("const goods={","const goods={\n Wlys:gift52,")
    game("case 'A':return adeleScene(r,p);","case 'W':return miladyScene(r,p);\n  case 'A':return adeleScene(r,p);")
    game("function startRun(p,id){","function startRun(p,id){\n if(stories[id]?.shelf==='sagas'&&!hasPass52(p,stories[id]))throw Error('Débloquez d’abord cet épisode.');")
    game("if(/^[VFXYTOA]", "if(/^W1[56]$/.test(artwork))return artwork+'soir';\n if(/^[VFXYTOA]")
    # Preselect a deterministic no-draw route for second-chance search. It must
    # still satisfy the engine's exact state checks after a missed encounter.
    route={'W%02d'%i:letter for i,letter in enumerate('ABCBCABAACABDBABBA')}
    game('const piste34={','const piste34={'+js(route)[1:-1]+',')
    game('const secrets35={','const secrets35={\n W:'+js({'titre':heading,'lettre':body,'scenes':reveals})+',')
    game('const conseils34={','const conseils34={\n W:'+js(tips)+',')
    salon(change)
    letters(change)
    change('ui.js','function intro(){',read('traversee52.js')+'\nfunction intro(){')
    change('ui.js',"epilogueText(end)+(r.id==='W'?Salon52.next():'')","epilogueText(end)+(r.id==='W'?crossing52.panel(end,false,p):'')")
    change('ui.js',"epilogueText(e)+(id==='W'?Salon52.next():'')","epilogueText(e)+(id==='W'?crossing52.panel(e,true,p):'')")
    change('ui.js',"case 'epilogue':","case 'relay52':if(!crossing52.send(p,r,k))return;break;\n  case 'epilogue':")
    change('ui.js',"function pending28(r){return !!r&&(","function pending28(r){return !!r&&(r.id==='W'&&!r.end?.contact||")
    change('style.css','.reader .stage{justify-content:center}',""".reader .stage{justify-content:center}
.cross52{margin:1rem 0;padding:1rem;border:1px solid var(--line);border-radius:1rem;text-align:left;background:#21121e}
.cross52 .wide{display:block;width:100%;height:auto;max-height:none;aspect-ratio:1/1;border-radius:.65rem}
.cross52 blockquote{margin:1rem 0;text-align:center;letter-spacing:.1em;color:var(--gold)}
.cross52 button{min-height:44px;width:100%;white-space:normal;margin:.35rem 0;line-height:1.35}
""")
