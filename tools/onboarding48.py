"""Entrée et mise en situation communes aux deux interfaces."""
from pathlib import Path

def apply(dest,change):
    def ui(old,new):change('ui.js',old,new)
    def vault(old,new):change('cloud.js',old,new)
    ui('function intro(){',Path(__file__).with_name('entry48.js').read_text()+'\nfunction intro(){')
    ui(" (window.Vault?btn('vault:open',ico('key')+'Mon compte et mes sauvegardes','vault28'):'')+","")
    ui("""'<div class="enter28">'+btn('begin','Créer mon personnage'+ico('right'),'primary cta28')+""",
       """'<div class="enter28">'+(window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 login48'):'')+
 btn('quick48','Créer mon personnage'+ico('right'),'primary cta28')+
 btn('begin',lang48('Création sur mesure','Custom character'),'link')+""")
    ui("return '<div class=\"front28\">'+", """return '<div class="front28">'+(window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 access48'):'')+""")
    ui("case 'begin':","""case 'quick48':case 'begin':
   if(p)return;
   if(a==='quick48')Object.assign(d,{quick48:true,house:'Clairval',points:{...profiles[5][2]},profile:5});
   else delete d.quick48;""")
    ui("main('begin:'+id","main('quick48:'+id")
    ui("if(!step){","if(!step&&d.quick48)html=quick48(d);else if(!step){")
    ui("+(step+1)+' / 4</span>", "+(d.quick48?'1 / 1':(step+1)+' / 4')+'</span>")
    ui("""app.querySelector('[data-do="talents"]').disabled""","""app.querySelector(data.draft.quick48?'[data-do="seal"]':'[data-do="talents"]').disabled""")
    ui("case 'seal':if(!p){","case 'seal':if(!p&&d.face>=0&&d.name.trim()){delete d.quick48;")
    ui("'+s.hint+'</p>'+Mobile43", "'+s.hint+'</p>'+context48(id,true)+Mobile43")
    ui("+'<p>'+s.note+' Romance", "+context48(id,true)+'<p>'+s.note+' Romance")
    ui("sc.title)+txt(sc.body)", "sc.title)+(r.scene===r.id+'00'?context48(r.id):'')+txt(sc.body)")
    vault('await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);',"""await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
   app.auth().onAuthStateChanged(()=>{
    for(const link of document.querySelectorAll('.login48,.access48')){
     link.innerHTML=ico('key')+Vault.label48();
     SilkLanguage.localize(link)
    }
   });""")
    vault("return {action,snapshot","return {label48:()=>app?.auth().currentUser?'Mon compte et mes sauvegardes':'Se connecter',action,snapshot")
    vault("show('login','Mon coffre privé','<p>Connectez-vous pour retrouver votre personnage. La connexion prend fin au rechargement de la page.</p>'+",
          """show('login','Se connecter','<p translate="no">'+lang48('Retrouvez votre personnage avec votre adresse e-mail. Recharger la page vous déconnecte.','Use your email to find your character. Reloading signs you out.')+'</p>'+""")
    vault("button('load','Restaurer dans une place libre')","(data.p?button('load','Restaurer dans une place libre'):main('vault:load',lang48('Reprendre ma partie','Resume my game')))")
    vault("main(signed?'vault:open':'vault:register','Sauvegarder mon personnage')","main(signed?'vault:open':'vault:register',signed?'Sauvegarder mon personnage':'Créer un compte')")
    with (dest/'style.css').open('a') as f:
        f.write("""
.start28 .login48{border:1px solid #d3b27e;border-radius:12px;color:#ffe4b2;min-height:48px;background:#1e0e1ecc;font-size:1.04rem}
.front28>.access48{display:flex;width:fit-content;margin:0 0 6px auto;border:0;min-height:44px;color:var(--gold)}
.role48{border-left:2px solid #c39961;padding:4px 0 4px 14px;line-height:1.5;text-align:left;font-style:italic}
""")
