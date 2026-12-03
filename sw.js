// Service worker mínimo: hace que Android ofrezca instalar la app.
// No guarda datos: la Despensa vive en Claude.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
