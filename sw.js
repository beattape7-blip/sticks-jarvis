/* STICKS J.A.R.V.I.S. service worker — 독립 GitHub Pages(/sticks-jarvis/) 전용
   1) /sticks-jarvis/ 안의 화면(index.html)은 Network-First: 항상 최신 파일을 먼저 확인하고,
      오프라인/지연 때만 캐시로 폴백합니다.
   2) 아이콘·매니페스트 같은 정적 파일은 Cache-First + 백그라운드 갱신.
   3) /sticks-jarvis/ 바깥 경로와 다른 출처(Apps Script API·Gemini API)는 건드리지 않습니다. */
const CACHE = 'sticks-jarvis-shell-v10';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
const NETWORK_TIMEOUT_MS = 5000;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await Promise.all(SHELL.map(path => {
        try {
          const url = new URL(path, self.registration.scope).href;
          return cache.add(new Request(url, { cache: 'reload' })).catch(() => {});
        } catch (_) { return Promise.resolve(); }
      }));
    } catch (_) {}
  })());
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys
        .filter(key => key.indexOf('sticks-jarvis-') === 0 && key !== CACHE)
        .map(key => caches.delete(key)));
    } catch (_) {}
    try { await self.clients.claim(); } catch (_) {}
  })());
});

self.addEventListener('message', event => {
  if (event && event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function fetchWithTimeout(request, init) {
  if (typeof AbortController !== 'function') return fetch(request, init);
  const controller = new AbortController();
  const timer = setTimeout(() => { try { controller.abort(); } catch (_) {} }, NETWORK_TIMEOUT_MS);
  return fetch(request, Object.assign({}, init, { signal: controller.signal })).finally(() => clearTimeout(timer));
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetchWithTimeout(request, { cache: 'no-cache' });
    if (response && response.ok) {
      const copy = response.clone();
      const key = request.mode === 'navigate'
        ? new URL('./index.html', self.registration.scope).href
        : request;
      cache.put(key, copy).catch(() => {});
      return response;
    }
    if (response) return response;
  } catch (_) {}
  const cached = (await cache.match(request)) || (await cache.match(request, { ignoreSearch: true }));
  if (cached) return cached;
  if (request.mode === 'navigate') {
    const shell = (await cache.match(new URL('./index.html', self.registration.scope).href))
      || (await cache.match(new URL('./', self.registration.scope).href));
    if (shell) return shell;
  }
  return new Response('', { status: 504, statusText: 'Offline' });
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) {
    fetch(request).then(response => {
      if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
    }).catch(() => {});
    return cached;
  }
  try {
    const response = await fetch(request);
    if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch (_) {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  let url;
  try { url = new URL(event.request.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  let scopePath = '/sticks-jarvis/';
  try { scopePath = new URL(self.registration.scope).pathname; } catch (_) {}
  if (url.pathname.indexOf(scopePath) !== 0) return; // 아랫길의 ERP 본앱은 건드리지 않습니다
  if (event.request.mode === 'navigate') {
    event.respondWith(networkFirst(event.request));
    return;
  }
  event.respondWith(cacheFirst(event.request));
});
