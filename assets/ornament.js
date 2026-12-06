// 10 PRINT CHR$(205.5+RND(1)); : GOTO 10
(function () {
  var NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(el) {
    var c = +el.dataset.cell || 16, rows = +el.dataset.rows, cols = +el.dataset.cols || Math.floor(el.clientWidth / c);
    var svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
    svg.setAttribute('width', cols * c); svg.setAttribute('height', rows * c); svg.setAttribute('aria-hidden', 'true');
    svg.appendChild(path); el.prepend(svg);
    var d = '', n = 0, total = cols * rows;
    function print(upTo) {
      for (; n < Math.min(upTo, total); n++) {
        var x = n % cols * c, y = Math.floor(n / cols) * c;
        d += Math.random() < .5 ? 'M' + x + ' ' + y + 'l' + c + ' ' + c : 'M' + x + ' ' + (y + c) + 'l' + c + ' -' + c;
      }
      path.setAttribute('d', d);
    }
    if (still || !el.dataset.seconds) return print(total);
    new IntersectionObserver(function (seen, io) {
      if (!seen[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now(), ms = el.dataset.seconds * 1000;
      (function tick(t) { print(Math.ceil(total * Math.max(0, t - t0) / ms)); if (n < total) requestAnimationFrame(tick); })(t0);
    }, { threshold: .3 }).observe(el);
  }
  // Choosing a genre hides the big one, so wait until it has a width to fill
  document.querySelectorAll('[data-rows]').forEach(function (el) {
    if (el.clientWidth) return draw(el);
    addEventListener('hashchange', function show() { if (el.clientWidth) { removeEventListener('hashchange', show); draw(el); } });
  });
})();
