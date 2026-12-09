/* Typing speed test: live WPM, accuracy, mistakes and a result at the end. */
(function () {
  'use strict';

  var TEXTS = [
    'A quiet keyboard tells you more than a loud one. Press each key with a steady hand and watch the screen answer. Small habits build speed over time, and speed without accuracy is just noise.',
    'Practice a little every day. Type slowly at first, then let the rhythm carry you. Your fingers learn the shape of the words long before you think about them, so keep your eyes on the text.',
    'The best tools are simple tools. A clean desk, a good light, and a few minutes of focus can turn a slow morning into a good one. Start where you are and keep the pace steady.',
    'Good typing is not a race. It is a pattern of small moves that become automatic. Read one word ahead, breathe, and let the next letter appear without a pause.',
    'Every key on this board has a job. Learn the names and the codes, then test them one by one. When every key passes, you know the hardware is fine and the rest is practice.'
  ];

  var state = {
    duration: 30,
    target: '',
    started: false,
    finished: false,
    startTime: 0,
    mistakes: 0,
    lastValue: '',
    timerId: null
  };

  var textEl = document.getElementById('typeText');
  var input = document.getElementById('typeInput');
  var wrap = document.getElementById('typeWrap');
  var hint = document.getElementById('typeHint');
  var statTime = document.getElementById('statTime');
  var statWpm = document.getElementById('statWpm');
  var statAccuracy = document.getElementById('statAccuracy');
  var statMistakes = document.getElementById('statMistakes');
  var result = document.getElementById('typingResult');
  var durationGroup = document.getElementById('durationGroup');
  var restartBtn = document.getElementById('restartTyping');
  var resultRestart = document.getElementById('resultRestart');

  /* ---------- stats ---------- */

  // Gross WPM: (correct characters / 5) / minutes.
  function computeStats(typed, target, elapsedMs) {
    var limit = Math.min(typed.length, target.length);
    var correct = 0;
    for (var i = 0; i < limit; i++) {
      if (typed[i] === target[i]) correct++;
    }
    var minutes = elapsedMs / 60000;
    var wpm = minutes > 0 ? Math.round((correct / 5) / minutes) : 0;
    var accuracy = typed.length ? Math.round((correct / typed.length) * 100) : 100;
    return {
      correct: correct,
      typed: typed.length,
      wpm: wpm,
      accuracy: accuracy
    };
  }

  function escapeChar(ch) {
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '&') return '&amp;';
    return ch;
  }

  function renderText() {
    var typed = input.value;
    var out = '';
    for (var i = 0; i < state.target.length; i++) {
      var ch = state.target[i];
      var cls = 'pending';
      if (i < typed.length) cls = typed[i] === ch ? 'correct' : 'wrong';
      else if (i === typed.length && state.started && !state.finished) cls += ' current';
      out += '<span class="char ' + cls + '">' + escapeChar(ch) + '</span>';
    }
    textEl.innerHTML = out;
  }

  function renderStats() {
    var typed = input.value;
    var elapsed = state.started ? Date.now() - state.startTime : 0;
    var stats = computeStats(typed, state.target, elapsed);
    statWpm.textContent = String(stats.wpm);
    statAccuracy.textContent = stats.accuracy + '%';
    statMistakes.textContent = String(state.mistakes);
    if (!state.started) statTime.textContent = String(state.duration);
  }

  /* ---------- game flow ---------- */

  function pickText() {
    return TEXTS[Math.floor(Math.random() * TEXTS.length)];
  }

  function reset() {
    clearInterval(state.timerId);
    state.timerId = null;
    state.target = pickText();
    state.started = false;
    state.finished = false;
    state.mistakes = 0;
    state.lastValue = '';
    state.startTime = 0;
    input.value = '';
    input.disabled = false;
    wrap.classList.remove('is-started');
    result.classList.add('hidden');
    hint.style.display = '';
    statTime.textContent = String(state.duration);
    statWpm.textContent = '0';
    statAccuracy.textContent = '100%';
    statMistakes.textContent = '0';
    renderText();
  }

  function start() {
    state.started = true;
    state.startTime = Date.now();
    wrap.classList.add('is-started');
    state.timerId = setInterval(tick, 100);
    tick();
  }

  function tick() {
    if (!state.started || state.finished) return;
    var elapsed = Date.now() - state.startTime;
    var left = Math.max(0, state.duration - elapsed / 1000);
    statTime.textContent = left >= 10 ? String(Math.ceil(left)) : left.toFixed(1);
    renderStats();
    if (left <= 0) finish();
  }

  function finish() {
    var elapsed = Date.now() - state.startTime;
    state.finished = true;
    clearInterval(state.timerId);
    state.timerId = null;
    var stats = computeStats(input.value, state.target, elapsed);
    statTime.textContent = '0';
    statWpm.textContent = String(stats.wpm);
    statAccuracy.textContent = stats.accuracy + '%';
    statMistakes.textContent = String(state.mistakes);

    document.getElementById('resWpm').textContent = String(stats.wpm);
    document.getElementById('resAccuracy').textContent = stats.accuracy + '%';
    document.getElementById('resMistakes').textContent = String(state.mistakes);
    document.getElementById('resChars').textContent = String(stats.correct);
    result.classList.remove('hidden');
    renderText();
    input.disabled = true;
  }

  function handleInput() {
    if (state.finished) return;
    if (!state.started && input.value.length > 0) start();

    var value = input.value;
    if (value.length > state.target.length) {
      value = value.slice(0, state.target.length);
      input.value = value;
    }

    // count a mistake for each new character that does not match the text
    if (value.length > state.lastValue.length) {
      for (var i = state.lastValue.length; i < value.length; i++) {
        if (value[i] !== state.target[i]) state.mistakes++;
      }
    }
    state.lastValue = value;

    renderText();
    renderStats();
  }

  /* ---------- events ---------- */

  input.addEventListener('input', handleInput);

  input.addEventListener('focus', function () {
    wrap.classList.add('is-focused');
  });

  input.addEventListener('blur', function () {
    wrap.classList.remove('is-focused');
  });

  wrap.addEventListener('click', function () {
    if (!state.finished) input.focus();
  });

  durationGroup.addEventListener('click', function (event) {
    var btn = event.target.closest('button[data-duration]');
    if (!btn) return;
    state.duration = parseInt(btn.dataset.duration, 10);
    durationGroup.querySelectorAll('button').forEach(function (b) {
      b.classList.toggle('is-active', b === btn);
    });
    reset();
  });

  restartBtn.addEventListener('click', function () {
    reset();
    input.focus();
  });

  resultRestart.addEventListener('click', function () {
    reset();
    input.focus();
  });

  reset();

  window.typingLab = {
    computeStats: computeStats,
    getState: function () {
      return {
        duration: state.duration,
        started: state.started,
        finished: state.finished,
        mistakes: state.mistakes,
        target: state.target
      };
    }
  };
})();
