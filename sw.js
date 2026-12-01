// Spotiwind : service worker minimal, pour que l'app s'installe sur l'écran d'accueil.
// La page est toujours rechargée depuis le réseau ; la dernière version reçue sert seulement hors connexion.
const CACHE = "spotiwind-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if(r.method !== "GET" || r.mode !== "navigate") return;          // prévisions, API, polices : rien n'est intercepté
  e.respondWith(fetch(r).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put("./", copy)).catch(()=>{});
    return res;
  }).catch(() => caches.match("./").then(m => m || Response.error())));
});
