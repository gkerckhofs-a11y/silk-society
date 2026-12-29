'use strict';
// Aucun basculement automatique vers le pilote ou la production.
window.SilkEnvironment = (() => {
 const config=window.SilkEnvConfig||{};
 const name=config.environment||'unconfigured';
 const emulator=name==='local'&&config.status==='emulator'&&config.projectId==='demo-silk-society';
 const cloud=['pilot','staging','production'].includes(name)&&['existing','configured'].includes(config.status)&&typeof config.projectId==='string'&&!config.projectId.startsWith('demo-');
 const host=location.hostname||'';
 const protocol=location.protocol;
 const allowed=Array.isArray(config.hosts)&&config.hosts.includes(host);
 const enabled=allowed&&(emulator?['http:','https:'].includes(protocol):cloud&&protocol==='https:');
 function requireBackend(){
  if(!enabled)throw Error('Environnement Firebase non configuré pour cette adresse.');
  return config.projectId
 }
 return Object.freeze({name,emulator:emulator&&enabled,enabled,study:enabled&&config.study===true,payments:false,projectId:config.projectId||null,requireBackend})
})();
