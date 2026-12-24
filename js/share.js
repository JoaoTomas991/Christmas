// Partilha nativa quando existe; caso contrário copia o link.
(function () {
  'use strict';

  // Sem parâmetros, para cada pessoa ver a página no seu próprio idioma.
  function pageUrl() {
    return location.href.split(/[?#]/)[0];
  }

  // Devolve 'shared', 'cancelled', 'copied' ou 'failed'.
  async function share({ title, text }) {
    const url = pageUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return 'shared';
      } catch (e) {
        if (e && e.name === 'AbortError') return 'cancelled';
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      return 'copied';
    } catch (e) {
      return 'failed';
    }
  }

  window.Share = { share, pageUrl };
})();
