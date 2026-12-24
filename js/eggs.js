// Surpresas escondidas no cenário. Cada uma mostra algo de Natal e devolve quem comenta.
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const running = {};

  const move = (x, y, rotate = 0, scale = 1) => `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;

  const EGGS = {
    // lua: estrela cadente e os Três Reis Magos
    moon: {
      line: 'kingsLine', who: 'baltazar', sound: 'jingle', delay: 2800, duration: 6500, props: ['comet', 'kings'],
      play: animate => {
        animate('comet', [move(150, 4), move(-60, 74)], { duration: 1600, fill: 'both' });
        animate('kings', [move(145, 0), move(-130, 0)], { duration: 6500, easing: 'linear', fill: 'both' });
      }
    },
    // janela: um boneco de neve espreita
    window: {
      line: 'snowmanLine', who: 'snowman', sound: 'pop', delay: 800, duration: 7000, props: ['snowman'],
      play: animate => {
        animate('snowman', [move(0, 90), move(0, -6), move(0, 0)], { duration: 700, fill: 'both' });
        animate('snowman-arm', ['rotate(0deg)', 'rotate(-28deg)', 'rotate(10deg)', 'rotate(-28deg)', 'rotate(0deg)'],
          { duration: 1200, delay: 700, iterations: 3 });
      }
    },
    // luzes: caem dois sinos e as lâmpadas enlouquecem
    lights: {
      line: 'lightsLine', who: 'baltazar', sound: 'bells', delay: 1800, duration: 5000, props: ['jingle-bells'],
      party: true,
      play: animate => {
        animate('jingle-bells', [move(0, -90), move(0, 8), move(0, 0)], { duration: 600, fill: 'both' });
        animate('bell-a', ['rotate(20deg)', 'rotate(-20deg)'], { duration: 260, iterations: 18, direction: 'alternate' });
        animate('bell-b', ['rotate(-20deg)', 'rotate(20deg)'], { duration: 260, iterations: 18, direction: 'alternate' });
      }
    },
    // meia: saem uma bengala doce e um presente
    stocking: {
      line: 'stockingLine', who: 'baltazar', sound: 'pop', delay: 1800, duration: 5500, props: ['goodies'],
      play: animate => {
        animate('stocking', ['rotate(0deg)', 'rotate(14deg)', 'rotate(-12deg)', 'rotate(8deg)', 'rotate(0deg)'],
          { duration: 700 });
        animate('goodies', [move(0, 34, 0, .4), move(0, -10, 0, 1.15), move(0, 0)], { duration: 600, fill: 'both' });
      }
    },
    // toalha: aparece o bolo-rei
    table: {
      line: 'cakeLine', who: 'baltazar', sound: 'tada', delay: 900, duration: 6500, props: ['cake'],
      play: animate => {
        animate('cake', [move(0, 60, -40, .2), move(0, -10, 8, 1.2), move(0, 0)], { duration: 700, fill: 'both' });
      }
    }
  };

  function stop(name) {
    const state = running[name];
    if (!state) return;
    clearTimeout(state.timer);
    state.animations.forEach(a => a.cancel());
    EGGS[name].props.forEach(id => $(id).classList.remove('show'));
    if (EGGS[name].party) $('lights').classList.remove('party');
    delete running[name];
  }

  // Devolve { line, who, sound, delay } da surpresa aberta.
  function open(name) {
    const egg = EGGS[name];
    stop(name);
    // a lua e a janela partilham o mesmo espaço
    if (name === 'moon') stop('window');
    if (name === 'window') stop('moon');
    const animations = [];
    const animate = (id, transforms, options) => {
      const opts = Object.assign({ easing: 'ease-in-out' }, options);
      let list = transforms;
      if (reducedMotion.matches) {
        // sem movimento: mostra apenas o estado final (os reis ficam a meio da janela)
        const still = id === 'kings' ? move(10, 0) : transforms[transforms.length - 1];
        list = [still, still];
        Object.assign(opts, { duration: 1, delay: 0, iterations: 1, fill: 'both' });
      }
      animations.push($(id).animate(list.map(transform => ({ transform })), opts));
    };

    egg.props.forEach(id => $(id).classList.add('show'));
    if (egg.party) $('lights').classList.add('party');
    egg.play(animate);
    running[name] = { animations, timer: setTimeout(() => stop(name), egg.duration) };
    return { line: egg.line, who: egg.who, sound: egg.sound, delay: egg.delay };
  }

  window.Eggs = { open, names: Object.keys(EGGS) };
})();
