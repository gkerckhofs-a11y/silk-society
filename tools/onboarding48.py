"""Entrée et mise en situation communes aux deux interfaces."""
from pathlib import Path

def apply(dest,change):
    def ui(old,new):change('ui.js',old,new)
    def vault(old,new):change('cloud.js',old,new)
    ui('function intro(){',Path(__file__).with_name('entry48.js').read_text()+'\nfunction intro(){')
    ui(" (window.Vault?btn('vault:open',ico('key')+'Mon compte et mes sauvegardes','vault28'):'')+","")
    ui("""'<div class="enter28">'+btn('begin','Créer mon personnage'+ico('right'),'primary cta28')+""",
       """'<div class="enter28">'+(window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 login48'):'')+
 btn('begin','Créer mon personnage'+ico('right'),'primary cta28')+""")
    ui("return '<div class=\"front28\">'+", """return '<div class="front28">'+(window.Vault?btn('vault:open',ico('key')+Vault.label48(),'vault28 access48'):'')+""")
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
    # Keep the existing save flow and its separate consent when adding a copy later.
    def replace_block(start,end,body):
        source=(dest/'cloud.js').read_text()
        i=source.index(start)
        vault(source[i:source.index(end,i)],body)
    replace_block(" function register("," function forgot(",Path(__file__).with_name('register48.js').read_text())
    vault("</p><p>Pour retrouver votre personnage sur un autre appareil, déposez une copie dans votre coffre privé.</p>",
          """</p><p translate="no">'+lang48('Le compte est facultatif. Il vous permet de retrouver votre partie sur un autre appareil.','An account is optional. It lets you resume your game on another device.')+'</p>""")
    vault("'Votre partie est enregistrée dans ce navigateur. Le coffre reste accessible dans les préférences.'", "lang48('Votre partie est enregistrée sur cet appareil.','Your game is saved on this device.')")
    replace_block(""" aria-controls="pass21"""," function legal(", """ aria-controls="pass21" aria-pressed="false"')+'</div>'
 }
""")
    vault("if(pass!==el('passConfirm38')?.value)return error('Les deux mots de passe sont différents.')","")
    vault("if(el('passConfirm38'))el('passConfirm38').type='text';","")
    vault("function checkReceipt(){","function checkReceipt(accepted=false){")
    vault("if(!el('agree38')?.checked)", "if(!accepted&&!el('agree38')?.checked)")
    vault("async function action(k){","""async function action(k){
  if(k==='create')return;
  const accepted=k==='accept48'&&screen==='register';
  if(k==='accept48'&&!accepted)return;
  if(accepted)k='create';""")
    vault("||checkReceipt();","||checkReceipt(accepted);")
    vault("return done('Votre compte est créé. La première copie de '+data.p.name+' est enregistrée.')","return created48()")
    vault("el('adult38')?.focus?.();return\n  }", """if(el('status38'))el('status38').textContent='';
   el(screen==='register'?'ack38':'adult38')?.scrollIntoView?.({block:'nearest'});return
  }""")
    vault("'Lire et confirmer les mentions légales et la politique de confidentialité'",
          """lang48('Lire les mentions légales et la politique de confidentialité','Read legal and privacy notice')""")
    ui("e.preventDefault();modal.querySelector('[data-submit38]')?.click()", """e.preventDefault();
  if(modal.querySelector('[data-view38="register"]')){
   document.getElementById(e.target.id==='mail21'?'pass21':'adult38')?.focus()
  }else modal.querySelector('[data-submit38]')?.click()""")
    with (dest/'style.css').open('a') as f:
        f.write("""
.start28 .login48{border:1px solid #d3b27e;border-radius:12px;color:#ffe4b2;min-height:48px;background:#1e0e1ecc;font-size:1.04rem}
.front28>.access48{display:flex;width:fit-content;margin:0 0 6px auto;border:0;min-height:44px;color:var(--gold)}
.role48{border-left:2px solid #c39961;padding:4px 0 4px 14px;line-height:1.5;text-align:left;font-style:italic}
""")
