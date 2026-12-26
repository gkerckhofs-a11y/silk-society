const main=document.querySelector('main'),save={},traits=['Audace','Observation','Empathie','Charme']
const btn=(label,action,style='pill')=>'<button class="'+style+'" onclick="'+action+'">'+label+'</button>'
const total=()=>3
function persist(){}
addEventListener('DOMContentLoaded',()=>showBall())
