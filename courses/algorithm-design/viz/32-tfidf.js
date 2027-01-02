/* Chapter 32: TF-IDF score of one word in one document (recommender-systems.pdf, pp. 12-13).
   Default = the lecture's example: N = 2^20 docs, the word is in 2^10 of them, f = 20, max f = 20. */
(function () {
  'use strict';
  var root = document.querySelector('.viz[data-viz="32-tfidf"]');
  if (!root) return;

  var LECTURE = { k: 10, f: 20, m: 20 };
  var N_EXP = 20;

  function h(tag, props) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'class') e.className = props[k];
      else if (k === 'text') e.textContent = props[k];
      else if (k === 'html') e.innerHTML = props[k];
      else e.setAttribute(k, props[k]);
    });
    return e;
  }
  function slider(id, label, min, max) {
    var inp = h('input', { type: 'range', class: 'viz-range', id: id, min: min, max: max, step: '1', dir: 'ltr' });
    inp.style.display = 'block';
    var lab = h('label', { class: 'viz-label', for: id, html: label });
    var row = h('div');
    row.style.marginTop = '.6rem';
    row.appendChild(lab);
    row.appendChild(inp);
    root.appendChild(row);
    return inp;
  }

  var sk = slider('v32-k', 'המילה מופיעה ב-<span dir="ltr">2<sup>k</sup></span> מסמכים מתוך <span dir="ltr">2<sup>20</sup></span>; בחירת <span dir="ltr">k</span>', '0', '20');
  var sf = slider('v32-f', 'מספר ההופעות במסמך, <span dir="ltr">f</span>', '0', '40');
  var sm = slider('v32-m', 'התדירות המקסימלית במסמך', '1', '40');
  var readout = h('div', { class: 'viz-readout' });
  var note = h('p', { class: 'viz-note', 'aria-live': 'polite' });
  var reset = h('button', { type: 'button', class: 'viz-btn', text: 'איפוס לדוגמה' });
  var controls = h('div', { class: 'viz-controls' });
  controls.appendChild(reset);
  root.appendChild(readout);
  root.appendChild(note);
  root.appendChild(controls);

  function num(x) { return String(Math.round(x * 1000) / 1000); }
  function sup(n) { return String(n).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]; }); }
  function draw() {
    var k = Number(sk.value), m = Number(sm.value);
    var f = Math.min(Number(sf.value), m);          /* a word cannot beat the maximum */
    sf.value = String(f);
    var idf = N_EXP - k, tf = f / m;
    readout.textContent =
      'IDF = log₂(2²⁰ / 2' + sup(k) + ') = ' + idf + '\n' +
      'TF  = ' + f + ' / ' + m + ' = ' + num(tf) + '\n' +
      'w   = TF × IDF = ' + num(tf * idf);
    note.textContent = idf === 0 ? 'המילה מופיעה בכל המסמכים, ולכן הניקוד 0 בכל תדירות.'
      : f === 0 ? 'המילה לא מופיעה במסמך, ולכן הניקוד 0.'
      : f === m ? 'המילה היא השכיחה ביותר במסמך: הניקוד שווה לערך של IDF.'
      : 'הניקוד הוא חלק מהערך של IDF, לפי היחס בין התדירות לתדירות המקסימלית.';
  }
  function set(v) { sk.value = v.k; sm.value = v.m; sf.value = v.f; draw(); }
  [sk, sf, sm].forEach(function (x) { x.addEventListener('input', draw); });
  reset.addEventListener('click', function () { set(LECTURE); });
  set(LECTURE);
})();
