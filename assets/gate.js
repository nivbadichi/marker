/* Home page only. Taps on the title's letters, in the right order, open an
   encrypted pack (assets/d.bin). The order is the key: without it the pack
   cannot be read, and nothing here says what it is. See tools/pack.mjs. */
(function () {
  'use strict';
  var TAPS = 8, ITER = 2000000, CACHE = 'p1';
  var h1 = document.querySelector('.home-hero h1');
  if (!h1 || !window.crypto || !crypto.subtle) return;
  if (window.caches) caches.delete(CACHE);              // coming back home locks it again

  var seq = [], timer = 0, last = 0, busy = false;
  var name = h1.textContent;
  h1.setAttribute('aria-label', name);
  h1.textContent = '';
  name.split('').forEach(function (ch, i) {
    var s = document.createElement('span');
    s.textContent = ch;
    s.setAttribute('aria-hidden', 'true');
    // a finger-sized target that iOS treats as a button: no zoom, selection or callout on quick taps
    s.style.cssText = 'display:inline-block;position:relative;cursor:pointer;touch-action:manipulation;padding:.2em .08em;margin:-.2em -.08em;-webkit-touch-callout:none';
    s.addEventListener('click', function () { tap(i + 1); });
    h1.appendChild(s);
  });
  h1.style.cssText += ';touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent';

  function tap(n) {
    var now = Date.now();
    if (now - last > 5000) seq = [];                    // a pause starts over
    last = now;
    seq.push(n);
    if (seq.length > TAPS) seq.shift();
    clearTimeout(timer);
    if (seq.length === TAPS) timer = setTimeout(function () { open(seq.join('')); }, 700);
  }

  function say() {
    alert('כדי להיכנס צריך לפתוח את האתר בדפדפן Safari או Chrome, לא בתוך אפליקציה ולא בגלישה פרטית.');
  }

  function open(code) {
    if (busy) return;
    busy = true;
    var data, unlocked = false;
    fetch('assets/d.bin', { cache: 'no-cache' }).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
      data = new Uint8Array(buf);
      return crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
    }).then(function (base) {
      return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: data.slice(0, 16), iterations: ITER },
        base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (key) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(16, 28) }, key, data.slice(28));
    }).then(function (zipped) {
      unlocked = true;                                  // the order was right, so failures may now be said
      var stream = new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'));
      return new Response(stream).json();
    }).then(function (files) {
      return navigator.serviceWorker.register('sw.js').then(function () { return navigator.serviceWorker.ready; })
        .then(function () { return caches.open(CACHE); })
        .then(function (cache) {
          return Promise.all(Object.keys(files).map(function (p) {
            var bytes = Uint8Array.from(atob(files[p].b), function (c) { return c.charCodeAt(0); });
            return cache.put(new URL('p/' + p, location.href).href.split('#')[0],
              new Response(bytes, { headers: { 'Content-Type': files[p].t } }));
          }));
        })
        .then(function () { location.href = 'p/index.html'; });
    }).catch(function () { if (unlocked) say(); })          // a wrong order: nothing happens
      .then(function () { busy = false; });
  }
})();
