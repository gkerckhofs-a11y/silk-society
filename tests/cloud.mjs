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
 for(const personal of [[6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,5],[0,0,0,0,0,1],[0,6,0,0,0,1,1],[0,1,0,0,0,5,0],[0,1,0,0,0,0,4]]) await deny(setDoc(ref(a),{...initial,identity:{...identity,personal}}))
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
 const bob=b.auth.currentUser
 await setDoc(doc(b.db,'players',bob.uid),initial)
 const profile={name:identity.name,personal:identity.personal}
 const sa=doc(a.db,'salon',alice.uid),sb=doc(b.db,'salon',bob.uid)
 await setDoc(sa,profile)
 await deny(getDocFromServer(doc(b.db,'salon',alice.uid)))
 await deny(setDoc(sb,{...profile,name:'Autre'}))
 await setDoc(sb,profile)
 const club=(db,id,room='1')=>doc(db,'circles',room,'guests',id)
 await setDoc(club(a.db,alice.uid),profile)
 await deny(getDocFromServer(club(b.db,alice.uid)))
 await deny(setDoc(club(a.db,alice.uid,'2'),profile))
 await deny(setDoc(club(b.db,bob.uid),{...profile,love:0}))
 await setDoc(club(b.db,bob.uid),profile)
 await getDocFromServer(club(b.db,alice.uid))
 await deleteDoc(club(b.db,bob.uid))
 await deny(getDocFromServer(club(b.db,alice.uid)))
 await deleteDoc(club(a.db,alice.uid))
 const envelope={sender:alice.uid,name:identity.name,kind:'rose',body:'',at:serverTimestamp()}
 const inbox=(db,id)=>doc(db,'salon',bob.uid,'mail',id)
 const rose='rose'+alice.uid
 await setDoc(inbox(a.db,rose),envelope)
 await deny(setDoc(inbox(a.db,rose),envelope))
 await deny(getDocFromServer(inbox(a.db,rose)))
 assert.equal((await getDocFromServer(inbox(b.db,rose))).data().kind,'rose')
 const letter={...envelope,kind:'letter',body:'À demain'}
 await deny(setDoc(inbox(a.db,'fake'),{...letter,sender:bob.uid}))
 await setDoc(inbox(a.db,'one'),letter)
 const blocked=doc(b.db,'salon',bob.uid,'blocked',alice.uid)
 await setDoc(blocked,{name:identity.name})
 await deny(setDoc(inbox(a.db,'two'),letter))
 await deleteDoc(blocked)
 await deleteDoc(sb)
 await deny(setDoc(inbox(a.db,'three'),letter))
 await deleteDoc(sa)
 console.log('OK · salon, confidentialité des courriers, cadeaux uniques, blocage et retrait')
}finally{await Promise.all(clients.map(deleteApp))}
