// เก็บไฟล์เกมไว้ในเครื่อง เปิดครั้งต่อไปเร็วและประหยัดเน็ต (เลขรุ่นเปลี่ยนเองทุกครั้งที่สร้างไฟล์)
const V='plk-aa43a66e',KEEP='plk-lib';
const CORE=['./','index.html','words.js','firebase-config.js','rig-data.js','img/cover.webp','img/logo.webp','img/items.webp','img/skill.webp','img/war.webp','img/misc.webp','img/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==KEEP).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const lib=/^(cdn\.jsdelivr\.net|www\.gstatic\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)&&!/\/recaptcha\//.test(u.pathname);
  if(lib){e.respondWith(caches.open(KEEP).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
  // ไลบรารีภาพ 3 มิติ : เก็บข้ามรุ่น ถ้าเปลี่ยนรุ่นให้เปลี่ยนเลขในชื่อไฟล์
  if(/\/three-\d+\.js$/.test(u.pathname)&&u.origin===location.origin){e.respondWith(caches.open(KEEP).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}));return}
  // เพลงประกอบ : เก็บข้ามรุ่น อัปเดตเกมแล้วไม่ต้องโหลดใหม่ ถ้าเปลี่ยนเพลงให้ตั้งชื่อไฟล์ใหม่
  if(/\/uploadimg\/plk-music-/.test(u.pathname)){if(r.headers.has('range'))return;e.respondWith(caches.open(KEEP).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.status===200)c.put(r,n.clone());return n}));return}
  if(u.origin!==location.origin||/teacher/.test(u.pathname))return;
  if(r.mode==='navigate'||/\.(html|js)$/.test(u.pathname)&&!/heroes|rig-data/.test(u.pathname)){ // หน้าเกมและโค้ด : ใช้ของใหม่ก่อน ถ้าไม่มีเน็ตใช้ที่เก็บไว้
    e.respondWith((async()=>{const c=await caches.open(V),k=r.mode==='navigate'?'index.html':r;try{const n=await Promise.race([fetch(r),new Promise((_,x)=>setTimeout(x,6000))]);if(n.ok)c.put(k,n.clone());return n}catch{return await c.match(k)||fetch(r)}})());return}
  e.respondWith(caches.open(V).then(async c=>{const m=await c.match(r);if(m)return m;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}))});
