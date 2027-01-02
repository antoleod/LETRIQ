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
const CACHE = `${PREFIX}ccfc0de00541`;
const FILES = ['./apple-touch-icon-120.png', './apple-touch-icon-152.png', './apple-touch-icon-167.png', './apple-touch-icon-180.png', './apple-touch-icon.png', './assets/bundle-bg-BZRyeT1J.js', './assets/bundle-cs-BRPGEXgS.js', './assets/bundle-da-DzLH7FWU.js', './assets/bundle-de-wOM3h89Y.js', './assets/bundle-el-B4wmgZW4.js', './assets/bundle-es-CDUTEaSr.js', './assets/bundle-et-D07uevXF.js', './assets/bundle-fi-s1X3qkfV.js', './assets/bundle-fr-Dlul-RpM.js', './assets/bundle-ga-Dsp_GBxX.js', './assets/bundle-hr-BImlx1aR.js', './assets/bundle-hu-B0SXZCXl.js', './assets/bundle-it-D_4viJwD.js', './assets/bundle-lt-BjIfx_F8.js', './assets/bundle-lv-BpQDxy5C.js', './assets/bundle-mt-CfDnwjpN.js', './assets/bundle-nl-NNQgxlj8.js', './assets/bundle-pl-CbzzsHlR.js', './assets/bundle-pt-fSBUAgUi.js', './assets/bundle-ro-Crc6bpE_.js', './assets/bundle-sk-DbbZqFjX.js', './assets/bundle-sl-BcShGwJf.js', './assets/bundle-sv-BPr_PMvN.js', './assets/geologica-cyrillic-wght-normal-DbeVG3Ps.woff2', './assets/geologica-greek-wght-normal-DPM5d9ub.woff2', './assets/geologica-latin-ext-wght-normal-DZyYlgcm.woff2', './assets/geologica-latin-wght-normal-BBL8hQxZ.woff2', './assets/index-De_WwUju.js', './assets/index-vYNuIUIL.css', './assets/pack-bg-DtlXBnxm.js', './assets/pack-cs-CV91SVCl.js', './assets/pack-da-DagxRjee.js', './assets/pack-de-3Untwg0D.js', './assets/pack-el-BZmkmdfn.js', './assets/pack-en-CjeGZ7Zs.js', './assets/pack-es-C_RM-AFR.js', './assets/pack-et-DI9SFWK9.js', './assets/pack-fi-CrFKOcCi.js', './assets/pack-fr-C3Y0-qpT.js', './assets/pack-ga-DxJCcVHq.js', './assets/pack-hr-B19qF4SB.js', './assets/pack-hu-BoVT19P4.js', './assets/pack-it-E3qrollv.js', './assets/pack-lt-tuvar6IO.js', './assets/pack-lv-CwCQQWPR.js', './assets/pack-mt-Lr_H2W4H.js', './assets/pack-nl-Dev6jY5q.js', './assets/pack-pl-Uput9QB-.js', './assets/pack-pt-Dwr0Dij5.js', './assets/pack-ro-CBc_fc8z.js', './assets/pack-sk-DKcBnwLE.js', './assets/pack-sl-Dtvp1Uzc.js', './assets/pack-sv-E5Nq_XZ_.js', './assets/panel-BzMfCFrl.js', './assets/remote-cO4hw_kj.js', './assets/web-BOpEPE-z.js', './assets/web-BmSIYR73.js', './assets/web-LoPa5GI9.js', './favicon-16.png', './favicon-32.png', './favicon.ico', './geologica-license.txt', './icon-192.png', './icon-512.png', './icon-maskable-192.png', './icon-maskable-512.png', './icon-maskable.svg', './icon.svg', './index.html', './manifest.webmanifest', './privacy.html'];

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
