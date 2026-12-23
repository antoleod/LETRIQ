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
const CACHE = `${PREFIX}e971803ca7ca`;
const FILES = ['./apple-touch-icon-120.png', './apple-touch-icon-152.png', './apple-touch-icon-167.png', './apple-touch-icon-180.png', './apple-touch-icon.png', './assets/bundle-bg-De77PQT9.js', './assets/bundle-cs-CJFGOMGe.js', './assets/bundle-da-yEOyHvdg.js', './assets/bundle-de-q9sJynNa.js', './assets/bundle-el-tKHO3RE5.js', './assets/bundle-es-CwK2_Muy.js', './assets/bundle-et-DEv828hx.js', './assets/bundle-fi-CsJVHHY1.js', './assets/bundle-fr-SRT07New.js', './assets/bundle-ga-ChYUiOpe.js', './assets/bundle-hr-6birnygM.js', './assets/bundle-hu-DvKzMgFb.js', './assets/bundle-it-DXxklJ0M.js', './assets/bundle-lt-C2PaPVfe.js', './assets/bundle-lv-1UAS6giQ.js', './assets/bundle-mt-DI8j9WF4.js', './assets/bundle-nl-LmtgxQPK.js', './assets/bundle-pl-BTHCBVq2.js', './assets/bundle-pt-DZ7odrlF.js', './assets/bundle-ro-TGlNL70q.js', './assets/bundle-sk-CsQUSvF3.js', './assets/bundle-sl-S5WHDndO.js', './assets/bundle-sv-8-iwSTgD.js', './assets/geologica-cyrillic-wght-normal-DbeVG3Ps.woff2', './assets/geologica-greek-wght-normal-DPM5d9ub.woff2', './assets/geologica-latin-ext-wght-normal-DZyYlgcm.woff2', './assets/geologica-latin-wght-normal-BBL8hQxZ.woff2', './assets/index-CUkqTFy-.css', './assets/index-WBdrEtuW.js', './assets/pack-bg-DtlXBnxm.js', './assets/pack-cs-CV91SVCl.js', './assets/pack-da-DagxRjee.js', './assets/pack-de-3Untwg0D.js', './assets/pack-el-BZmkmdfn.js', './assets/pack-en-CjeGZ7Zs.js', './assets/pack-es-C_RM-AFR.js', './assets/pack-et-DI9SFWK9.js', './assets/pack-fi-CrFKOcCi.js', './assets/pack-fr-C3Y0-qpT.js', './assets/pack-ga-DxJCcVHq.js', './assets/pack-hr-B19qF4SB.js', './assets/pack-hu-BoVT19P4.js', './assets/pack-it-E3qrollv.js', './assets/pack-lt-tuvar6IO.js', './assets/pack-lv-CwCQQWPR.js', './assets/pack-mt-CC4n-owx.js', './assets/pack-nl-Dev6jY5q.js', './assets/pack-pl-Uput9QB-.js', './assets/pack-pt-Dwr0Dij5.js', './assets/pack-ro-CBc_fc8z.js', './assets/pack-sk-DKcBnwLE.js', './assets/pack-sl-Dtvp1Uzc.js', './assets/pack-sv-E5Nq_XZ_.js', './assets/web-BpjB0e63.js', './assets/web-CGaJ7kG5.js', './assets/web-zWej-NjH.js', './favicon-16.png', './favicon-32.png', './favicon.ico', './geologica-license.txt', './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png', './icon-maskable.svg', './icon.svg', './index.html', './manifest.webmanifest', './privacy.html'];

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
