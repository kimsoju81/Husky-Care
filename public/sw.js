/* eslint-disable no-restricted-globals */
// SYM Husky Care App — Service Worker (Offline Cache, Background Sync, Periodic Sync, Push & Widgets)

const CACHE_VERSION = 'sym-husky-pwa-v2';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/splash-screen.png',
  '/assets/aistudio/IMG_20261119_192118_e48b52d5.png',
  '/screenshots/widget-preview.png',
  '/widgets/husky-widget-template.json',
  '/widgets/husky-widget-data.json',
];

// 1. INSTALL — Precache app shell & core assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

// 2. ACTIVATE — Clean up old caches & claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== STATIC_CACHE && name !== RUNTIME_CACHE)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. FETCH — Navigation Network-First (with offline fallback) & Asset Cache-First / Stale-While-Revalidate
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Handle page navigations (SPA shell fallback)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          return caches.match('/index.html') || caches.match('/');
        })
    );
    return;
  }

  // Same-origin static assets & Google Fonts
  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFont =
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com';

  if (isSameOrigin || isGoogleFont) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && (response.status === 200 || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cachedResponse);

        return cachedResponse || networkFetch;
      })
    );
  }
});

// 4. BACKGROUND SYNC API — Synchronize queued maintenance records when connectivity returns
self.addEventListener('sync', (event) => {
  if (event.tag === 'sym-husky-sync-records') {
    event.waitUntil(
      (async () => {
        const clients = await self.clients.matchAll({ includeUncontrolled: true });
        clients.forEach((client) => {
          client.postMessage({
            type: 'BACKGROUND_SYNC_COMPLETE',
            tag: event.tag,
            timestamp: new Date().toISOString(),
          });
        });
      })()
    );
  }
});

// 5. PERIODIC BACKGROUND SYNC API — Periodic service schedule & widget data refresh
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'sym-husky-periodic-check') {
    event.waitUntil(
      (async () => {
        try {
          const widgetDataRes = await fetch('/widgets/husky-widget-data.json', {
            cache: 'no-store',
          });
          if (widgetDataRes.ok) {
            const cache = await caches.open(RUNTIME_CACHE);
            await cache.put('/widgets/husky-widget-data.json', widgetDataRes.clone());
          }
        } catch {
          // Offline during periodic sync; skip silently
        }

        // Refresh Windows widget if supported
        if (self.widgets && typeof self.widgets.updateByTag === 'function') {
          try {
            const [templateRes, dataRes] = await Promise.all([
              fetch('/widgets/husky-widget-template.json'),
              fetch('/widgets/husky-widget-data.json'),
            ]);
            if (templateRes.ok && dataRes.ok) {
              await self.widgets.updateByTag('sym-husky-maintenance-widget', {
                template: await templateRes.text(),
                data: await dataRes.text(),
              });
            }
          } catch {
            // Ignore widget refresh failure
          }
        }

        const clients = await self.clients.matchAll({ includeUncontrolled: true });
        clients.forEach((client) => {
          client.postMessage({
            type: 'PERIODIC_SYNC_COMPLETE',
            tag: event.tag,
            timestamp: new Date().toISOString(),
          });
        });
      })()
    );
  }
});

// 6. WEB PUSH NOTIFICATIONS API — Display maintenance & OBD reminders
self.addEventListener('push', (event) => {
  let payload = {
    title: 'SYM Husky Care App',
    body: 'Peringatan penyelenggaraan berkala: Semak paras minyak enjin, tayar dan bateri YTZ10S anda.',
    url: '/?tab=jadual',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = {
        title: parsed.title || payload.title,
        body: parsed.body || payload.body,
        url: parsed.url || payload.url,
      };
    } catch {
      const text = event.data.text();
      if (text) payload.body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      tag: 'sym-husky-reminder',
      vibrate: [150, 80, 150],
      data: { url: payload.url },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/?tab=jadual';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.focus();
          if ('navigate' in client) {
            return client.navigate(targetUrl);
          }
          return client;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});

// 7. PWA WIDGETS LIFECYCLE (Windows 11 Widgets Board)
async function renderHuskyWidget(widget) {
  if (!self.widgets || !widget) return;
  try {
    const [templateRes, dataRes] = await Promise.all([
      fetch(widget.definition.msAcTemplate || '/widgets/husky-widget-template.json'),
      fetch(widget.definition.data || '/widgets/husky-widget-data.json'),
    ]);
    if (templateRes.ok && dataRes.ok) {
      await self.widgets.updateByTag(widget.definition.tag, {
        template: await templateRes.text(),
        data: await dataRes.text(),
      });
    }
  } catch {
    // Fallback silently when offline
  }
}

self.addEventListener('widgetinstall', (event) => {
  event.waitUntil(renderHuskyWidget(event.widget));
});

self.addEventListener('widgetresume', (event) => {
  event.waitUntil(renderHuskyWidget(event.widget));
});

self.addEventListener('widgetclick', (event) => {
  if (event.action === 'refresh') {
    event.waitUntil(renderHuskyWidget(event.widget));
  }
});

// Allow client to trigger skipWaiting immediately when updating
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
