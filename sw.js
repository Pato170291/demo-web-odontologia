/* =====================================================================
   sw.js · Service worker: permite instalar la web y abrirla sin conexión
   ---------------------------------------------------------------------
   - Archivos propios (index.html, data.js...): primero la red, así los
     cambios que subas se ven enseguida. Sin conexión, usa la copia guardada.
   - Tailwind, tipografía y fotos: primero la copia guardada, para que
     cargue rápido; la copia se renueva en segundo plano.
   - Los videos no se guardan: necesitan conexión.
   No hace falta tocarlo para actualizar contenido. Cambiá VERSION solo si
   querés vaciar las copias viejas de todos los celulares.
   ===================================================================== */
const VERSION = "v1";
const CACHE = "sonrisa-viva-" + VERSION;

// Lo mínimo para que la página abra sin conexión
const BASE = [
  "./",
  "index.html",
  "data.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

// Sitios externos cuyos archivos sí guardamos
const EXTERNOS = [
  "cdn.jsdelivr.net",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  "images.unsplash.com",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(BASE.map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      // Borra solo versiones viejas de esta web: en GitHub Pages otros
      // proyectos tuyos comparten el mismo dominio.
      .then((ks) => Promise.all(
        ks.filter((k) => k.startsWith("sonrisa-viva-") && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  // Los videos propios se piden por partes (Range): los deja pasar
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (url.origin === location.origin) e.respondWith(redPrimero(req));
  else if (EXTERNOS.includes(url.hostname)) e.respondWith(copiaPrimero(e, req));
});

// La página avisa qué archivos externos usó en la primera visita, cuando este
// service worker todavía no estaba activo, para guardarlos también.
self.addEventListener("message", (e) => {
  const urls = (e.data && e.data.guardar) || [];
  e.waitUntil(Promise.all(urls.map(async (u) => {
    if (!EXTERNOS.includes(new URL(u).hostname)) return;
    const c = await caches.open(CACHE);
    if (await c.match(u)) return;
    const r = await fetch(u, { mode: "cors" }).catch(() => fetch(u, { mode: "no-cors" }));
    if (sirve(r)) await c.put(u, r);
  })).catch(() => {}));
});

// "opaque" es la respuesta normal de otro dominio que no expone detalles
const sirve = (r) => r.ok || r.type === "opaque";

async function redPrimero(req) {
  const c = await caches.open(CACHE);
  try {
    // no-cache: le pregunta a GitHub si el archivo cambió
    const r = await fetch(req.url, { cache: "no-cache" });
    if (r.ok) c.put(req, r.clone());
    return r;
  } catch (err) {
    const copia = await c.match(req, { ignoreSearch: true });
    if (copia) return copia;
    if (req.mode === "navigate") return c.match("index.html");
    throw err;
  }
}

async function copiaPrimero(e, req) {
  const c = await caches.open(CACHE);
  const copia = await c.match(req.url);
  const red = fetch(req).then((r) => {
    if (sirve(r)) c.put(req.url, r.clone());
    return r;
  });
  if (!copia) return red;
  e.waitUntil(red.catch(() => {}));
  return copia;
}
