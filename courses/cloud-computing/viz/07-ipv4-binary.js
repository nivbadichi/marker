/* Chapter 07: an IPv4 address as four octets of 8 bits, and how many addresses a prefix leaves
   (cloud-computing-2027-L2 p. 16 the binary example 77.139.104.14, p. 19 2^(32 - prefix)).
   Plain script, no library. Colours only through the site's CSS tokens. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="07-ipv4-binary"]');
  if (!root) return;

  function h(tag, cls, parent, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }
  function ltr(t) { return '<span dir="ltr">' + t + '</span>'; }
  function bin8(n) { var s = n.toString(2); while (s.length < 8) s = '0' + s; return s; }
  function fmt(n) { return n.toLocaleString('en-US'); }

  var PRESETS = [
    { label: '77.139.104.14', v: [77, 139, 104, 14], p: 24 },
    { label: '10.1.0.0/16', v: [10, 1, 0, 0], p: 16 },
    { label: '127.0.0.1', v: [127, 0, 0, 1], p: 8 }
  ];
  var oct = PRESETS[0].v.slice();
  var prefix = PRESETS[0].p;

  /* ---------- input row: the address ---------- */
  var row = h('div', 'viz-controls', root);
  var inRow = h('div', 'viz-row', row);
  h('span', 'viz-label', inRow, 'כתובת:');
  var input = h('input', null, inRow);
  input.type = 'text';
  input.setAttribute('inputmode', 'decimal');
  input.setAttribute('aria-label', 'כתובת IPv4');
  input.setAttribute('spellcheck', 'false');
  input.size = 16;
  var err = h('span', 'viz-label is-bad', inRow, '');

  var preRow = h('div', 'viz-row', row);
  h('span', 'viz-label', preRow, 'דוגמאות:');
  var preBtns = PRESETS.map(function (p, i) {
    var b = h('button', 'viz-btn', preRow, ltr(p.label));
    b.type = 'button';
    b.addEventListener('click', function () {
      oct = p.v.slice(); prefix = p.p; range.value = prefix;
      input.value = oct.join('.');
      draw(i);
    });
    return b;
  });

  /* ---------- the table: decimal and binary per octet ---------- */
  var stage = h('div', 'viz-stage', root);
  var table = h('table', 'viz-table', stage);
  var thead = h('thead', null, table);
  var hr = h('tr', null, thead);
  h('th', null, hr, '');

  for (var i = 0; i < 4; i++) h("th", null, hr, "בית " + (i + 1));
  var tb = h('tbody', null, table);
  var decRow = h('tr', null, tb); h('th', null, decRow, 'עשרוני');
  var binRow = h('tr', null, tb); h('th', null, binRow, 'בינארי');
  var decCells = [], binCells = [];
  for (i = 0; i < 4; i++) { decCells.push(h('td', null, decRow, '')); binCells.push(h('td', null, binRow, '')); }

  /* ---------- prefix slider ---------- */
  var pRow = h('div', 'viz-controls', root);
  var pr = h('div', 'viz-row', pRow);
  var pLabel = h('span', 'viz-label', pr, '');
  var range = h('input', 'viz-range', pr);
  range.type = 'range'; range.min = 8; range.max = 32; range.step = 1; range.value = prefix;
  range.setAttribute('aria-label', 'אורך ה-prefix');

  var readout = h('div', 'viz-readout', root, '');
  readout.setAttribute('aria-live', 'polite');

  function draw(active) {
    preBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === active ? 'true' : 'false'); });
    var bitsLeft = prefix;
    for (var i = 0; i < 4; i++) {
      decCells[i].textContent = String(oct[i]);
      var b = bin8(oct[i]);
      var net = Math.max(0, Math.min(8, bitsLeft));
      bitsLeft -= 8;
      // network bits marked, host bits plain
      binCells[i].innerHTML = (net ? '<mark>' + b.slice(0, net) + '</mark>' : '') + b.slice(net);
      binCells[i].className = net === 8 ? 'is-hot' : '';
    }
    pLabel.innerHTML = 'prefix: ' + ltr('/' + prefix);
    var hosts = Math.pow(2, 32 - prefix);
    readout.innerHTML =
      'כתובת: ' + ltr(oct.join('.') + '/' + prefix) +
      ' · ביטים של הרשת: ' + prefix + ' · ביטים שנשארים: ' + (32 - prefix) +
      ' · כתובות בבלוק: ' + ltr('2^(32 − ' + prefix + ') = ' + fmt(hosts));
  }

  function parse(txt) {
    var parts = txt.trim().split('.');
    if (parts.length !== 4) return null;
    var out = [];
    for (var i = 0; i < 4; i++) {
      if (!/^\d{1,3}$/.test(parts[i])) return null;
      var n = Number(parts[i]);
      if (n > 255) return null;
      out.push(n);
    }
    return out;
  }

  input.addEventListener('input', function () {
    var v = parse(input.value);
    if (!v) { err.textContent = 'ארבעה מספרים בין 0 ל-255, מופרדים בנקודות'; return; }
    err.textContent = '';
    oct = v;
    draw(-1);
  });
  range.addEventListener('input', function () { prefix = Number(range.value); draw(-1); });

  input.value = oct.join('.');
  draw(0);
})();
