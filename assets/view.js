/* view.html: shows one page of the unlocked pack. Pages are kept encrypted in
   assets/*.bin and built here in the browser, with the key gate.js left in this
   tab. No service worker, so it works in every mobile browser. */
(function () {
  'use strict';
  var V = '?v=7';
  var key = null, pack = null;
  try { key = sessionStorage.getItem('mk'); pack = sessionStorage.getItem('mk-p'); } catch (e) {}
  function home() { location.replace('index.html'); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
  if (!key || !window.DecompressionStream) { home(); return; }

  var BASE = new URL('v/', location.href).href;          // where the pack's pages pretend to be
  var SITE = new URL('./', location.href).href;
  var file = new URLSearchParams(location.search).get('f') || 'index.html';
  var curtain = document.querySelector('.curtain');

  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }
  function route(href) {
    var u = new URL(href, BASE + file);
    if (u.href.indexOf(BASE) !== 0) return u.href;
    var p = u.href.slice(BASE.length).split('#')[0].split('?')[0];
    return SITE + 'view.html?f=' + p + u.hash;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented) return;
    var h = a.getAttribute('href');
    if (h.charAt(0) === '#' || new URL(h, BASE + file).href.indexOf(BASE) !== 0) return;
    e.preventDefault();
    location.href = route(h);
  });

  fetch('assets/' + (/^[a-z]$/.test(pack || '') ? pack : 'd') + '.bin', { cache: 'no-cache' }).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
    var data = new Uint8Array(buf);
    return crypto.subtle.importKey('raw', bytes(key), 'AES-GCM', false, ['decrypt']).then(function (k) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(16, 28) }, k, data.slice(28));
    });
  }).then(function (zipped) {
    return new Response(new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  }).then(build).catch(home);

  function build(files) {
    if (!files[file]) { home(); return; }
    var text = function (p) { return new TextDecoder().decode(bytes(files[p].b)); };
    var local = function (ref) {                          // "../course.js" -> a path inside the pack or the site
      var u = new URL(ref, BASE + file).href;
      return u.indexOf(BASE) === 0 ? u.slice(BASE.length).split('?')[0] : null;
    };
    var doc = new DOMParser().parseFromString(text(file), 'text/html');
    var course = /^courses\/[^/]+\//.exec(file);
    window.MARKER_VIEW = { root: BASE, courseBase: course ? BASE + course[0] : '', url: route,
      read: function (p) { return files[p] ? Promise.resolve(text(p)) : Promise.reject(new Error('missing')); } };
    document.title = doc.title;

    var sheets = Array.prototype.map.call(doc.querySelectorAll('link[rel="stylesheet"]'), function (l) {
      var p = local(l.getAttribute('href'));
      var n = document.createElement('link');
      n.rel = 'stylesheet';
      n.href = p && p.indexOf('assets/') === 0 ? p + V : l.href;
      return new Promise(function (done) { n.onload = n.onerror = done; document.head.appendChild(n); });
    });
    Array.prototype.forEach.call(doc.querySelectorAll('style'), function (s) { document.head.appendChild(document.importNode(s, true)); });

    var scripts = Array.prototype.slice.call(doc.querySelectorAll('script'));
    scripts.forEach(function (s) { s.remove(); });
    Array.prototype.forEach.call(doc.body.attributes, function (a) { document.body.setAttribute(a.name, a.value); });
    document.body.innerHTML = doc.body.innerHTML;
    Array.prototype.forEach.call(document.body.querySelectorAll('img[src]'), function (img) {
      var p = local(img.getAttribute('src'));
      if (p && files[p]) img.src = 'data:' + files[p].t + ';base64,' + files[p].b;
    });

    Promise.all(sheets).then(function () {
      return scripts.reduce(function (chain, s) {
        return chain.then(function () {
          var n = document.createElement('script');
          var ref = s.getAttribute('src');
          if (!ref) { n.textContent = s.textContent; document.body.appendChild(n); return; }
          var p = local(ref);
          if (p && p.indexOf('assets/') === 0) {
            return new Promise(function (done, fail) { n.src = p + V; n.onload = done; n.onerror = fail; document.body.appendChild(n); });
          }
          if (p && files[p]) { n.textContent = text(p); document.body.appendChild(n); }
        });
      }, Promise.resolve());
    }).then(function () {
      document.documentElement.classList.add('arrived');
      if (location.hash) { var t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
      requestAnimationFrame(function () { curtain.classList.remove('on'); });
    }).catch(home);
  }
})();
