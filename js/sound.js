// Efeitos sonoros gerados com a Web Audio API. Vêm ligados de origem.
(function () {
  'use strict';

  let ctx = null;
  let enabled = false;
  let unlocked = false; // o browser já deixa tocar?

  function tone(freq, start, duration, { type = 'triangle', gain = 0.15, to } = {}) {
    const t = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t + duration);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  function noise(start, duration, gain) {
    const t = ctx.currentTime + start;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const src = ctx.createBufferSource();
    const amp = ctx.createGain();
    src.buffer = buffer;
    amp.gain.value = gain;
    src.connect(amp).connect(ctx.destination);
    src.start(t);
  }

  // notas: [frequência, início, duração]
  function melody(notes, options) {
    notes.forEach(([f, s, d]) => tone(f, s, d, options));
  }

  const E = 659.25, G = 783.99, C = 523.25, D = 587.33;

  const effects = {
    // "Jingle Bells" (domínio público)
    jingle: () => melody([
      [E, 0, .18], [E, .2, .18], [E, .4, .36],
      [E, .82, .18], [E, 1.02, .18], [E, 1.22, .36],
      [E, 1.64, .18], [G, 1.84, .18], [C, 2.04, .26], [D, 2.34, .1], [E, 2.46, .6]
    ]),
    blub: () => [0, .18, .36].forEach(s => tone(180, s, .12, { type: 'sine', to: 420 })),
    boing: () => tone(180, 0, .45, { type: 'sine', to: 700, gain: .2 }),
    sneeze: () => { tone(400, 0, .35, { type: 'sawtooth', to: 800, gain: .06 }); noise(.4, .35, .4); },
    pop: () => tone(520, 0, .12, { type: 'square', to: 1040, gain: .07 }),
    tada: () => melody([[C, 0, .15], [E, .14, .15], [G, .28, .15], [1046.5, .42, .5]]),
    slide: () => { tone(1200, 0, .9, { type: 'sine', to: 250 }); tone(250, .9, .7, { type: 'sine', to: 900 }); },
    sad: () => melody([[392, 0, .3], [370, .32, .3], [349, .64, .3], [330, .96, .8]], { type: 'sawtooth', gain: .06 }),
    hoho: () => [0, .28, .56].forEach(s => tone(190, s, .22, { type: 'sawtooth', to: 130, gain: .12 })),
    bells: () => [0, .16, .32, .48, .64, .8].forEach(s => { tone(2093, s, .09, { gain: .04 }); tone(2637, s + .03, .09, { gain: .03 }); }),
    fanfare: () => {
      melody([[C, 0, .2], [C, .22, .12], [C, .36, .2], [G, .6, .4], [E, 1.05, .2], [G, 1.3, .7]], { type: 'square', gain: .07 });
      effects.jingle();
    }
  };

  // Quem silencia o site continua em silêncio nas visitas seguintes.
  const STORAGE_KEY = 'baltazar-sound';

  function muted() {
    try { return localStorage.getItem(STORAGE_KEY) === 'off'; } catch (e) { return false; }
  }

  function remember(on) {
    try { localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off'); } catch (e) { /* modo privado */ }
  }

  // Cria o contexto de áudio (ou retoma-o). Devolve false se o browser não tiver Web Audio.
  function start() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;
    ctx = ctx || new AudioContext();
    ctx.resume().then(() => { unlocked = true; }).catch(() => {});
    return true;
  }

  function set(on) {
    enabled = on && start();
    if (!enabled && ctx) ctx.suspend();
    return enabled;
  }

  // Os browsers só deixam tocar som depois de um toque ou tecla em qualquer sítio da página.
  const loadedAt = Date.now();
  const GESTURES = ['click', 'touchend', 'keydown'];

  function unlock(event) {
    const target = event.target.closest ? event.target : document.body;
    if (!enabled || target.closest('#sound-btn')) return;
    GESTURES.forEach(type => document.removeEventListener(type, unlock, true));
    const wasSilent = !unlocked;
    start();
    unlocked = true;
    // a música de boas-vindas que não pôde tocar à chegada
    const onScene = target.closest('.hit, .egg, .slot, .reward-btn');
    if (wasSilent && !onScene && Date.now() - loadedAt > 4000) window.Sound.play('jingle');
  }

  GESTURES.forEach(type => document.addEventListener(type, unlock, true));

  // Ligado por defeito; só fica desligado para quem o silenciou antes.
  if (!muted()) set(true);

  window.Sound = {
    get enabled() { return enabled; },

    // Botão de som.
    toggle() {
      // ainda nada se ouviu: quem toca no botão quer ouvir, não silenciar
      if (enabled && !unlocked) {
        start();
        unlocked = true;
        return true;
      }
      remember(!enabled);
      return set(!enabled);
    },

    play(name) {
      // antes do primeiro toque nada é agendado, para não tocar tudo de uma vez depois
      if (!enabled || !unlocked || !effects[name] || document.hidden) return;
      // o telemóvel suspende o áudio ao mudar de aplicação ou bloquear o ecrã
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      effects[name]();
    }
  };
})();
