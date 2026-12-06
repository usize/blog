/* A C64 screen, driven by the BASIK interpreter. It needs a <canvas id="c64-bg"
   data-columns="40" data-rows="25">, a <textarea id="c64-input"> holding the
   program, and a <button id="c64-run">. */
(function () {
  var FG = '#6c5eb5', BG = '#1c1a28';
  var canvas, ctx, cols, rows, cell;
  var buffer = [], cursorCol = 0, cursorRow = 0, charQueue = [];
  var currentContext = null, dirty = false;

  function clear() {
    buffer = [];
    cursorCol = cursorRow = 0;
    charQueue = [];
    dirty = true;
    for (var r = 0; r < rows; r++) buffer.push(new Array(cols).fill(''));
  }

  function writeChar(ch) {
    if (ch === '\n') {
      cursorCol = 0;
      cursorRow++;
    } else {
      buffer[cursorRow][cursorCol] = ch;
      if (++cursorCol === cols) {
        cursorCol = 0;
        cursorRow++;
      }
    }
    if (cursorRow === rows) {
      buffer.shift();
      buffer.push(new Array(cols).fill(''));
      cursorRow--;
    }
  }

  function render() {
    for (var i = 0; i < 4 && charQueue.length; i++) {
      writeChar(charQueue.shift());
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;

    ctx.fillStyle = BG;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = ctx.strokeStyle = FG;
    ctx.font = cell + 'px "Press Start 2P", monospace';
    ctx.lineWidth = cell / 6;
    ctx.lineCap = 'square';
    ctx.beginPath();
    buffer.forEach(function (row, r) {
      row.forEach(function (ch, c) {
        var x = c * cell, y = r * cell;
        // / and \ are lines from corner to corner, so neighbours join up into a maze
        if (ch === '/') {
          ctx.moveTo(x, y + cell);
          ctx.lineTo(x + cell, y);
        } else if (ch === '\\') {
          ctx.moveTo(x, y);
          ctx.lineTo(x + cell, y + cell);
        } else if (ch) {
          ctx.fillText(ch.toUpperCase(), x, y + cell);
        }
      });
    });
    ctx.stroke();
  }

  // Say what went wrong on the screen, the way a C64 would
  function fail(e, text) {
    console.error('BASIK:', e);
    var message = String(e.message || e);
    var at = /line (\d+)/.exec(message);
    var number = at && parseInt(text.split('\n')[at[1] - 1], 10);
    window.basicPrint('\n?' + (at ? 'SYNTAX  ERROR' + (number ? ' IN ' + number : '') : message.toUpperCase()) + '\nREADY.\n');
  }

  function run(text) {
    if (currentContext) currentContext.complete = true;
    clear();
    try {
      var compiler = new ByteCompiler(orderProgram(parse(lexer(text))));
      currentContext = new Context(window, compiler, {
        schedule: function (fn) {
          setTimeout(function next() {
            // Wait for the screen to catch up, so fast programs don't lose characters
            if (charQueue.length > cols) return setTimeout(next, 50);
            try { fn(); } catch (e) { fail(e, text); }
          }, 50);
        }
      });
      currentContext.runSlowly();
    } catch (e) {
      fail(e, text);
    }
  }

  window.basicPrint = function (value) {
    charQueue = charQueue.concat(String(value).split(''));
  };
  window.basicInput = function (message, returnType, callback) {
    callback([0]);
  };

  document.fonts.load('8px "Press Start 2P"').finally(function () {
    canvas = document.getElementById('c64-bg');
    ctx = canvas.getContext('2d');
    cols = +canvas.dataset.columns;
    rows = +canvas.dataset.rows;
    cell = Math.max(8, Math.round(canvas.clientWidth * devicePixelRatio / cols));
    canvas.width = cols * cell;
    canvas.height = rows * cell;

    var input = document.getElementById('c64-input');
    // The box grows to fit the program
    function fit() {
      input.style.height = 'auto';
      input.style.height = input.scrollHeight + 'px';
    }
    // BASIK's keywords are uppercase, like everything else on a C64
    function start() { run(input.value.toUpperCase()); }

    input.addEventListener('input', fit);
    addEventListener('resize', fit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.shiftKey) {
        e.preventDefault();
        start();
      }
    });
    document.getElementById('c64-run').addEventListener('click', start);

    fit();
    setInterval(render, 50);
    start();
  });
})();
