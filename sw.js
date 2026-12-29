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
const CACHE = `${PREFIX}fab312546394`;
const FILES = ['./apple-touch-icon-120.png', './apple-touch-icon-152.png', './apple-touch-icon-167.png', './apple-touch-icon-180.png', './apple-touch-icon.png', './assets/bundle-bg-CP5yxEhs.js', './assets/bundle-cs-iXxqExtv.js', './assets/bundle-da-e8YHKS1L.js', './assets/bundle-de-B4PGlI9s.js', './assets/bundle-el-Dx9gIsG0.js', './assets/bundle-es-BpvfP99B.js', './assets/bundle-et-DmZh-JvQ.js', './assets/bundle-fi-B3D752HY.js', './assets/bundle-fr-CT0ze6rE.js', './assets/bundle-ga-CsG85bXG.js', './assets/bundle-hr-BWdYeJ6q.js', './assets/bundle-hu-B0oMbx7Q.js', './assets/bundle-it-CVZW5uWL.js', './assets/bundle-lt-BXxF4ZG0.js', './assets/bundle-lv-BgCOh7Uq.js', './assets/bundle-mt-Hpjzf35A.js', './assets/bundle-nl-D9E2hcaL.js', './assets/bundle-pl-C11Rzmsv.js', './assets/bundle-pt-CTkc98v9.js', './assets/bundle-ro-CnWdiy5B.js', './assets/bundle-sk-BCGhZ8nq.js', './assets/bundle-sl-BN8RXpFM.js', './assets/bundle-sv-f17GdrId.js', './assets/geologica-cyrillic-wght-normal-DbeVG3Ps.woff2', './assets/geologica-greek-wght-normal-DPM5d9ub.woff2', './assets/geologica-latin-ext-wght-normal-DZyYlgcm.woff2', './assets/geologica-latin-wght-normal-BBL8hQxZ.woff2', './assets/index-C14hHXrC.js', './assets/index-C86tSf4N.css', './assets/pack-bg-DtlXBnxm.js', './assets/pack-cs-CV91SVCl.js', './assets/pack-da-DagxRjee.js', './assets/pack-de-3Untwg0D.js', './assets/pack-el-BZmkmdfn.js', './assets/pack-en-CjeGZ7Zs.js', './assets/pack-es-C_RM-AFR.js', './assets/pack-et-DI9SFWK9.js', './assets/pack-fi-CrFKOcCi.js', './assets/pack-fr-C3Y0-qpT.js', './assets/pack-ga-DxJCcVHq.js', './assets/pack-hr-B19qF4SB.js', './assets/pack-hu-BoVT19P4.js', './assets/pack-it-E3qrollv.js', './assets/pack-lt-tuvar6IO.js', './assets/pack-lv-CwCQQWPR.js', './assets/pack-mt-Lr_H2W4H.js', './assets/pack-nl-Dev6jY5q.js', './assets/pack-pl-Uput9QB-.js', './assets/pack-pt-Dwr0Dij5.js', './assets/pack-ro-CBc_fc8z.js', './assets/pack-sk-DKcBnwLE.js', './assets/pack-sl-Dtvp1Uzc.js', './assets/pack-sv-E5Nq_XZ_.js', './assets/web-5kwBQtaU.js', './assets/web-BVTjzJ5v.js', './assets/web-DrjjHsY6.js', './favicon-16.png', './favicon-32.png', './favicon.ico', './geologica-license.txt', './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png', './icon-maskable.svg', './icon.svg', './index.html', './manifest.webmanifest', './privacy.html'];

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
