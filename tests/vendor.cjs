const fs = require('node:fs')
fs.mkdirSync('public/vendor',{recursive:true})
for (const module of ['app','auth','firestore']) {
  const file='firebase-'+module+'-compat.js'
  fs.copyFileSync('node_modules/firebase/'+file, 'public/vendor/'+file)
}
