// Abertura, reações aos cliques, segredo final e ligação dos botões.
(function () {
  'use strict';

  const { STRINGS, detect, remember } = window.I18N;
  const Sound = window.Sound;
  const { Bubble, Eggs, Reward } = window;

  const $ = id => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TOTAL_CLICKS = 8;
  const LID_ON_TABLE = 'translate(30px, 102px) rotate(10deg) scale(0.7, 0.7)';

  let lang = detect();
  let clicks = 0;
  let busy = false;
  let finale = false;
  let speech = { who: 'baltazar', key: 'intro' };
  let timers = [];
  let animations = [];
  let sledTimer = null;
  let sledFlight = null;
  let introRunning = false;
  let eggLineTimer = null;
  const found = new Set();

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
    hide('oil', 'eyes-dead', 'mouth-o', 'tongue', 'star', 'tree', 'potato', 'sprout', 'octopus', 'tentacles', 'sack', 'santa');
    ['eyes', 'mouth', 'sign'].forEach(id => setVisible(id, true));
    fitSign();
    // depois da abertura a tampa fica pousada na mesa
    $('lid').style.transform = LID_ON_TABLE;
  }

  // ---------- texto ----------

  function currentLine() {
    const s = t();
    return speech.key === 'reaction' ? s.reactions[speech.index] : s[speech.key];
  }

  // Onde ancorar o balão quando não se indica outro sítio.
  function anchorFor(who) {
    if (who === 'baltazar') return finale ? 'finaleFish' : 'fish';
    if (who === 'santa') return finale ? 'finaleSanta' : 'santa';
    if (who === 'snowman') return 'window';
    return who;
  }

  function renderSpeech(pop) {
    const { who, at } = speech;
    Bubble.show({
      who,
      at: at || anchorFor(who),
      name: who === 'baltazar' ? 'Baltazar' : t()[who],
      line: currentLine(),
      pop
    });
  }

  function say(key, { who = 'baltazar', index, at } = {}) {
    speech = { who, key, index, at };
    renderSpeech(true);
  }

  function renderHint() {
    const s = t();
    $('hint').textContent = finale ? s.hintDone : clicks >= 3 ? s.hintSecret : s.hint;
    [...$('dots').children].forEach((step, i) => step.classList.toggle('done', i < clicks));
    $('dots').setAttribute('aria-label', `${clicks}/${TOTAL_CLICKS}`);

    const all = found.size === Eggs.names.length;
    $('eggs-title').textContent = s.eggsTitle;
    $('eggs-num').textContent = `${found.size}/${Eggs.names.length}`;
    $('eggs-note').textContent = s.eggsNote;
    $('eggs-note').hidden = all;
    $('reward-btn').hidden = !all;
    $('reward-btn').textContent = Reward.state === 'opened' ? `📜 ${s.diplomaBtn}` : `🎁 ${s.giftBtn}`;
    document.querySelectorAll('[data-slot]').forEach(slot => {
      const name = slot.dataset.slot;
      const label = s[`egg${name[0].toUpperCase()}${name.slice(1)}`];
      slot.classList.toggle('found', found.has(name));
      slot.querySelector('span').textContent = label;
      slot.setAttribute('aria-label', found.has(name) ? `${label} ✓` : label);
    });
    renderMarkers();
  }

  // Círculos a piscar sobre o que ainda falta experimentar.
  function renderMarkers() {
    const hidden = introRunning || finale;
    $('mark-fish').classList.toggle('off', hidden || clicks > 0);
    Eggs.names.forEach(name => $(`mark-${name}`).classList.toggle('off', hidden || found.has(name)));
  }

  // Toque num quadrado do painel: mostra onde fica, ou repete a surpresa já encontrada.
  function pickSlot(name) {
    if (found.has(name)) {
      openEgg(name);
      return;
    }
    const marker = $(`mark-${name}`);
    Bubble.hide();
    clearTimeout(eggLineTimer);
    marker.classList.add('flash');
    setTimeout(() => marker.classList.remove('flash'), 2500);
  }

  // Reduz a letra até o texto caber. Só mede elementos visíveis.
  function fitText(id, size, max) {
    const text = $(id);
    text.setAttribute('font-size', String(size));
    const width = text.getComputedTextLength();
    if (width > max) text.setAttribute('font-size', (size * max / width).toFixed(1));
  }

  function fitSign() { fitText('sign-text', 21, 150); }
  function fitSack() { fitText('sack-text', 20, 104); }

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
    $('sack-text').textContent = s.sack;
    $('share-label').textContent = s.share;
    $('share-btn').setAttribute('aria-label', s.share);
    $('again-btn').textContent = s.again;
    $('lang-select').value = lang;
    $('lang-select').setAttribute('aria-label', s.language);
    const labels = {
      fish: s.hint, santa: s.santa, sprout: s.sprout, octopus: s.octopus,
      'egg-moon': s.eggMoon, 'egg-window': s.eggWindow, 'egg-lights': s.eggLights,
      stocking: s.eggStocking, 'egg-table': s.eggTable, gift: s.giftBtn
    };
    Object.entries(labels).forEach(([id, label]) => $(id).setAttribute('aria-label', label));
    $('toast').textContent = '';
    renderSpeech(false);
    renderHint();
    renderSound();
    fitSign();
    fitSack();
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

  // ---------- trenó na janela ----------

  function stopSled() {
    clearTimeout(sledTimer);
    if (sledFlight) sledFlight.cancel();
    sledFlight = null;
    hide('sled');
  }

  function scheduleSled(delay) {
    clearTimeout(sledTimer);
    if (!reducedMotion.matches) sledTimer = setTimeout(flySled, delay);
  }

  function flySled() {
    if (document.hidden) {
      scheduleSled(3000);
      return;
    }
    show('sled');
    Sound.play('bells');
    sledFlight = $('sled').animate(
      frames([[0, pose(-95, 62)], [.35, pose(0, 34, -6)], [.65, pose(55, 42, 2)], [1, pose(150, 14, -10)]]),
      { duration: 4500, fill: 'both' }
    );
    sledFlight.onfinish = () => {
      stopSled();
      scheduleSled(9000 + Math.random() * 8000);
    };
  }

  // Devolve true se o toque na janela apanhou o Pai Natal a passar.
  function catchSled() {
    if (!sledFlight) return false;
    say('santaSeen', { who: 'santa', at: 'window' });
    Sound.play('hoho');
    sledFlight.playbackRate = 3;
    return true;
  }

  // ---------- abertura ----------

  function intro() {
    timers.forEach(clearTimeout);
    timers = [];
    clearTimeout(eggLineTimer);
    introRunning = false;
    resetPose();
    stopSnow();
    stopSled();
    scheduleSled(7500);
    document.body.classList.remove('party');
    clicks = 0;
    finale = false;
    busy = true;
    $('again-btn').hidden = true;
    introRunning = !reducedMotion.matches;
    renderHint();

    if (reducedMotion.matches) {
      say('hello');
      busy = false;
      suggestSurprises(6000);
      return;
    }

    say('intro', { at: 'pot' });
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
      introRunning = false;
      busy = false;
      renderMarkers();
      suggestSurprises(6500);
    });
  }

  // Se ainda ninguém tocou em nada, o Baltazar explica o que fazer.
  function suggestSurprises(delay) {
    later(delay, () => {
      if (!clicks && !found.size) say('tip');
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
      say('reaction', { index: 1, at: 'duck' });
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
      say('reaction', { index: 4, at: 'lying' });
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
    },

    // O Pai Natal chega esfomeado. A pose mantém-se até ao toque seguinte.
    function hungrySanta() {
      stopSled();
      show('santa');
      say('santaHungry', { who: 'santa' });
      Sound.play('hoho');
      animate('santa', frames([
        [0, pose(160, 0)], [.2, pose(120, -8, -6)], [.4, pose(80, 0, 6)], [.6, pose(45, -8, -6)],
        [.8, pose(15, 0, 4)], [1, pose(0, 0)]
      ]), { duration: 1500 });
      animate('pupils', frames([[0, pose(0, 0)], [.3, pose(8, 0)], [1, pose(8, 0)]]), { duration: 1500 });
      animate('fish', frames([
        [0, pose(0, 0)], [.2, pose(-8, 0, -4)], [.4, pose(4, 0, 3)], [.6, pose(-8, 0, -4)], [.8, pose(4, 0, 3)], [1, pose(0, 0)]
      ]), { duration: 900, delay: 1000 });
      later(2400, () => {
        show('sack');
        fitSack();
        setVisible('sign', false);
        say('sackLine');
        Sound.play('pop');
        animate('sack', frames([[0, pose(0, 0, 0, .1)], [.7, pose(0, 0, 0, 1.12)], [1, pose(0, 0)]]), { duration: 450 });
      });
      return 3400;
    }
  ];

  // quem diz cada piada; a última reação trata das suas próprias falas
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

    stopSled();
    show('santa');
    animate('octopus', frames([[0, pose(0, 90)], [.7, pose(0, -14)], [1, pose(0, 0)]]), { duration: 900 });

    // posições base, que também servem quando há movimento reduzido
    const hold = (id, transform) => animate(id, [{ transform }, { transform }], { duration: 1 });
    const loop = (id, list, duration, delay = 0) =>
      animate(id, frames(list), { duration, delay, iterations: Infinity, fill: 'none' });
    const fish = (x, y, r) => pose(x - 40, y, r, .8);
    const santa = (x, y, r) => pose(x - 98, y, r, .72);

    hold('fish', fish(0, 0, 0));
    hold('potato', pose(190, 0));
    animate('santa', frames([[0, santa(0, -420, 0)], [.75, santa(0, 8, 0)], [1, santa(0, 0, 0)]]), { duration: 900 });

    loop('potato', [[0, pose(190, 0)], [.5, pose(190, -30, 180)], [1, pose(190, 0, 360)]], 900);
    hold('sprout', pose(0, 20, 0, .7));
    loop('sprout', [[0, pose(0, 20, 0, .7)], [.5, pose(0, 6, 14, .7)], [1, pose(0, 20, 0, .7)]], 620);
    loop('fish', [[0, fish(0, 0, 0)], [.25, fish(-14, -26, -12)], [.5, fish(0, 0, 0)], [.75, fish(14, -26, 12)], [1, fish(0, 0, 0)]], 1100);
    loop('santa', [[0, santa(0, 0, 0)], [.25, santa(8, -22, 9)], [.5, santa(0, 0, 0)], [.75, santa(-8, -22, -9)], [1, santa(0, 0, 0)]], 1100, 900);

    later(3200, () => {
      say('reply', { who: 'octopus' });
      Sound.play('sad');
    });
    later(6200, () => {
      say('santaJoin', { who: 'santa' });
      Sound.play('hoho');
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
    clearTimeout(eggLineTimer);
    resetPose();
    renderHint();

    if (clicks >= TOTAL_CLICKS) {
      secret();
      return;
    }

    const index = clicks - 1;
    const isSanta = index === speakers.length;
    if (!isSanta) say('reaction', { who: speakers[index], index });
    const duration = reactions[index]();
    later(duration, () => {
      if (!isSanta) resetPose();
      busy = false;
    });
  }

  // ---------- as outras personagens e as surpresas ----------

  function tapGift() {
    clearTimeout(eggLineTimer);
    Reward.tap();
  }

  function tapCharacter(who) {
    clearTimeout(eggLineTimer);
    say(`${who}Poke`, { who });
    Sound.play(who === 'santa' ? 'hoho' : 'pop');
  }

  function discover(name, delay) {
    const isNew = !found.has(name);
    found.add(name);
    renderHint();
    // o presente cai depois de a última surpresa ser vista e comentada
    if (isNew && found.size === Eggs.names.length) Reward.schedule(delay + 3500);
  }

  function openEgg(name) {
    if (introRunning) return;
    // apanhar o trenó também conta como a surpresa da janela
    if (name === 'window' && catchSled()) {
      clearTimeout(eggLineTimer);
      discover(name, 0);
      return;
    }

    const egg = Eggs.open(name);
    Sound.play(egg.sound);
    // o balão espera um pouco, para não tapar a surpresa
    Bubble.hide();
    clearTimeout(eggLineTimer);
    eggLineTimer = setTimeout(() => say(egg.line, { who: egg.who }), egg.delay);
    discover(name, egg.delay);
  }

  // Clique, toque ou teclado (Enter e espaço) numa personagem ou surpresa.
  function onActivate(element, handler) {
    const activate = () => {
      if (Sound.autoStart()) renderSound();
      handler();
    };
    element.addEventListener('click', activate);
    element.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      activate();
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

  onActivate($('fish'), poke);
  onActivate($('gift'), tapGift);
  $('reward-btn').addEventListener('click', tapGift);
  document.querySelectorAll('[data-slot]').forEach(slot => slot.addEventListener('click', () => {
    if (Sound.autoStart()) renderSound();
    pickSlot(slot.dataset.slot);
  }));
  onActivate($('santa'), () => tapCharacter('santa'));
  onActivate($('sprout'), () => tapCharacter('sprout'));
  onActivate($('octopus'), () => tapCharacter('octopus'));
  onActivate($('tentacles'), () => tapCharacter('octopus'));
  document.querySelectorAll('[data-egg]').forEach(el => onActivate(el, () => openEgg(el.dataset.egg)));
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

  Reward.init({
    say,
    strings: t,
    sound: name => Sound.play(name),
    startSnow,
    stopSnow: () => { if (!finale) stopSnow(); },
    changed: renderHint
  });
  for (let i = 0; i < TOTAL_CLICKS; i++) $('dots').appendChild(document.createElement('span'));
  buildBulbs();
  fillLanguages();
  applyLanguage();
  intro();
})();
