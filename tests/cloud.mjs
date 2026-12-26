import {initializeApp,deleteApp} from 'firebase/app'
import {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword} from 'firebase/auth'
import {getFirestore,connectFirestoreEmulator,doc,getDocFromServer,collection,getDocs,setDoc,updateDoc,deleteDoc,serverTimestamp} from 'firebase/firestore'
import assert from 'node:assert/strict'
const clients=[]
function client(){
 const app=initializeApp({projectId:'demo-silk-society',apiKey:'local-test'},'test'+clients.length)
 clients.push(app)
 const auth=getAuth(app),db=getFirestore(app)
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true})
 connectFirestoreEmulator(db,'127.0.0.1',8787)
 return {auth,db}
}
const deny=p=>assert.rejects(p,e=>e.code==='permission-denied')
const make=async c=>(await createUserWithEmailAndPassword(c.auth,crypto.randomUUID()+'@example.test','test-only')).user
try{
 const a=client(),b=client(),second=client(),alice=await make(a)
 const ref=c=>doc(c.db,'players',alice.uid)
 const identity={name:'Élodie',personal:[0,1,2,2,1],base:[2,2,2,2]}
 const initial={identity,progress:'{}',revision:1,updatedAt:serverTimestamp()}
 await deny(getDocFromServer(ref(b)))
 await deny(setDoc(ref(a),{...initial,identity:{...identity,base:[4,4,4,4]}}))
 await deny(setDoc(ref(a),{...initial,identity:{...identity,personal:[0,0,9,0,0]}}))
 await setDoc(ref(a),initial)
 await make(b)
 await deny(getDocFromServer(ref(b)))
 await deny(getDocs(collection(a.db,'players')))
 const change={revision:2,progress:'{"fav":[1]}',updatedAt:serverTimestamp()}
 await deny(updateDoc(ref(b),change))
 for(const item of [{name:'Rose'},{base:[4,4,0,0]},{personal:[1,1,1,1,1]}]){
   await deny(updateDoc(ref(a),{...change,identity:{...identity,...item}}))
 }
 await deny(deleteDoc(ref(a)))
 await signInWithEmailAndPassword(second.auth,alice.email,'test-only')
 await updateDoc(ref(a),change)
 assert.equal((await getDocFromServer(ref(second))).data().progress,change.progress)
 await deny(updateDoc(ref(second),{...change,progress:'{}'}))
 console.log('OK · accès privé, validation des points et du portrait, identité figée, reprise et conflit')
}finally{await Promise.all(clients.map(deleteApp))}
