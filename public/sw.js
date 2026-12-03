// Service worker de Piñonario: permite instalar el sitio como app y abrir lo ya visitado sin conexión.
// Páginas: primero la red (siempre la versión publicada) y, si no hay conexión, la copia guardada.
// Archivos de /_next/static/ (llevan hash en el nombre, nunca cambian): primero la copia guardada.
// Solo mismo origen y GET: las estadísticas (Umami) y todo lo externo pasan sin tocar.
const CACHE = "pinonario-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/")) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
        return res;
      })),
    );
    return;
  }

  if (req.mode === "navigate") {
    const clave = url.origin + url.pathname; // sin ?parámetros: una copia por página
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(clave, copia)); }
          return res;
        })
        .catch(() =>
          caches.match(clave).then((hit) => hit || caches.match(url.origin + (url.pathname.startsWith("/en/") ? "/en/" : "/")))
            .then((hit) => hit || new Response("Sin conexión / Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })),
        ),
    );
  }
});
