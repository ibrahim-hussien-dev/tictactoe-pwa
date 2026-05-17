// sw.js — Service Worker for Tic Tac Toe PWA
// Handles: install, activate, fetch, offline fallback, dynamic caching

const CACHE_NAME = 'ttt-cache-v1';

// App shell files to pre-cache during install
const filesToCache = [
  'index.html',
  'game.html',
  'leaderboard.html',
  'offline.html',
  '404.html',
  'manifest.json',
  'css/style.css',
  'css/game.css',
  'css/leaderboard.css',
  'js/app.js',
  'js/install.js',
  'js/game.js',
  'js/leaderboard.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

// --- INSTALL ---
// Pre-cache all static app shell files
self.addEventListener('install', event => {
  console.log('[SW] Installing...');

  // Skip waiting so the new SW activates immediately
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[SW] Pre-caching app shell files');
        return cache.addAll(filesToCache);
      })
      .catch(err => {
        console.error('[SW] Pre-cache failed:', err);
      })
  );
});

// --- ACTIVATE ---
// Clean up old caches from previous versions
self.addEventListener('activate', event => {
  console.log('[SW] Activating...');

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME) // find old cache names
          .map(name => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    })
  );

  // Take control of all pages immediately
  self.clients.claim();
});

// --- FETCH ---
// Strategy: Cache-first, with dynamic caching of new requests
self.addEventListener('fetch', event => {
  // Only handle GET requests (skip POST, etc.)
  if (event.request.method !== 'GET') return;

  // Only handle http/https requests
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {

        // If we have it cached, serve it from cache
        if (cachedResponse) {
          console.log('[SW] Serving from cache:', event.request.url);
          return cachedResponse;
        }

        // Not in cache — go to network
        console.log('[SW] Fetching from network:', event.request.url);

        return fetch(event.request)
          .then(networkResponse => {

            // If server returned 404, show our custom not-found page
            if (networkResponse.status === 404) {
              console.log('[SW] 404 — returning custom not-found page');
              return caches.match('404.html');
            }

            // Dynamically cache this new successful response
            // We must clone it because a response can only be read once
            return caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, networkResponse.clone());
                console.log('[SW] Cached new request:', event.request.url);
                return networkResponse;
              });
          })
          .catch(err => {
            // Network failed (user is offline or request errored)
            console.log('[SW] Network error, serving offline page:', err);
            return caches.match('offline.html');
          });
      })
  );
});
