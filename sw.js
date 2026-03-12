const CACHE_NAME = 'inventory-v1';
const STATIC_ASSETS = [
    './',
    './index.html',
    './css/styles.css',
    './app.js',
    './db.js',
    './images/logo_orange_gta_grandtheftauto_icon_134354.png'
];

// Install: Pre-cache App Shell
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log("SW: Pre-cacheando App Shell");
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

// Activate: Log status
self.addEventListener("activate", (event) => {
    console.log("SW: Service Worker Activo");
});

// Fetch: Cache First Strategy
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            // Return from cache, or fallback to network
            return cachedResponse || fetch(event.request);
        })
    );
});