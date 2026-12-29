/**
 * LETRIQ service worker.
 *
 * The build replaces the two placeholders below with the list of files it
 * produced and a hash of their contents (see `precache` in vite.config.ts).
 * Each release therefore gets its own complete cache: after one visit the whole
 * game works offline, in every language, and a page never mixes files of two
 * releases. A new release is downloaded in the background and takes over once
 * the open pages are closed.
 */
const PREFIX = 'letriq-';
const CACHE = `${PREFIX}1a00cfcb32b6`;
const FILES = ['./apple-touch-icon-120.png', './apple-touch-icon-152.png', './apple-touch-icon-167.png', './apple-touch-icon-180.png', './apple-touch-icon.png', './assets/bundle-bg-syulwl7h.js', './assets/bundle-cs-B2_HEEyB.js', './assets/bundle-da-CqpXxK01.js', './assets/bundle-de-LAz0x7tZ.js', './assets/bundle-el-Y16L5kUP.js', './assets/bundle-es-CqaxYJl_.js', './assets/bundle-et-BclLJhpE.js', './assets/bundle-fi-BMI0hY2X.js', './assets/bundle-fr-mO5lNyza.js', './assets/bundle-ga-CPo26IUP.js', './assets/bundle-hr-C0LbNJ8T.js', './assets/bundle-hu-njeekTBA.js', './assets/bundle-it-DrlK7p5M.js', './assets/bundle-lt-YgHA7oBZ.js', './assets/bundle-lv-CdVOUwyt.js', './assets/bundle-mt-D07MPPnZ.js', './assets/bundle-nl-BTKEIaTu.js', './assets/bundle-pl-CucLhURB.js', './assets/bundle-pt-CwgFbnKp.js', './assets/bundle-ro-U34mywQc.js', './assets/bundle-sk-1GTRmwh2.js', './assets/bundle-sl--KK_PKDs.js', './assets/bundle-sv-BQGxSdZr.js', './assets/geologica-cyrillic-wght-normal-DbeVG3Ps.woff2', './assets/geologica-greek-wght-normal-DPM5d9ub.woff2', './assets/geologica-latin-ext-wght-normal-DZyYlgcm.woff2', './assets/geologica-latin-wght-normal-BBL8hQxZ.woff2', './assets/index-D4Uo3WjC.js', './assets/index-vYNuIUIL.css', './assets/pack-bg-DtlXBnxm.js', './assets/pack-cs-CV91SVCl.js', './assets/pack-da-DagxRjee.js', './assets/pack-de-3Untwg0D.js', './assets/pack-el-BZmkmdfn.js', './assets/pack-en-CjeGZ7Zs.js', './assets/pack-es-C_RM-AFR.js', './assets/pack-et-DI9SFWK9.js', './assets/pack-fi-CrFKOcCi.js', './assets/pack-fr-C3Y0-qpT.js', './assets/pack-ga-DxJCcVHq.js', './assets/pack-hr-B19qF4SB.js', './assets/pack-hu-BoVT19P4.js', './assets/pack-it-E3qrollv.js', './assets/pack-lt-tuvar6IO.js', './assets/pack-lv-CwCQQWPR.js', './assets/pack-mt-Lr_H2W4H.js', './assets/pack-nl-Dev6jY5q.js', './assets/pack-pl-Uput9QB-.js', './assets/pack-pt-Dwr0Dij5.js', './assets/pack-ro-CBc_fc8z.js', './assets/pack-sk-DKcBnwLE.js', './assets/pack-sl-Dtvp1Uzc.js', './assets/pack-sv-E5Nq_XZ_.js', './assets/web-Bp0SJJHV.js', './assets/web-C-wmPRc4.js', './assets/web-aTs6adSr.js', './favicon-16.png', './favicon-32.png', './favicon.ico', './geologica-license.txt', './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png', './icon-maskable.svg', './icon.svg', './index.html', './manifest.webmanifest', './privacy.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' })))),
  );
});

self.addEventListener('activate', (event) => {
  // Other apps may live on the same origin: only our own old caches go.
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(answer(request));
});

async function answer(request) {
  const cache = await caches.open(CACHE);
  const anyVariant = { ignoreSearch: true, ignoreVary: true };
  const cached =
    (await cache.match(request, anyVariant)) ||
    (request.mode === 'navigate' && (await cache.match('./index.html', anyVariant)));
  return cached || fetch(request);
}
