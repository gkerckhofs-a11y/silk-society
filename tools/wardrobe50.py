"""Resolve a default at display time so earlier saves benefit without a migration."""
def apply(change):
    def ui(old,new):change('ui.js',old,new)
    ui('function styleChoice(){',"""function wornCut50(p){
 // Only an actual equip action sets wornCut. Trying on a look is independent.
 if(p.wornCut==='m'||p.wornCut==='f')return p.wornCut;
 if(p.gender==='men')return 'm';
 if(p.gender==='women')return 'f';
 return Gallery49.portraitCut(p.face)
}
function previewCut50(p){
 return data.cut==='m'||data.cut==='f'?data.cut:wornCut50(p)
}
function styleChoice(p){""")
    ui("?styleChoice():","?styleChoice(p):")
    ui("p.wornCut||'f'", "wornCut50(p)")
    ui("data.cut||'f'", "previewCut50(p)")
    ui("p.wornCut=n||'f'", "p.wornCut=n||previewCut50(p)")
    ui("p.wear=null;p.wornCut=k;", "p.wear=null;p.wornCut=data.cut=k;")
    ui("cut==='m'?'Habit de soirée':'Robe de bal'", "k==='city'?(cut==='m'?'Masculin':'Féminin'):cut==='m'?'Habit de soirée':'Robe de bal'")
    ui("const note=first==='all'?'Ce choix facultatif change uniquement l’ordre des rencontres.':", """const note=first==='all'?lang48('Sans précision, la tenue offerte suit le portrait.','If unspecified, the starting outfit matches your portrait.'):""")
    ui("'+note+'</small></fieldset>'","""'+note+' <span translate="no">'+lang48('Vous pouvez changer de coupe gratuitement dans la garde-robe.','You can switch cuts for free in your wardrobe.')+'</span></small></fieldset>'""")
