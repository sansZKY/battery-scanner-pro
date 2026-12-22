const DB='scanbat-db', STORE='state', KEY='main';
let memory=null;
function valid(x){return x&&Array.isArray(x.sessions)&&x.sessions.length&&x.settings&&x.sessions.every(s=>typeof s.id==='string'&&Array.isArray(s.sections)&&s.sections.every(q=>typeof q.id==='string'&&Array.isArray(q.items)&&q.items.every(v=>typeof v.code==='string')))}
function openDB(){return new Promise((resolve,reject)=>{if(!('indexedDB'in window))return reject(Error('IndexedDB tidak tersedia'));let r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
export async function loadState(fallback){try{let db=await openDB();let x=await new Promise((res,rej)=>{let t=db.transaction(STORE,'readonly').objectStore(STORE).get(KEY);t.onsuccess=()=>res(t.result);t.onerror=()=>rej(t.error)});db.close();if(valid(x))return x}catch{}try{let x=JSON.parse(localStorage.getItem(KEY));if(valid(x))return x}catch{}return fallback}
export async function saveState(x){memory=x;try{let db=await openDB();await new Promise((res,rej)=>{let t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(x,KEY);t.oncomplete=res;t.onerror=()=>rej(t.error)});db.close();return 'indexeddb'}catch{}try{localStorage.setItem(KEY,JSON.stringify(x));return 'localstorage'}catch{return 'memory'}}
export function memoryState(){return memory}
