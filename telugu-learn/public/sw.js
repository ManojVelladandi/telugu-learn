/**
 * TeluguLearn Service Worker
 * Provides full offline capability:
 * - Cache-first for curriculum data and static assets
 * - Network-first for AI exercise generation
 * - Background sync for progress data
 */

const CACHE_NAME = 'telugu-learn-v1';
const CURRICULUM_CACHE = 'telugu-learn-curriculum-v1';
const CONTENT_CACHE = 'telugu-learn-content-v1';

// Static assets always cached
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/src/curriculum/curriculum-map.json'
];

// ─── Install: pre-cache static assets ─────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Pre-caching static assets');
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// ─── Activate: clean old caches ───────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => ![CACHE_NAME, CURRICULUM_CACHE, CONTENT_CACHE].includes(k))
            .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ─── Fetch: smart caching strategy ────────────────────
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // AI API calls — network only (no cache)
  if (url.hostname.includes('anthropic.com') ||
      url.hostname.includes('bhashini.gov.in') ||
      url.hostname.includes('googleapis.com')) {
    event.respondWith(fetch(request).catch(() =>
      new Response(JSON.stringify({ offline: true, error: 'AI features require internet connection' }),
        { headers: { 'Content-Type': 'application/json' } })
    ));
    return;
  }

  // Curriculum JSON — cache first, then network
  if (url.pathname.includes('curriculum-map.json') || url.pathname.includes('/curriculum/')) {
    event.respondWith(cacheFirst(request, CURRICULUM_CACHE));
    return;
  }

  // Textbook content — stale-while-revalidate
  if (url.pathname.includes('/content/') || url.hostname.includes('ncert.nic.in')) {
    event.respondWith(staleWhileRevalidate(request, CONTENT_CACHE));
    return;
  }

  // Everything else — cache first with network fallback
  event.respondWith(cacheFirst(request, CACHE_NAME));
});

// ─── Caching Strategies ───────────────────────────────
async function cacheFirst(request, cacheName) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    return new Response('Offline — content not cached yet.', { status: 503 });
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request).then(response => {
    if (response.ok) cache.put(request, response.clone());
    return response;
  }).catch(() => cached);
  return cached || networkPromise;
}

// ─── Background Sync — Progress Data ──────────────────
self.addEventListener('sync', event => {
  if (event.tag === 'sync-progress') {
    event.waitUntil(syncProgressData());
  }
});

async function syncProgressData() {
  try {
    // Get pending progress from IndexedDB via message to main thread
    const clients = await self.clients.matchAll();
    clients.forEach(client => {
      client.postMessage({ type: 'SYNC_PROGRESS' });
    });
  } catch (err) {
    console.error('[SW] Progress sync failed:', err);
  }
}

// ─── Push Notifications — Daily Study Reminders ───────
self.addEventListener('push', event => {
  const data = event.data?.json() || {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'TeluguLearn', {
      body: data.body || 'మీ రోజువారీ చదువు మీకోసం వేచి ఉంది! (Your daily study is waiting!)',
      icon: '/icons/icon-192.png',
      badge: '/icons/badge-72.png',
      tag: 'daily-reminder',
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});

console.log('[SW] TeluguLearn Service Worker loaded — offline ready');
