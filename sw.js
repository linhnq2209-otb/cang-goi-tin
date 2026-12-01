/* Vua Học Bá · bản chạy offline (30/11). Trang chính: ưu tiên mạng (để luôn nhận bản mới), mất mạng thì lấy bản đã lưu.
   Ảnh, biểu tượng: lấy bản lưu trước. Lệnh gọi trạm (Apps Script, Firebase…) không bao giờ bị lưu. */
const V='vhb-v1',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
  e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok&&/\.(png|jpg|svg|webp|webmanifest|woff2?)$/.test(u.pathname)){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
