const CACHE_NAME = 'power-net-cache-v1';
const urlsToCache = [
  '/',
  'index.html',
  // اگر فایل CSS یا عکس دیگری دارید، نام آن‌ها را اینجا اضافه کنید، مثلا:
  // 'style.css',
  // 'logo.png'
];

// مرحله نصب: ذخیره کردن فایل‌ها در حافظه گوشی
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching service worker resources');
        return cache.addAll(urlsToCache);
      })
  );
});

// مرحله فعال‌سازی
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// مرحله دریافت (Fetch): استفاده از حافظه آفلاین اگر اینترنت قطع بود
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
