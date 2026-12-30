"""One heart, independent episode records and the same journey on both clients."""
import json
from build import ROOT
from salon52 import apply as salon
from courrier52 import apply as letters
from collections53 import apply as collections


def apply(change):
    assets = ROOT / 'android/web'
    def read(name):
        return (assets / name).read_text()
    def game(old,new):
        change('game.js',old,new)
    def js(obj):
        return json.dumps(obj,ensure_ascii=False,indent=1)
    pairs = {}
    for part in ('52a','52b','53a','53b'):
        pairs.update(json.loads(read('milady'+part+'.json')))
    for part in ('a','b'):
        pairs.update(json.loads(read('sorel54'+part+'.json')))
    tips={}
    reveals={}
    def translate(pair):
        fr,en=pair
        pairs[fr]=en
        fr_lines,en_lines=fr.split('\n\n'),en.split('\n\n')
        assert len(fr_lines)==len(en_lines)
        pairs.update(zip(fr_lines,en_lines))
        return fr
    for version,key in [('52','W'),('53','U'),('54','I')]:
        secret=json.loads(read('confidences'+version+'.json'))
        heading,body=map(translate,secret.pop('letter'))
        tips[key]={}
        reveals[key]={'titre':heading,'lettre':body,'scenes':{}}
        for src,row in secret.items():
            a,b,c,d=map(translate,row)
            tips[key][src]=[a,b]
            reveals[key]['scenes'][src]=[c,d]
    game("const stories={",read('milady52.js')+'\n'+read('milady53.js')+'\n'+read('passage54.js')+'\n'+read('sorel54.js')+'\nObject.assign(window.SilkEnglish??=Object.create(null),'+js(pairs)+');\nconst stories={\n W:episode52,U:episode53,I:episode54,')
    game("'T','O','A'];","'T','O','A','W'];")
    game("const goods={","const goods={\n Wlys:gift52,")
    game("case 'A':return adeleScene(r,p);","case 'W':return miladyScene(r,p);\n  case 'U':return bal53(r,p);\n  case 'I':return havane54(r,p);\n  case 'A':return adeleScene(r,p);")
    game("function startRun(p,id){","function startRun(p,id){\n if(stories[id]?.shelf==='sagas'&&!hasPass52(p,stories[id]))throw Error('Débloquez d’abord cet épisode.');")
    # Freeze the last successful crossing for this playthrough, even across a rewind.
    game("if(id==='D')r.thirst=20;", """if(id==='D')r.thirst=20;
 if(id==='P'){keepPassage54(p);r.edition54=true}
 if(id==='I'){keepPassage54(p);r.prior54={...prior54(p)}}
 if(id==='U')r.prior53={...p.solved52.lys[1]};""")
    game("if(thirst!==null)s.thirst=thirst;", """if(thirst!==null)s.thirst=thirst;
 if(r.edition54)s.edition54=true;
 if(r.prior54)s.prior54={...r.prior54};
 if(r.prior53)s.prior53={...r.prior53};""")
    game("p.earned[r.id+tag]", "p.earned[(tag==='heart'?({U:'W',I:'P'})[r.id]||r.id:r.id)+tag]")
    game("if(/^[VFXYTOA]", "if(/^[WUI]1[56]$/.test(artwork))return artwork+'soir';\n if(/^[VFXYTOA]")
    for key in ('id','v.story'):
        change('cloud.js','storyIds.includes('+key+')',"(storyIds.includes("+key+")||['U','I'].includes("+key+"))")
    # Preselect a deterministic no-draw route for second-chance search. It must
    # still satisfy the engine's exact state checks after a missed encounter.
    route={'W%02d'%i:letter for i,letter in enumerate('ABCBCABAACABDBABBA')}
    route.update({'U%02d'%i:letter for i,letter in enumerate('ABABABABABBAAABABA')})
    route.update({'I%02d'%i:letter for i,letter in enumerate('BACAABCBACABABABCA')})
    game('const piste34={','const piste34={'+js(route)[1:-1]+',')
    game('const secrets35={','const secrets35={'+js(reveals)[1:-1]+',')
    game('const conseils34={','const conseils34={'+js(tips)[1:-1]+',')
    salon(change)
    letters(change)
    change('ui.js','function intro(){',read('traversee52.js')+'\nfunction intro(){')
    change('ui.js',"epilogueText(end)+(r.id==='W'?Salon52.next():'')","epilogueText(end)+(r.id==='W'?crossing52.panel(end,false,p):'')")
    change('ui.js',"epilogueText(e)+(id==='W'?Salon52.next():'')","epilogueText(e)+(id==='W'?crossing52.panel(e,true,p):'')")
    change('ui.js',"case 'epilogue':","case 'relay52':if(!crossing52.send(p,r,k))return;break;\n  case 'epilogue':remember53(p,r);remember54(p,r);")
    change('ui.js',"function pending28(r){return !!r&&(","function pending28(r){return !!r&&(r.id==='W'&&!r.end?.contact||r.id==='U'&&!r.closed53||r.id==='I'&&!r.closed54||")
    change('ui.js',"for(const run of Object.values(p.runs))delete run.private;", "for(const run of Object.values(p.runs)){if(run.private){remember53(p,run);remember54(p,run)}delete run.private;}")
    change('ui.js',"if(data.quiet&&r)delete r.private;", "if(data.quiet&&r){if(r.private){remember53(p,r);remember54(p,r)}delete r.private;}")
    change('ui.js',"artwork=r.feedback.art;panel=outcome(p,r)", "artwork=r.id==='U'&&r.feedback.src==='U13'&&r.won&&r.flags.BOAT?'Ubarque':reaction54(r,r.feedback.art);panel=outcome(p,r)")
    change('ui.js',"return p.earned[id+'heart']?'Cœur conquis'", "return p.earned[Salon52.heart(id)+'heart']?'Cœur conquis'")
    collections(change)
    change('style.css','.reader .stage{justify-content:center}',""".reader .stage{justify-content:center}
.cross52{margin:1rem 0;padding:1rem;border:1px solid var(--line);border-radius:1rem;text-align:left;background:#21121e}
.cross52 .wide{display:block;width:100%;height:auto;max-height:none;aspect-ratio:1/1;border-radius:.65rem}
.cross52 blockquote{margin:1rem 0;text-align:center;letter-spacing:.1em;color:var(--gold)}
.cross52 button{min-height:44px;width:100%;white-space:normal;margin:.35rem 0;line-height:1.35}
""")
