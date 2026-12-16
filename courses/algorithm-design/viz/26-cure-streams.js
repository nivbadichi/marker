/* Chapter 26: stream buckets with smallest size p = 2 (clustering.pdf pp. 56-60).
   Every 2 elements make a bucket; three of one size merge the two oldest; a bucket older than N is dropped;
   a query for the last m points takes the newest buckets until they cover m. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="26-cure-streams"]');
  if (!root) return;
  var P = 2, N = 32;
  var now, buckets, last;

  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  el('p', 'viz-label', root, 'החלון: N = ' + N + ' · הדליים מסודרים מהישן (שמאל) לחדש (ימין)');
  var row = el('div', 'viz-row', root);
  row.dir = 'ltr';
  row.style.cssText = 'gap:.4rem;margin-top:.5rem;min-height:4.2rem;align-items:flex-end';

  var controls = el('div', 'viz-controls', root);
  var add = el('button', 'viz-btn primary', controls, 'הוספת 2 נקודות');
  var add8 = el('button', 'viz-btn', controls, 'הוספת 10 נקודות');
  var reset = el('button', 'viz-btn', controls, 'איפוס');
  add.type = add8.type = reset.type = 'button';

  var qrow = el('div', null, root);
  qrow.style.marginTop = '.8rem';
  var label = el('label', 'viz-label', qrow);
  label.htmlFor = 'v26-m';
  var slider = el('input', 'viz-range', qrow);
  slider.type = 'range';
  slider.id = 'v26-m';
  slider.min = '1';
  slider.max = String(N - 1);
  slider.dir = 'ltr';
  slider.style.display = 'block';
  var note = el('p', 'viz-note', root);
  note.setAttribute('aria-live', 'polite');

  /* one bucket of P new elements; returns what happened, oldest bucket first in the array */
  function step() {
    now += P;
    buckets.push({ size: P, t: now });
    var dropped = 0, merges = 0;
    while (buckets.length && now - buckets[0].t > N) { buckets.shift(); dropped++; }
    for (var size = P; ; size *= 2) {
      var idx = [];
      buckets.forEach(function (b, i) { if (b.size === size) idx.push(i); });
      if (idx.length < 3) break;
      buckets.splice(idx[0], 2, { size: size * 2, t: buckets[idx[1]].t });
      merges++;
    }
    last.dropped += dropped;
    last.merges += merges;
  }

  function draw() {
    var m = Number(slider.value), covered = 0, used = 0, i;
    for (i = buckets.length - 1; i >= 0 && covered < m; i--) { covered += buckets[i].size; used++; }
    row.textContent = '';
    buckets.forEach(function (b, k) {
      var hot = k >= buckets.length - used;
      var box = el('div', null, row);
      box.style.cssText = 'border:2px solid ' + (hot ? 'var(--hl-deep)' : 'var(--line)') + ';border-radius:8px;padding:.3rem .55rem;' +
        'text-align:center;font-family:var(--font-mono);font-size:.8rem;line-height:1.4;background:' + (hot ? 'var(--hl-soft)' : 'var(--surface)');
      el('strong', null, box, String(b.size)).style.display = 'block';
      el('span', null, box, 't=' + (b.t % N));
    });
    label.textContent = 'שאילתה על הנקודות האחרונות: m = ' + m;
    var total = buckets.reduce(function (s, b) { return s + b.size; }, 0);
    var text = 'הגיעו ' + now + ' נקודות, והדליים מחזיקים ' + total + '.';
    if (last.merges) text += ' מיזוגים בפעולה האחרונה: ' + last.merges + '.';
    if (last.dropped) text += ' דליים שפג תוקפם והושלכו: ' + last.dropped + '.';
    if (!buckets.length) text += ' אין עדיין דליים.';
    else if (covered < m) text += ' הדליים הקיימים מכסים רק ' + covered + ' נקודות.';
    else text += ' לשאילתה משמשים הדליים המודגשים (' + used + '), שמכסים ' + covered + ' נקודות.';
    note.textContent = text;
  }

  function run(times) {
    last = { merges: 0, dropped: 0 };
    for (var i = 0; i < times; i++) step();
    draw();
  }
  function start() {
    now = 0;
    buckets = [];
    slider.value = '5';
    run(5);
  }
  add.addEventListener('click', function () { run(1); });
  add8.addEventListener('click', function () { run(5); });
  reset.addEventListener('click', start);
  slider.addEventListener('input', draw);
  start();
})();
