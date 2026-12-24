// Balão de fala: aparece junto de quem está a falar, com a cor e o nome dessa personagem.
(function () {
  'use strict';

  // Pontos em coordenadas do SVG. y: topo da cabeça; mid: meio do corpo; half: meia largura.
  const ANCHORS = {
    fish: { x: 122, y: 168, mid: 290, half: 78 },
    pot: { x: 316, y: 270, mid: 340, half: 74 },
    duck: { x: 122, y: 242, mid: 340, half: 70 },
    lying: { x: 140, y: 296, mid: 368, half: 100 },
    santa: { x: 310, y: 188, mid: 300, half: 72 },
    sprout: { x: 32, y: 362, mid: 394, half: 34 },
    octopus: { x: 316, y: 252, mid: 296, half: 50 },
    finaleFish: { x: 82, y: 214, mid: 320, half: 64 },
    finaleSanta: { x: 212, y: 250, mid: 340, half: 52 },
    window: { x: 302, y: 54, mid: 128, half: 80 }
  };

  const ICONS = { baltazar: '🐟', santa: '🎅', sprout: '🥬', octopus: '🐙', snowman: '⛄' };
  const CHARACTERS = { baltazar: 'fish', santa: 'santa', sprout: 'sprout', octopus: 'octopus' };
  const GAP = 16;

  const $ = id => document.getElementById(id);
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));

  let anchor = ANCHORS.fish;
  let fadeTimer = null;

  function highlight(who) {
    Object.entries(CHARACTERS).forEach(([name, id]) => $(id).classList.toggle('talking', name === who));
  }

  function place() {
    const bubble = $('bubble');
    const matrix = $('scene').getScreenCTM();
    if (!matrix) return;
    const toScreen = (x, y) => ({ x: matrix.a * x + matrix.e, y: matrix.d * y + matrix.f });

    bubble.style.left = bubble.style.top = '0px'; // para medir sem ficar espremido
    const width = bubble.offsetWidth;
    const height = bubble.offsetHeight;
    const viewWidth = document.documentElement.clientWidth;
    const viewHeight = window.innerHeight;
    const maxLeft = viewWidth - width - 8;
    const head = toScreen(anchor.x, anchor.y);
    // o balão não deve tapar os botões de cima (a etiqueta sobressai 14px)
    const bar = document.querySelector('.topbar');
    const safeTop = getComputedStyle(bar).position === 'absolute' ? 6 : bar.getBoundingClientRect().bottom + 16;

    let side = 'above';
    let left = clamp(head.x - width / 2, 8, maxLeft);
    let top = head.y - height - GAP;

    // Sem espaço por cima (ecrã baixo): o balão passa para o lado.
    if (side === 'above' && top < safeTop) {
      const middle = toScreen(anchor.x, anchor.mid);
      const offset = anchor.half * matrix.a + GAP;
      if (middle.x + offset <= maxLeft) {
        side = 'right';
        left = middle.x + offset;
      } else if (middle.x - offset - width >= 8) {
        side = 'left';
        left = middle.x - offset - width;
      }
      top = side === 'above' ? safeTop : clamp(middle.y - height / 2, 16, viewHeight - height - 6);
      bubble.style.setProperty('--tail-y', `${clamp(middle.y - top, 22, height - 22)}px`);
    }

    bubble.dataset.side = side;
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
    bubble.style.setProperty('--tail-x', `${clamp(head.x - left, 24, width - 24)}px`);
  }

  function hide() {
    $('bubble').classList.add('away');
    highlight(null);
  }

  // who: quem fala; at: nome do ponto onde o balão se ancora.
  function show({ who, at, name, line, pop }) {
    const bubble = $('bubble');
    anchor = ANCHORS[at] || ANCHORS.fish;
    bubble.dataset.who = who;
    $('speaker-icon').textContent = ICONS[who] || '';
    $('speaker').textContent = name;
    $('line').textContent = line;
    bubble.classList.remove('away', 'pop');
    highlight(who);
    place();
    if (pop) {
      void bubble.offsetWidth; // reinicia a animação
      bubble.classList.add('pop');
    }
    clearTimeout(fadeTimer);
    // desaparece depois do tempo de leitura, para não tapar o cenário
    fadeTimer = setTimeout(hide, 5500 + line.length * 65);
  }

  window.addEventListener('resize', place);

  window.Bubble = { show, hide, place };
})();
