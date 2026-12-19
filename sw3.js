/* sw3.js — кеш редактора стікерів і шрифтів: сторінка, Google Fonts (CSS і файли), списки іконок з jsDelivr. Працює офлайн після першого відкриття. */
const STATIC='stk-static-1',FONTS='stk-fonts-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('stk-')&&n!=STATIC&&n!=FONTS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* кеш-спершу: файли шрифтів і версіоновані дані (незмінні) */
const cf=async(r,n)=>{const c=await caches.open(n),h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok||x.type=='opaque')c.put(r,x.clone());return x};
/* кеш + оновлення у фоні: сторінка та CSS шрифтів */
const swr=(e,n)=>caches.open(n).then(async c=>{
 const h=await c.match(e.request),p=fetch(e.request).then(x=>{if(x.ok||x.type=='opaque')c.put(e.request,x.clone());return x});
 e.waitUntil(p.catch(()=>0));
 return h||p.catch(()=>caches.match(self.registration.scope))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(u.hostname=='fonts.gstatic.com'||u.hostname=='cdn.jsdelivr.net')e.respondWith(cf(r,FONTS));
 else if(u.hostname=='fonts.googleapis.com')e.respondWith(swr(e,FONTS));
 else if(u.origin==location.origin)e.respondWith(swr(e,STATIC))});
/* наперед завантажує сторінку, CSS шрифтів і файли кирилиці та латиниці (+ іконкові шрифти) для роботи офлайн */
async function warm(m){
 const s=await caches.open(STATIC),c=await caches.open(FONTS);
 if(m.page)try{await s.add(m.page)}catch(x){}
 for(const u of m.css||[])try{
  const r=await fetch(u);if(!r.ok)continue;await c.put(u,r.clone());
  const t=await r.text(),re=/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{[^}]*?font-family:\s*'([^']+)'[^}]*?url\((https:[^)]+)\)/g;let q;
  while(q=re.exec(t)){const f=q[3];
   if(!(/^(cyrillic|latin)$/.test(q[1])||/Material|MS Fill/.test(q[2]))||await c.match(f))continue;
   try{const x=await fetch(f,{mode:'cors'});if(x.ok)await c.put(f,x)}catch(x){}}
 }catch(x){}}
self.addEventListener('message',e=>{if(e.data&&(e.data.css||e.data.page))e.waitUntil(warm(e.data))});
