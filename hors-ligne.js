/* Garde une copie de l'appli sur le téléphone, pour l'ouvrir sans réseau (à la salle, par exemple).
   À chaque nouvelle version de l'appli, on change VERSION : le téléphone retélécharge tout. */
const VERSION = "the-rise-11";
const FICHIERS = ["./", "aliments.js", "produits.js", "lecteur-code.js", "coach.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "logo.webp", "fond.webp", "epee.webp", "fleche.webp", "viande.webp", "tete.webp", "armes.webp"];

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => /^(fonte|the-rise)-/.test(n) && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", ev => {
  const r = ev.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return; // Open Food Facts passe tout droit
  ev.respondWith(caches.open(VERSION).then(c => c.match(r.mode === "navigate" ? "./" : r, { ignoreSearch: true })).then(x => x || fetch(r)));
});
