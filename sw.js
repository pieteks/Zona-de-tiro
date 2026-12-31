const C='zona-29c7b28d75',A=['./','app.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zona-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// com internet pega a versão nova; sem internet, ou se demorar 4 s, usa a guardada
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const nav=r.mode==='navigate',chave=nav?'./':r;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(chave),rede=fetch(r).then(x=>{if(x.ok)c.put(chave,x.clone());return x;});if(!g)return rede;rede.catch(()=>{});if(!nav)return g;return Promise.race([rede.catch(()=>g),new Promise(o=>setTimeout(()=>o(g),4000))]);})());});
