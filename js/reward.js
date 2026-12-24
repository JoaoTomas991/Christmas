// Prémio das cinco surpresas: um presente gigante e um diploma com votos de Bom Natal.
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAPS_TO_OPEN = 3;
  const WIDTH = 1080;
  const HEIGHT = 1350;
  const SANS = 'ui-rounded, "Segoe UI", system-ui, sans-serif';
  const SCRIPT = '"Segoe Script", "Snell Roundhand", "Dancing Script", cursive';

  let api = null;
  let state = 'none'; // none -> waiting -> opening -> opened
  let taps = 0;
  let dropTimer = null;
  let art = null;
  let blob = null;
  let renderCount = 0;

  const move = (x, y, rotate = 0, scale = 1) => `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;

  function animate(id, transforms, options) {
    const opts = Object.assign({ easing: 'ease-in-out', fill: 'forwards' }, options);
    if (reducedMotion.matches) Object.assign(opts, { duration: 1, delay: 0 });
    return $(id).animate(transforms.map(transform => ({ transform })), opts);
  }

  // ---------- presente ----------

  function drop() {
    if (state !== 'none') return;
    clearTimeout(dropTimer);
    state = 'waiting';
    taps = 0;
    $('gift').classList.add('show');
    animate('gift', [move(0, -520), move(0, 10), move(0, -14), move(0, 0)], { duration: 900 });
    api.say('giftLine');
    api.sound('boing');
    api.changed();
  }

  // Chamado quando se encontra a quinta surpresa.
  function schedule(delay) {
    clearTimeout(dropTimer);
    dropTimer = setTimeout(drop, delay);
  }

  function tap() {
    if (state === 'none') return drop();
    if (state === 'opened') return openDiploma();
    if (state !== 'waiting') return;

    taps++;
    if (taps < TAPS_TO_OPEN) {
      const angle = 6 + taps * 6;
      animate('gift', [move(0, 0), move(0, -10, -angle), move(0, 0, angle), move(0, -6, -angle / 2), move(0, 0)],
        { duration: 600, fill: 'none' });
      api.say(`gift${taps}`);
      api.sound('pop');
      return;
    }

    state = 'opening';
    $('gift-stocking').classList.add('show');
    animate('gift-lid', [move(0, 0), move(30, -150, 35), move(95, -10, 110)], { duration: 800 });
    animate('gift-stocking', [move(0, 60), move(0, -72, -8), move(0, -58)], { duration: 800, delay: 200, fill: 'both' });
    api.say('giftOpen');
    api.sound('fanfare');
    api.startSnow();
    setTimeout(() => {
      state = 'opened';
      api.changed();
      openDiploma();
    }, 3200);
  }

  function hideGift() {
    $('gift').classList.remove('show');
    $('gift-stocking').classList.remove('show');
    [$('gift'), $('gift-lid'), $('gift-stocking')].forEach(el => el.getAnimations().forEach(a => a.cancel()));
  }

  // ---------- diploma ----------

  // Converte uma personagem da cena numa imagem, sem os acessórios escondidos.
  function snapshot(id, viewBox) {
    const [, , width, height] = viewBox.split(' ').map(Number);
    const node = $(id).cloneNode(true);
    node.querySelectorAll('.prop').forEach(el => el.remove());
    [node, ...node.querySelectorAll('[class], [style]')].forEach(el => {
      el.removeAttribute('class');
      el.removeAttribute('style');
    });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width * 2}" height="${height * 2}" font-family="sans-serif">${new XMLSerializer().serializeToString(node)}</svg>`;
    return new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => resolve(null);
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    });
  }

  function loadArt() {
    return Promise.all([snapshot('fish', '-108 -252 216 260'), snapshot('santa', '-92 -236 184 242')]);
  }

  function wrap(ctx, text, maxWidth) {
    const lines = [''];
    text.split(' ').forEach(word => {
      const line = lines[lines.length - 1];
      const attempt = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(attempt).width > maxWidth) lines.push(word);
      else lines[lines.length - 1] = attempt;
    });
    return lines;
  }

  // Escreve uma linha centrada, reduzindo a letra até caber.
  function fitted(ctx, text, x, y, size, maxWidth, font, color) {
    ctx.fillStyle = color;
    ctx.font = font(size);
    const width = ctx.measureText(text).width;
    if (width > maxWidth) ctx.font = font(Math.floor(size * maxWidth / width));
    ctx.fillText(text, x, y);
  }

  function paragraph(ctx, text, y, size, font, color) {
    ctx.fillStyle = color;
    ctx.font = font(size);
    wrap(ctx, text, 860).forEach((line, i) => ctx.fillText(line, WIDTH / 2, y + i * size * 1.35));
  }

  function draw(name) {
    const s = api.strings();
    const canvas = $('diploma-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    ctx.textAlign = 'center';

    ctx.fillStyle = '#b3202a';
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.fillStyle = '#fffaf0';
    ctx.fillRect(36, 36, WIDTH - 72, HEIGHT - 72);
    ctx.strokeStyle = '#d9a520';
    ctx.lineWidth = 6;
    ctx.strokeRect(58, 58, WIDTH - 116, HEIGHT - 116);

    const colors = ['#d62f36', '#d9a520', '#2f8a4c', '#2c7fd0', '#8e44ad'];
    for (let i = 0; i < 17; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.ellipse(110 + i * 54, 100 + (i % 2) * 12, 10, 15, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const bold = size => `800 ${size}px ${SANS}`;
    const plain = size => `500 ${size}px ${SANS}`;
    fitted(ctx, s.dTitle, WIDTH / 2, 250, 120, 900, bold, '#b3202a');
    fitted(ctx, s.dSubtitle, WIDTH / 2, 335, 52, 900, bold, '#1f6b3a');
    fitted(ctx, s.dIntro, WIDTH / 2, 430, 38, 860, plain, '#5a4a3a');
    fitted(ctx, name || s.dNameDefault, WIDTH / 2, 525, 80, 860, bold, '#241a12');
    ctx.fillStyle = '#d9a520';
    ctx.fillRect(180, 552, 720, 4);
    paragraph(ctx, s.dBody, 625, 40, plain, '#241a12');
    paragraph(ctx, s.dWish, 790, 38, size => `italic 600 ${size}px ${SANS}`, '#b3202a');

    const [fish, santa] = art || [];
    if (fish) ctx.drawImage(fish, 130, 925, 270, 325);
    if (santa) ctx.drawImage(santa, 690, 925, 247, 325);
    fitted(ctx, 'Baltazar', 265, 1283, 46, 300, size => `italic ${size}px ${SCRIPT}`, '#241a12');
    fitted(ctx, s.santa, 813, 1283, 46, 330, size => `italic ${size}px ${SCRIPT}`, '#241a12');
    fitted(ctx, '🎄', WIDTH / 2, 1150, 110, 200, plain, '#1f6b3a');

    canvas.setAttribute('aria-label',
      `${s.dTitle} ${s.dSubtitle}. ${s.dIntro} ${name || s.dNameDefault} ${s.dBody} ${s.dWish}`);
  }

  // Guarda já a imagem, para o botão de partilha poder usá-la no próprio toque.
  function render() {
    draw($('diploma-name').value.trim());
    const current = ++renderCount;
    blob = null;
    $('diploma-canvas').toBlob(result => { if (current === renderCount) blob = result; }, 'image/png');
  }

  async function openDiploma() {
    const dialog = $('diploma');
    if (dialog.open) return;
    const s = api.strings();
    $('diploma-label').textContent = s.nameLabel;
    $('diploma-name').placeholder = s.namePlaceholder;
    $('diploma-share').textContent = s.shareDiploma;
    $('diploma-save').textContent = s.saveDiploma;
    $('diploma-close').textContent = s.close;
    dialog.setAttribute('aria-label', s.dSubtitle);
    art = await loadArt();
    render();
    if (!dialog.open) dialog.showModal();
  }

  function save() {
    if (!blob) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'diploma-natal.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  // Menu de partilha com a imagem; onde não existir, descarrega-a.
  async function share() {
    if (!blob) return;
    const s = api.strings();
    const file = new File([blob], 'diploma-natal.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: `${s.dShareText} ${window.Share.pageUrl()}` });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    save();
  }

  function init(options) {
    api = options;
    $('diploma-name').addEventListener('input', render);
    $('diploma-share').addEventListener('click', share);
    $('diploma-save').addEventListener('click', save);
    $('diploma-close').addEventListener('click', () => $('diploma').close());
    $('diploma').addEventListener('close', () => {
      hideGift();
      api.stopSnow();
    });
  }

  window.Reward = { init, schedule, tap, get state() { return state; } };
})();
