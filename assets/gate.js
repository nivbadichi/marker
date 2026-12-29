/* Home page only. Taps on the title's letters, in the right order, open an
   encrypted pack (assets/*.bin) in view.html; each pack has its own order.
   The order is the key: without it the pack cannot be read, and nothing here
   says what it is. See tools/pack.mjs. */
(function () {
  'use strict';
  var TAPS = 8, ITER = 2000000;
  var PACKS = ['d', 'e'];                                // assets/<name>.bin; all share one salt, so the slow step runs once
  var h1 = document.querySelector('.home-hero h1');
  if (!h1) return;
  // coming back home locks it again (and removes what an earlier version left behind)
  try { sessionStorage.removeItem('mk'); sessionStorage.removeItem('mk-p'); } catch (e) {}
  if (window.caches) caches.delete('p1').catch(function () {});
  if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
    navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); }).catch(function () {});
  }

  var curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.appendChild(document.createElement('i'));
  document.body.appendChild(curtain);
  function cameBack() {                                  // fade in from the curtain the exit button left up
    h1.classList.remove('yes');
    var out = false;
    try { out = sessionStorage.getItem('mk-out'); sessionStorage.removeItem('mk-out'); } catch (e) {}
    if (!out) { curtain.classList.remove('on'); return; }
    curtain.classList.add('now', 'on');
    document.documentElement.classList.remove('from-own');
    requestAnimationFrame(function () { requestAnimationFrame(function () { curtain.classList.remove('now', 'on'); }); });
  }
  cameBack();
  window.addEventListener('pageshow', function (e) { if (e.persisted) cameBack(); });

  var seq = [], timer = 0, last = 0, busy = false;
  var name = h1.textContent;
  h1.setAttribute('aria-label', name);
  h1.textContent = '';
  name.split('').forEach(function (ch, i) {
    var s = document.createElement('span');
    s.className = 'ltr-key';
    s.textContent = ch;
    s.setAttribute('aria-hidden', 'true');
    s.addEventListener('pointerdown', function () { press(s); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
      s.addEventListener(t, function () { setTimeout(function () { s.classList.remove('hit'); }, 90); });
    });
    s.addEventListener('click', function () { tap(i + 1); });
    h1.appendChild(s);
  });

  function press(s) {
    s.classList.add('hit');
    if (navigator.vibrate) navigator.vibrate(8);
  }

  function tap(n) {
    var now = Date.now();
    if (now - last > 5000) seq = [];                    // a pause starts over
    last = now;
    seq.push(n);
    if (seq.length > TAPS) seq.shift();
    clearTimeout(timer);
    if (seq.length === TAPS) timer = setTimeout(function () { open(seq.join('')); }, 280);
  }

  function open(code) {
    if (busy || h1.classList.contains('yes') || !window.crypto || !crypto.subtle) return;
    busy = true;
    h1.classList.add('trying');
    var packs, raw, pack;
    Promise.all(PACKS.map(function (p) {
      return fetch('assets/' + p + '.bin', { cache: 'no-cache' }).then(function (r) { return r.arrayBuffer(); }).then(function (buf) { return new Uint8Array(buf); });
    })).then(function (all) {
      packs = all;
      return crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits']);
    }).then(function (base) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: packs[0].slice(0, 16), iterations: ITER }, base, 256);
    }).then(function (bits) {
      raw = new Uint8Array(bits);
      return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    }).then(function (key) {
      return packs.reduce(function (chain, data, i) {     // the first pack this order opens; none: a wrong order
        return chain.catch(function () {
          return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(16, 28) }, key, data.slice(28)).then(function () { pack = PACKS[i]; });
        });
      }, Promise.reject());
    }).then(function () {
      // the order was right, so a failure may now be said
      try {
        if (!window.DecompressionStream) throw 0;
        sessionStorage.setItem('mk-p', pack);
        sessionStorage.setItem('mk', btoa(String.fromCharCode.apply(null, raw)));
      } catch (e) {
        alert('הדפדפן הזה לא תומך. נסו לעדכן את הטלפון, ובלי גלישה פרטית.');
        return;
      }
      // the success moment: all the letters light up together, then the curtain
      h1.classList.remove('trying');
      h1.classList.add('yes');
      if (navigator.vibrate) navigator.vibrate([20, 50, 35]);
      setTimeout(function () { curtain.classList.add('on'); }, 620);
      setTimeout(function () { location.href = 'view.html'; }, 1240);
    }, function () {                                    // a wrong order: the title only shrugs
      h1.classList.remove('no'); void h1.offsetWidth; h1.classList.add('no');
    }).then(function () { busy = false; h1.classList.remove('trying'); });
  }
})();
