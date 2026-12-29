const path=require('node:path');
global.window={};
require('../public/pilot/mentions.js');
require('../android/web/privacy45.js');
function policy(lang){
 const html=window.SilkPrivacy45(lang)+window.SilkNotices.html(lang,'firebase');
 const heading=lang==='fr'?'Politique de confidentialité':'Privacy policy';
 return '<article id="'+lang+'" lang="'+lang+'"><h2>'+heading+'</h2>'+html.replaceAll('href="suppression.html"','href="https://silksociety.app/suppression.html"')+'</article>'
}
const privacy=`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Silk Society · Politique de confidentialité / Privacy policy</title>
<meta name="referrer" content="no-referrer">
<style>
body{max-width:43rem;margin:auto;padding:2rem 1.4rem 5rem;background:#fff9f0;color:#2d1728;font:1.04rem/1.65 system-ui,sans-serif;overflow-wrap:anywhere}
h1,h2,h3{font:normal 2.2rem/1.1 Georgia,serif;color:#57283e}
h1{font-size:3rem;margin-bottom:.3rem}
h3{font-size:1.6rem;margin-bottom:.4rem}a{color:#742241;text-underline-offset:.2em}
nav{display:flex;gap:1.4rem;margin:1.5rem 0}article{border-top:1px solid #c9a381;margin-top:1.5rem}
</style></head>
<body><header><h1>Silk Society</h1>Le Ludificateur · Guillaume Kerckhofs
<nav><a href="#fr">Français</a><a href="#en" lang="en">English</a></nav></header>
<main>${policy('fr')}${policy('en')}</main></body></html>`;
process.stdout.write(privacy+'\n')
