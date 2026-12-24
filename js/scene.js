// Abertura, reações aos cliques, segredo final e ligação dos botões.
(function () {
  'use strict';

  const { STRINGS, detect, remember } = window.I18N;
  const Sound = window.Sound;

  const $ = id => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TOTAL_CLICKS = 7;
  const LID_ON_TABLE = 'translate(30px, 102px) rotate(10deg) scale(0.7, 0.7)';

  let lang = detect();
  let clicks = 0;
  let busy = false;
  let finale = false;
  let speech = { who: 'baltazar', key: 'intro' };
  let timers = [];
  let animations = [];

  const t = () => STRINGS[lang];

  // ---------- utilitários ----------

  function later(ms, fn) {
    timers.push(setTimeout(fn, ms));
  }

  function animate(target, keyframes, options) {
    const el = typeof target === 'string' ? $(target) : target;
    const opts = Object.assign({ fill: 'forwards', easing: 'ease-in-out' }, options);
    if (reducedMotion.matches) {
      Object.assign(opts, { duration: 1, delay: 0, iterations: 1 });
    }
    const animation = el.animate(keyframes, opts);
    animations.push(animation);
    return animation;
  }

  function show(...ids) { ids.forEach(id => $(id).classList.add('show')); }
  function hide(...ids) { ids.forEach(id => $(id).classList.remove('show')); }
  function setVisible(id, visible) { $(id).style.display = visible ? '' : 'none'; }

  function pose(x, y, rotate = 0, sx = 1, sy = sx) {
    return `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${sx}, ${sy})`;
  }

  function frames(list) {
    return list.map(([offset, transform]) => ({ offset, transform }));
  }

  // Volta à pose de descanso, sem acessórios.
  function resetPose() {
    animations.forEach(a => a.cancel());
    animations = [];
    hide('oil', 'eyes-dead', 'mouth-o', 'tongue', 'star', 'tree', 'potato', 'sprout', 'octopus', 'tentacles');
    ['eyes', 'mouth', 'sign'].forEach(id => setVisible(id, true));
    // depois da abertura a tampa fica pousada na mesa
    $('lid').style.transform = LID_ON_TABLE;
  }

  // ---------- texto ----------

  function currentLine() {
    const s = t();
    return speech.key === 'reaction' ? s.reactions[speech.index] : s[speech.key];
  }

  function renderSpeech(pop) {
    const bubble = $('bubble');
    bubble.dataset.who = speech.who;
    $('speaker').textContent = speech.who === 'baltazar' ? 'Baltazar' : t()[speech.who];
    $('line').textContent = currentLine();
    if (pop) {
      bubble.classList.remove('pop');
      void bubble.offsetWidth; // reinicia a animação
      bubble.classList.add('pop');
    }
  }

  function say(key, { who = 'baltazar', index } = {}) {
    speech = { who, key, index };
    renderSpeech(true);
  }

  function renderHint() {
    const s = t();
    $('hint').textContent = finale ? s.hintDone : clicks >= 3 ? s.hintSecret : s.hint;
    $('dots').textContent = '●'.repeat(clicks) + '○'.repeat(TOTAL_CLICKS - clicks);
  }

  function fitSign() {
    const text = $('sign-text');
    text.setAttribute('font-size', '21');
    const width = text.getComputedTextLength();
    if (width > 150) text.setAttribute('font-size', (21 * 150 / width).toFixed(1));
  }

  function renderSound() {
    const label = Sound.enabled ? t().soundOff : t().soundOn;
    $('sound-btn').setAttribute('aria-label', label);
    $('sound-btn').setAttribute('aria-pressed', String(Sound.enabled));
    $('sound-btn').title = label;
    $('sound-icon').textContent = Sound.enabled ? '🔊' : '🔇';
  }

  function applyLanguage() {
    const s = t();
    document.documentElement.lang = lang;
    document.title = s.title;
    $('sign-text').textContent = s.sign;
    $('share-btn').textContent = s.share;
    $('again-btn').textContent = s.again;
    $('lang-select').value = lang;
    $('lang-select').setAttribute('aria-label', s.language);
    $('stage-btn').setAttribute('aria-label', s.hint);
    $('toast').textContent = '';
    renderSpeech(false);
    renderHint();
    renderSound();
    fitSign();
  }

  // ---------- partículas e neve ----------

  function saltBurst() {
    if (reducedMotion.matches) return;
    const layer = $('particles');
    for (let i = 0; i < 18; i++) {
      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('r', String(2 + Math.random() * 3));
      dot.setAttribute('fill', '#fff');
      layer.appendChild(dot);
      const dx = (Math.random() - .5) * 220;
      const dy = Math.random() * 90 - 20;
      dot.animate(
        [
          { transform: 'translate(122px, 305px)', opacity: 1 },
          { transform: `translate(${122 + dx}px, ${305 + dy}px)`, opacity: 0 }
        ],
        { duration: 700 + Math.random() * 300, easing: 'ease-out', fill: 'forwards' }
      ).onfinish = () => dot.remove();
    }
  }

  function startSnow() {
    const snow = $('snow');
    snow.textContent = '';
    for (let i = 0; i < 60; i++) {
      const flake = document.createElement('span');
      const size = 3 + Math.random() * 6;
      flake.className = 'flake';
      flake.style.width = flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.animationDuration = `${3 + Math.random() * 4}s`;
      flake.style.animationDelay = `${-Math.random() * 6}s`;
      snow.appendChild(flake);
    }
  }

  function stopSnow() {
    $('snow').textContent = '';
  }

  // ---------- abertura ----------

  function intro() {
    timers.forEach(clearTimeout);
    timers = [];
    resetPose();
    stopSnow();
    document.body.classList.remove('party');
    clicks = 0;
    finale = false;
    busy = true;
    $('again-btn').hidden = true;
    renderHint();

    if (reducedMotion.matches) {
      say('hello');
      busy = false;
      return;
    }

    say('intro');
    setVisible('sign', false);
    Sound.play('blub');

    animate('lid', frames([
      [0, pose(0, 0)], [.05, pose(-3, -4, -4)], [.1, pose(3, 0, 4)], [.15, pose(-3, -6, -5)],
      [.2, pose(3, 0, 4)], [.3, pose(0, -70, -25)], [.55, LID_ON_TABLE], [1, LID_ON_TABLE]
    ]), { duration: 3600 });

    animate('fish', frames([
      [0, pose(194, 0, 0, .45)],
      [.28, pose(194, 0, 0, .45)],
      [.40, pose(194, -48, 0, .45)],
      [.70, pose(194, -48, 0, .45)],
      [.82, pose(100, -180, -18, .75)],
      [.92, pose(0, 0, 0, 1.1, .88)],
      [1, pose(0, 0)]
    ]), { duration: 3600 });

    animate('pupils', frames([
      [0, pose(0, 0)], [.42, pose(0, 0)], [.5, pose(-7, 0)], [.62, pose(6, 0)], [.72, pose(0, 0)], [1, pose(0, 0)]
    ]), { duration: 3600 });

    later(2500, () => Sound.play('boing'));
    later(3500, () => {
      setVisible('sign', true);
      animate('sign', frames([[0, pose(0, 40, 0, .2)], [.7, pose(0, -6, 0, 1.08)], [1, pose(0, 0)]]), { duration: 450 });
      say('hello');
      Sound.play('jingle');
      busy = false;
    });
  }

  // ---------- reações (cada uma devolve a duração em ms) ----------

  const reactions = [
    function sneeze() {
      setVisible('mouth', false);
      show('mouth-o');
      Sound.play('sneeze');
      animate('fish', frames([
        [0, pose(0, 0)], [.3, pose(10, 0, 10)], [.4, pose(-14, 6, -16, 1.08, .9)], [.6, pose(4, 0, 4)], [1, pose(0, 0)]
      ]), { duration: 1600 });
      animate('hat', frames([
        [0, pose(0, 0)], [.3, pose(0, 0)], [.6, pose(30, -120, 200)], [.92, pose(0, 6, 360)], [1, pose(0, 0, 360)]
      ]), { duration: 2000 });
      later(450, saltBurst);
      return 2200;
    },

    function potato() {
      show('potato');
      setVisible('sign', false);
      Sound.play('pop');
      animate('potato', frames([[0, pose(0, 60)], [.6, pose(0, -8)], [1, pose(0, 0)]]), { duration: 400 });
      animate('fish', frames([
        [0, pose(0, 0)], [.2, pose(0, 6, 0, .85, .66)], [.85, pose(0, 6, 0, .85, .66)], [1, pose(0, 0)]
      ]), { duration: 2600 });
      animate('pupils', frames([
        [0, pose(0, 0)], [.35, pose(-7, 0)], [.65, pose(6, 0)], [1, pose(0, 0)]
      ]), { duration: 2600 });
      return 2600;
    },

    function tree() {
      show('tree', 'star');
      setVisible('sign', false);
      Sound.play('tada');
      animate('tree', frames([[0, pose(0, 0, 0, .1)], [.7, pose(0, 0, 0, 1.12)], [1, pose(0, 0)]]), { duration: 450 });
      animate('fish', frames([
        [0, pose(0, 0)], [.3, pose(0, 0, -3)], [.5, pose(0, 0, 3)], [.7, pose(0, 0, -3)], [1, pose(0, 0)]
      ]), { duration: 2600 });
      return 2600;
    },

    function oil() {
      show('oil', 'mouth-o');
      setVisible('mouth', false);
      setVisible('sign', false);
      Sound.play('slide');
      animate('fish', frames([
        [0, pose(0, 0)], [.2, pose(-75, 0, 22)], [.45, pose(65, 0, -28)], [.65, pose(-40, 0, 18)],
        [.8, pose(20, -50, 360)], [1, pose(0, 0, 360)]
      ]), { duration: 2400 });
      return 2400;
    },

    function playDead() {
      setVisible('eyes', false);
      setVisible('mouth', false);
      setVisible('sign', false);
      show('eyes-dead', 'tongue');
      Sound.play('sad');
      animate('fish', frames([
        [0, pose(0, 0)], [.2, pose(108, -52, -90, .75)], [.85, pose(108, -52, -90, .75)], [1, pose(0, 0)]
      ]), { duration: 2800 });
      return 2800;
    },

    function sprout() {
      show('sprout');
      Sound.play('sad');
      animate('sprout', frames([[0, pose(0, 40, 0, .1)], [.7, pose(0, -12, 0, 1.15)], [1, pose(0, 0)]]), { duration: 500 });
      animate('pupils', frames([[0, pose(0, 0)], [.15, pose(-8, 4)], [.9, pose(-8, 4)], [1, pose(0, 0)]]), { duration: 3200 });
      animate('fish', frames([[0, pose(0, 0)], [.2, pose(14, 0, 5)], [.85, pose(14, 0, 5)], [1, pose(0, 0)]]), { duration: 3200 });
      return 3200;
    }
  ];

  const speakers = ['baltazar', 'baltazar', 'baltazar', 'baltazar', 'baltazar', 'sprout'];

  // ---------- segredo ----------

  function secret() {
    finale = true;
    renderHint();
    show('octopus', 'tentacles', 'sprout', 'potato');
    setVisible('sign', true);
    document.body.classList.add('party');
    say('secret');
    Sound.play('fanfare');
    startSnow();

    animate('octopus', frames([[0, pose(0, 90)], [.7, pose(0, -14)], [1, pose(0, 0)]]), { duration: 900 });
    animate('potato', frames([[0, pose(112, 0)], [.5, pose(112, -30, 180)], [1, pose(112, 0, 360)]]),
      { duration: 900, iterations: Infinity, fill: 'none' });
    animate('sprout', frames([[0, pose(0, 0)], [.5, pose(0, -14, 14)], [1, pose(0, 0)]]),
      { duration: 620, iterations: Infinity, fill: 'none' });
    animate('fish', frames([
      [0, pose(0, 0)], [.25, pose(-22, -26, -12)], [.5, pose(0, 0)], [.75, pose(22, -26, 12)], [1, pose(0, 0)]
    ]), { duration: 1100, iterations: Infinity, fill: 'none' });

    later(3200, () => {
      say('reply', { who: 'octopus' });
      Sound.play('sad');
    });
    later(4200, () => {
      $('again-btn').hidden = false;
      busy = false;
    });
  }

  function poke() {
    if (busy) return;
    if (finale) {
      intro();
      return;
    }
    busy = true;
    clicks++;
    resetPose();
    renderHint();

    if (clicks >= TOTAL_CLICKS) {
      secret();
      return;
    }

    const index = clicks - 1;
    say('reaction', { who: speakers[index], index });
    const duration = reactions[index]();
    later(duration, () => {
      resetPose();
      busy = false;
    });
  }

  // ---------- arranque ----------

  function buildBulbs() {
    const colors = ['#ff5d5d', '#ffd23f', '#5ee08a', '#4ea8ff', '#c77dff'];
    const group = $('bulbs');
    // o fio é uma sequência de arcos com 100 de largura; duas lâmpadas por arco
    for (let x = -775, i = 0; x < 1200; x += 50, i++) {
      const bulb = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      const below = ((x + 400) % 200) < 100;
      bulb.setAttribute('class', 'bulb');
      bulb.setAttribute('cx', String(x));
      bulb.setAttribute('cy', String(below ? 30 : 2));
      bulb.setAttribute('rx', '6');
      bulb.setAttribute('ry', '9');
      bulb.setAttribute('fill', colors[i % colors.length]);
      bulb.style.animationDelay = `${(i % 4) * .4}s`;
      group.appendChild(bulb);
    }
  }

  function fillLanguages() {
    Object.entries(STRINGS).forEach(([code, strings]) => {
      const option = document.createElement('option');
      option.value = code;
      option.textContent = strings.name;
      $('lang-select').appendChild(option);
    });
  }

  $('stage-btn').addEventListener('click', poke);
  $('again-btn').addEventListener('click', intro);

  $('lang-select').addEventListener('change', event => {
    lang = event.target.value;
    remember(lang);
    applyLanguage();
  });

  $('sound-btn').addEventListener('click', () => {
    if (Sound.toggle()) Sound.play('jingle');
    renderSound();
  });

  $('share-btn').addEventListener('click', async () => {
    const s = t();
    const result = await window.Share.share({ title: s.title, text: s.shareText });
    const toast = $('toast');
    if (result === 'copied') toast.textContent = s.copied;
    else if (result === 'failed') toast.textContent = `${s.copyFail} ${window.Share.pageUrl()}`;
    else return;
    setTimeout(() => { toast.textContent = ''; }, result === 'copied' ? 2500 : 8000);
  });

  buildBulbs();
  fillLanguages();
  applyLanguage();
  intro();
})();
