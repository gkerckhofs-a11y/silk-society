'use strict';
const {onRequest}=require('firebase-functions/v2/https');
const {initializeApp}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore}=require('firebase-admin/firestore');
const {handler}=require('./wallet43.cjs');
const {playApi}=require('./stores.cjs');
const app=initializeApp();
const handle=handler({auth:getAuth(app),db:getFirestore(app),play:playApi('app.silksociety.game')});
exports.wallet43=onRequest({
 region:'europe-west1',minInstances:0,maxInstances:1,memory:'256MiB',
 cpu:'gcf_gen1',concurrency:1,timeoutSeconds:40,invoker:'public',
 serviceAccount:'silk-wallet43@silk-society.iam.gserviceaccount.com'
},(req,res)=>{
 if(process.env.GCLOUD_PROJECT!=='silk-society'||process.env.FUNCTIONS_EMULATOR||process.env.FIREBASE_AUTH_EMULATOR_HOST||process.env.FIRESTORE_EMULATOR_HOST)
  return res.status(503).end();
 return handle(req,res)
});
