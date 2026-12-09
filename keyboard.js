/* Keyboard tester: draws a keyboard, lights up pressed keys, marks tested keys. */
(function () {
  'use strict';

  var key = function (code, label, w, kind) {
    return { code: code, label: label, w: w || 1, kind: kind || '' };
  };
  var sp = function (w) {
    return { spacer: w };
  };

  /* ---------- keyboard blocks ---------- */

  function fnRow(w, gap) {
    w = w || 1;
    gap = gap == null ? 0.5 : gap;
    var out = [key('Escape', 'Esc', w, 'mod'), sp(1)];
    for (var i = 1; i <= 12; i++) {
      out.push(key('F' + i, 'F' + i, w));
      if (i % 4 === 0 && i < 12) out.push(sp(gap));
    }
    return out;
  }

  function numberRow() {
    return [
      key('Backquote', '`'), key('Digit1', '1'), key('Digit2', '2'), key('Digit3', '3'),
      key('Digit4', '4'), key('Digit5', '5'), key('Digit6', '6'), key('Digit7', '7'),
      key('Digit8', '8'), key('Digit9', '9'), key('Digit0', '0'), key('Minus', '-'),
      key('Equal', '='), key('Backspace', '⌫', 2, 'mod')
    ];
  }

  function tabRow() {
    return [
      key('Tab', 'Tab', 1.5, 'mod'),
      key('KeyQ', 'Q'), key('KeyW', 'W'), key('KeyE', 'E'), key('KeyR', 'R'),
      key('KeyT', 'T'), key('KeyY', 'Y'), key('KeyU', 'U'), key('KeyI', 'I'),
      key('KeyO', 'O'), key('KeyP', 'P'),
      key('BracketLeft', '['), key('BracketRight', ']'), key('Backslash', '\\', 1.5)
    ];
  }

  function capsRow() {
    return [
      key('CapsLock', 'Caps', 1.75, 'mod'),
      key('KeyA', 'A'), key('KeyS', 'S'), key('KeyD', 'D'), key('KeyF', 'F'),
      key('KeyG', 'G'), key('KeyH', 'H'), key('KeyJ', 'J'), key('KeyK', 'K'),
      key('KeyL', 'L'), key('Semicolon', ';'), key('Quote', "'"),
      key('Enter', 'Enter', 2.25, 'mod')
    ];
  }

  function shiftRow(shiftRightWidth) {
    return [
      key('ShiftLeft', 'Shift', 2.25, 'mod'),
      key('KeyZ', 'Z'), key('KeyX', 'X'), key('KeyC', 'C'), key('KeyV', 'V'),
      key('KeyB', 'B'), key('KeyN', 'N'), key('KeyM', 'M'),
      key('Comma', ','), key('Period', '.'), key('Slash', '/'),
      key('ShiftRight', 'Shift', shiftRightWidth || 2.75, 'mod')
    ];
  }

  function arrowKeys() {
    return [
      key('ArrowLeft', '←', 1, 'mod'),
      key('ArrowDown', '↓', 1, 'mod'),
      key('ArrowRight', '→', 1, 'mod')
    ];
  }

  function navKeys() {
    return [
      key('Insert', 'Ins'), key('Home', 'Home'), key('PageUp', 'PgUp')
    ];
  }

  function navKeys2() {
    return [
      key('Delete', 'Del'), key('End', 'End'), key('PageDown', 'PgDn')
    ];
  }

  function numpadRow1() {
    return [
      key('NumLock', 'Num'), key('NumpadDivide', '/'), key('NumpadMultiply', '*'),
      key('NumpadSubtract', '-')
    ];
  }

  function numpadRow2() {
    return [
      key('Numpad7', '7'), key('Numpad8', '8'), key('Numpad9', '9'), key('NumpadAdd', '+')
    ];
  }

  function numpadRow3() {
    return [
      key('Numpad4', '4'), key('Numpad5', '5'), key('Numpad6', '6'),
      key('NumpadEnter', 'Enter', 1, 'mod')
    ];
  }

  function numpadRow4() {
    return [key('Numpad1', '1'), key('Numpad2', '2'), key('Numpad3', '3'), sp(1)];
  }

  function numpadRow5() {
    return [key('Numpad0', '0', 2), key('NumpadDecimal', '.'), sp(1)];
  }

  /* ---------- layouts ---------- */

  function build60() {
    return {
      width: 15,
      rows: [
        numberRow(),
        tabRow(),
        capsRow(),
        shiftRow(),
        [
          key('ControlLeft', 'Ctrl', 1.25, 'mod'), key('MetaLeft', 'Win', 1.25, 'mod'),
          key('AltLeft', 'Alt', 1.25, 'mod'), key('Space', 'Space', 6.25),
          key('AltRight', 'Alt', 1.25, 'mod'), key('MetaRight', 'Win', 1.25, 'mod'),
          key('ContextMenu', '☰', 1.25, 'mod'), key('ControlRight', 'Ctrl', 1.25, 'mod')
        ]
      ]
    };
  }

  function build75() {
    return {
      width: 16,
      rows: [
        fnRow(1, 0.5).concat([key('Delete', 'Del')]),
        numberRow(),
        tabRow(),
        capsRow(),
        shiftRow(1.75).concat([key('ArrowUp', '↑', 1, 'mod')]),
        [
          key('ControlLeft', 'Ctrl', 1.25, 'mod'), key('MetaLeft', 'Win', 1.25, 'mod'),
          key('AltLeft', 'Alt', 1.25, 'mod'), key('Space', 'Space', 5.5),
          key('AltRight', 'Alt', 1.25, 'mod'), key('Fn', 'Fn', 1.25, 'mod'),
          key('ControlRight', 'Ctrl', 1.25, 'mod')
        ].concat(arrowKeys())
      ]
    };
  }

  function buildTkl() {
    var fn = fnRow(1, 0.5).concat([
      sp(0.5), key('PrintScreen', 'PrtSc'), key('ScrollLock', 'ScrLk'),
      key('Pause', 'Pause')
    ]);
    return {
      width: 22,
      rows: [
        fn,
        numberRow().concat([sp(0.5)], navKeys()),
        tabRow().concat([sp(0.5)], navKeys2()),
        capsRow(),
        shiftRow(2.75).concat([sp(5), key('ArrowUp', '↑', 1, 'mod')]),
        [
          key('ControlLeft', 'Ctrl', 1.25, 'mod'), key('MetaLeft', 'Win', 1.25, 'mod'),
          key('AltLeft', 'Alt', 1.25, 'mod'), key('Space', 'Space', 6.25),
          key('AltRight', 'Alt', 1.25, 'mod'), key('MetaRight', 'Win', 1.25, 'mod'),
          key('ContextMenu', '☰', 1.25, 'mod'), key('ControlRight', 'Ctrl', 1.25, 'mod')
        ].concat([sp(4)].concat(arrowKeys()))
      ]
    };
  }

  function buildFull() {
    var fn = fnRow(1, 0.5).concat([
      sp(0.5), key('PrintScreen', 'PrtSc'), key('ScrollLock', 'ScrLk'),
      key('Pause', 'Pause'), sp(4)
    ]).concat(numpadRow1());

    return {
      width: 26.5,
      rows: [
        fn,
        numberRow().concat([sp(0.5)], navKeys(), [sp(4)], numpadRow2()),
        tabRow().concat([sp(0.5)], navKeys2(), [sp(4)], numpadRow3()),
        capsRow().concat([sp(7.5)], numpadRow4()),
        shiftRow(2.75).concat([sp(5), key('ArrowUp', '↑', 1, 'mod'), sp(1.5)], numpadRow5()),
        [
          key('ControlLeft', 'Ctrl', 1.25, 'mod'), key('MetaLeft', 'Win', 1.25, 'mod'),
          key('AltLeft', 'Alt', 1.25, 'mod'), key('Space', 'Space', 6.25),
          key('AltRight', 'Alt', 1.25, 'mod'), key('MetaRight', 'Win', 1.25, 'mod'),
          key('ContextMenu', '☰', 1.25, 'mod'), key('ControlRight', 'Ctrl', 1.25, 'mod')
        ].concat([sp(4)], arrowKeys(), [sp(4.5)])
      ]
    };
  }

  function buildLaptop() {
    return {
      width: 15.75,
      rows: [
        fnRow(0.9, 0.35),
        numberRow(),
        tabRow(),
        capsRow(),
        shiftRow(1.5).concat([key('ArrowUp', '↑', 1, 'mod')]),
        [
          key('ControlLeft', 'Ctrl', 1.25, 'mod'), key('MetaLeft', 'Win', 1.25, 'mod'),
          key('AltLeft', 'Alt', 1.25, 'mod'), key('Space', 'Space', 5.25),
          key('AltRight', 'Alt', 1.25, 'mod'), key('Fn', 'Fn', 1.25, 'mod'),
          key('ControlRight', 'Ctrl', 1.25, 'mod')
        ].concat(arrowKeys())
      ]
    };
  }

  var LAYOUTS = {
    '60': { name: '60%', build: build60 },
    '75': { name: '75%', build: build75 },
    tkl: { name: 'TKL', build: buildTkl },
    full: { name: 'Full size', build: buildFull },
    laptop: { name: 'Laptop', build: buildLaptop }
  };

  /* ---------- state ---------- */

  var state = {
    layout: '60',
    scale: 1,
    tested: Object.create(null),
    lastCode: null,
    keyEls: Object.create(null),
    total: 0,
    width: 15
  };

  var board = document.getElementById('board');
  var boardWrap = document.getElementById('boardWrap');
  var layoutSelect = document.getElementById('layoutSelect');
  var scaleRange = document.getElementById('scaleRange');
  var scaleValue = document.getElementById('scaleValue');
  var resetBtn = document.getElementById('resetKeys');
  var testedCount = document.getElementById('testedCount');
  var totalCount = document.getElementById('totalCount');
  var progressFill = document.getElementById('progressFill');
  var lastKey = document.getElementById('lastKey');
  var lastKeyLabel = document.getElementById('lastKeyLabel');
  var lastKeyCode = document.getElementById('lastKeyCode');

  var LABELS = {
    Escape: 'Escape', Backspace: 'Backspace', Tab: 'Tab', CapsLock: 'Caps Lock',
    Enter: 'Enter', ShiftLeft: 'Shift (left)', ShiftRight: 'Shift (right)',
    ControlLeft: 'Ctrl (left)', ControlRight: 'Ctrl (right)',
    AltLeft: 'Alt (left)', AltRight: 'Alt (right)', MetaLeft: 'Win (left)',
    MetaRight: 'Win (right)', Space: 'Space', ContextMenu: 'Menu', Fn: 'Fn',
    PrintScreen: 'Print Screen', ScrollLock: 'Scroll Lock', Pause: 'Pause',
    Insert: 'Insert', Home: 'Home', PageUp: 'Page Up', Delete: 'Delete',
    End: 'End', PageDown: 'Page Down', ArrowUp: 'Arrow up', ArrowDown: 'Arrow down',
    ArrowLeft: 'Arrow left', ArrowRight: 'Arrow right', Backquote: '`', Minus: '-',
    Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: 'Backslash',
    Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/',
    NumLock: 'Num Lock', NumpadDivide: 'Numpad /', NumpadMultiply: 'Numpad *',
    NumpadSubtract: 'Numpad -', NumpadAdd: 'Numpad +', NumpadEnter: 'Numpad Enter',
    NumpadDecimal: 'Numpad .'
  };

  function labelFor(code) {
    if (LABELS[code]) return LABELS[code];
    if (/^Key[A-Z]$/.test(code)) return code.slice(3);
    if (/^Digit\d$/.test(code)) return code.slice(5);
    if (/^F\d{1,2}$/.test(code)) return code;
    if (/^Numpad\d$/.test(code)) return 'Numpad ' + code.slice(6);
    return code;
  }

  /* ---------- rendering ---------- */

  function render() {
    var layout = LAYOUTS[state.layout];
    var built = layout.build();
    state.width = built.width;
    state.keyEls = Object.create(null);

    board.textContent = '';
    built.rows.forEach(function (rowKeys) {
      var row = document.createElement('div');
      row.className = 'row';

      rowKeys.forEach(function (item) {
        if (item.spacer) {
          var gap = document.createElement('div');
          gap.className = 'spacer';
          gap.style.width = 'calc(var(--u) * ' + item.spacer + ')';
          row.appendChild(gap);
          return;
        }
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'key' + (item.kind ? ' ' + item.kind : '');
        btn.style.setProperty('--w', item.w);
        btn.dataset.code = item.code;
        btn.textContent = item.label;
        btn.title = labelFor(item.code) + ' · ' + item.code;
        btn.setAttribute('aria-label', labelFor(item.code));

        // keep the layout responsive when a key has a longer label
        if (item.label.length > 3) btn.style.fontSize = 'clamp(7px, calc(var(--u) * 0.19), 12px)';

        if (state.tested[item.code]) btn.classList.add('tested');
        row.appendChild(btn);
        state.keyEls[item.code] = btn;
      });

      board.appendChild(row);
    });

    state.total = Object.keys(state.keyEls).length;
    totalCount.textContent = String(state.total);
    fitBoard();
    updateProgress();
  }

  function fitBoard() {
    var available = boardWrap.clientWidth - 32;
    if (available < 120) available = 320;
    var unit = Math.floor((available - 6) / state.width);
    unit = Math.max(16, Math.min(54, unit));
    unit = Math.round(unit * state.scale * 100) / 100;
    board.style.setProperty('--u', unit + 'px');
  }

  function updateProgress() {
    var done = Object.keys(state.tested).filter(function (code) {
      return !!state.keyEls[code];
    }).length;
    testedCount.textContent = String(done);
    var pct = state.total ? Math.round((done / state.total) * 100) : 0;
    progressFill.style.width = pct + '%';
  }

  /* ---------- key handling ---------- */

  function markTested(code) {
    state.tested[code] = true;
    var el = state.keyEls[code];
    if (el) el.classList.add('tested');
    updateProgress();
  }

  function showInfo(code, label) {
    state.lastCode = code;
    lastKey.textContent = label;
    lastKeyLabel.textContent = labelFor(code);
    lastKeyCode.textContent = code;
  }

  function press(code) {
    var el = state.keyEls[code];
    if (!el) return false;
    el.classList.add('active');
    markTested(code);
    showInfo(code, el.textContent);
    return true;
  }

  function release(code) {
    var el = state.keyEls[code];
    if (el) el.classList.remove('active');
  }

  function isTypingField(target) {
    if (!target) return false;
    var tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  document.addEventListener('keydown', function (event) {
    if (isTypingField(event.target)) return;
    if (!document.getElementById('panel-keyboard').classList.contains('is-active')) return;
    if (press(event.code)) {
      // stop the browser from scrolling, tabbing or opening quick-find
      if (event.code === 'Space' || event.code === 'Tab' || event.code === 'Backspace' ||
          event.code === 'Slash' || event.code === 'Quote' || event.code.indexOf('Arrow') === 0 ||
          event.code === 'F1' || event.code === 'F3') {
        event.preventDefault();
      }
    }
  });

  document.addEventListener('keyup', function (event) {
    release(event.code);
  });

  window.addEventListener('blur', function () {
    Object.keys(state.keyEls).forEach(function (code) {
      state.keyEls[code].classList.remove('active');
    });
  });

  board.addEventListener('click', function (event) {
    var btn = event.target.closest('.key');
    if (!btn) return;
    btn.classList.add('active');
    markTested(btn.dataset.code);
    showInfo(btn.dataset.code, btn.textContent);
    setTimeout(function () { btn.classList.remove('active'); }, 160);
    btn.blur();
  });

  /* ---------- controls ---------- */

  layoutSelect.addEventListener('change', function () {
    state.layout = layoutSelect.value;
    render();
  });

  scaleRange.addEventListener('input', function () {
    state.scale = parseFloat(scaleRange.value);
    scaleValue.textContent = Math.round(state.scale * 100) + '%';
    fitBoard();
  });

  resetBtn.addEventListener('click', function () {
    state.tested = Object.create(null);
    Object.keys(state.keyEls).forEach(function (code) {
      state.keyEls[code].classList.remove('tested');
    });
    lastKey.textContent = '—';
    lastKeyLabel.textContent = 'Press any key';
    lastKeyCode.textContent = '—';
    updateProgress();
    resetBtn.blur();
  });

  window.addEventListener('resize', fitBoard);

  /* ---------- tabs ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      document.querySelectorAll('.panel').forEach(function (panel) {
        panel.classList.toggle('is-active', panel.id === 'panel-' + tab.dataset.tab);
      });
      fitBoard();
    });
  });

  /* ---------- start ---------- */

  render();

  // expose a small handle so the page can be checked from a browser test
  window.keyboardLab = {
    getTested: function () { return Object.keys(state.tested); },
    getTotal: function () { return state.total; },
    getLayout: function () { return state.layout; },
    isActive: function (code) {
      var el = state.keyEls[code];
      return !!el && el.classList.contains('active');
    },
    isTested: function (code) {
      var el = state.keyEls[code];
      return !!el && el.classList.contains('tested');
    }
  };
})();
