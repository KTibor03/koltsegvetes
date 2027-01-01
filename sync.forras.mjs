import {initializeApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,onAuthStateChanged,signInWithEmailAndPassword,signOut,sendPasswordResetEmail} from 'firebase/auth';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,setDoc,onSnapshot} from 'firebase/firestore';
const cfg=window.FIREBASE_CONFIG||{},ok=!!cfg.apiKey&&!/IDE_/.test(Object.values(cfg).join());
if(ok){
  const app=initializeApp(cfg),auth=getAuth(app);auth.languageCode='hu';
  if(window.AUTH_EMULATOR)connectAuthEmulator(auth,window.AUTH_EMULATOR,{disableWarnings:true});
  const fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
  /* Internet nélkül a mentés a készüléken marad, és később magától felmegy: ezért nem várunk rá a végtelenségig. */
  const soon=(p,bad)=>{p.catch(bad);return Promise.race([p,new Promise(r=>setTimeout(r,navigator.onLine?2500:0))])};
  window.sync={ok,onUser:f=>onAuthStateChanged(auth,f),login:(e,p)=>signInWithEmailAndPassword(auth,e,p),logout:()=>signOut(auth),reset:e=>sendPasswordResetEmail(auth,e),
    col:(uid,bad)=>{const c=collection(fs,'users',uid,'adatok');return{doc:id=>({update:d=>soon(setDoc(doc(c,id),d,{merge:true}),bad)}),onSnapshot:(n,e)=>onSnapshot(c,{includeMetadataChanges:true},n,e)}}};
}else window.sync={ok};
