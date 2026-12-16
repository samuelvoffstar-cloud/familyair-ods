/* Family Air ODS · versión 2af98e9c5a. Lo genera test/web-build.js. */
const CACHE = 'familyair-ods-2af98e9c5a';
const ARCHIVOS = ['./', './index.html', './avisos.js', './navidad.js', './anonuevo.js', './asesor.js', './comercial.js', './contabilidad.js', './contactar.js', './finanzas.js', './incentivos.js', './linea.js', './pendientes.js', './recap.js', './manifest.json', './icono-180.png', './icono-192.png', './icono-512.png', './logo.png', './privacidad.html', './terminos.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('familyair-ods-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Solo se guardan los archivos de la app y las letras de Google Fonts. Las llamadas al servidor (POST a Apps Script) nunca pasan por aquí.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const propio = u.origin === self.location.origin, letras = /fonts.(googleapis|gstatic).com$/.test(u.hostname);
  if (!propio && !letras) return;
  // Copia guardada al instante; se actualiza en segundo plano para la próxima vez.
  // Las letras van en una caché aparte que no se borra al publicar una versión nueva (09/12/2026): no se descargan otra vez.
  e.respondWith(caches.open(letras ? 'familyair-letras' : CACHE).then(c => c.match(r, { ignoreSearch: propio }).then(guardada => {
    const red = fetch(propio ? new Request(r, { cache: 'no-cache' }) : r).then(resp => { if (resp && (resp.ok || resp.type === 'opaque')) c.put(r, resp.clone()); return resp; }).catch(() => guardada || (r.mode === 'navigate' ? c.match('./index.html') : undefined));
    return guardada || red;
  })));
});
// Avisos al celular (09/12/2026, Firebase Cloud Messaging): llegan aunque la app esté cerrada. Tocar el aviso abre la
// orden (o la sección) en la ventana que ya esté abierta, o abre la app.
self.addEventListener('push', e => {
  let j = {}; try { j = e.data ? e.data.json() : {}; } catch (x) { j = {}; }
  const d = j.data || j.notification || {};
  e.waitUntil(self.registration.showNotification(d.titulo || d.title || 'Family Air', {
    body: d.texto || d.body || '', icon: './icono-192.png', tag: d.tag || undefined, renotify: !!d.tag,
    data: { panel: d.panel || '', ruta: d.ruta || '' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const base = new URL(self.registration.scope).pathname;
    const c = l.filter(x => new URL(x.url).pathname.indexOf(base) === 0)[0];
    if (c) { c.postMessage({ tipo: 'aviso', panel: d.panel, ruta: d.ruta }); return c.focus(); }
    return self.clients.openWindow(d.panel ? './#aviso/' + d.panel + '/' + encodeURIComponent(d.ruta || '') : './');
  }));
});
S
