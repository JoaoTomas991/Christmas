// Textos por idioma. As piadas são adaptadas a cada língua, não traduzidas à letra.
(function () {
  'use strict';

  const STRINGS = {
    'pt-PT': {
      name: 'Português',
      title: 'Feliz Natal! 🎄',
      sign: 'Feliz Natal!',
      intro: 'Psst… alguém está a ver?',
      hello: 'Fugi da panela! Feliz Natal! Só não digas a ninguém que me viste.',
      reactions: [
        'Atchim! Desculpa. Estive 48 horas de molho e apanhei uma constipação.',
        'Chiu! Esta batata a murro esconde-me lindamente.',
        'Eu? Sou o pinheiro. Sempre fui o pinheiro.',
        'Quem é que entornou o azeiteeee?!',
        'Não estou vivo. Sou só uma decoração muito salgada.',
        'E eu? Há três Natais no prato e ninguém me liga nenhuma!'
      ],
      secret: 'Negócio fechado: este ano a consoada é POLVO!',
      reply: 'Desculpa?! Eu só vim trazer as prendas!',
      santa: 'Pai Natal',
      santaSeen: 'Ho ho… tu não me viste!',
      santaHungry: 'Ho ho ho! Que fome… Cheira-me a bacalhau!',
      sack: 'PRENDAS',
      sackLine: 'Bacalhau? Aqui? Eu sou o saco das prendas!',
      santaJoin: 'Ho ho ho! Por mim, desde que haja rabanadas…',
      sprout: 'Couve-de-bruxelas',
      octopus: 'Polvo',
      hint: 'Toca no bacalhau',
      hintSecret: 'Há um segredo…',
      hintDone: 'Segredo descoberto! 🎉',
      again: 'Ver outra vez',
      share: 'Partilhar',
      shareText: 'Há um bacalhau que te quer desejar um Feliz Natal 🎄🐟',
      copied: 'Link copiado!',
      copyFail: 'Copia este link:',
      soundOn: 'Ligar som',
      soundOff: 'Desligar som',
      language: 'Idioma'
    },
    'pt-BR': {
      name: 'Português (BR)',
      title: 'Feliz Natal! 🎄',
      sign: 'Feliz Natal!',
      intro: 'Psiu… tem alguém olhando?',
      hello: 'Fugi da panela! Feliz Natal! Você nunca me viu, tá?',
      reactions: [
        'Atchim! Foi mal. Fiquei 48 horas de molho e peguei um resfriado.',
        'Shhh! Essa batata me esconde direitinho.',
        'Eu? Sou a árvore. Sempre fui a árvore.',
        'Quem derramou o azeiteeee?!',
        'Não tô vivo. Sou só um enfeite bem salgado.',
        'E eu? Três Natais no prato e ninguém me quer. Pior que uva-passa!'
      ],
      secret: 'Fechado: esse ano a ceia vai ser POLVO!',
      reply: 'Oi?! Eu só vim perguntar se é pavê ou pra comer!',
      santa: 'Papai Noel',
      santaSeen: 'Ho ho… você não me viu!',
      santaHungry: 'Ho ho ho! Que fome… Tô sentindo cheiro de bacalhau!',
      sack: 'PRESENTES',
      sackLine: 'Bacalhau? Aqui? Eu sou o saco de presentes!',
      santaJoin: 'Ho ho ho! Tendo rabanada, tá ótimo!',
      sprout: 'Couve-de-bruxelas',
      octopus: 'Polvo',
      hint: 'Toque no bacalhau',
      hintSecret: 'Tem um segredo…',
      hintDone: 'Segredo descoberto! 🎉',
      again: 'Ver de novo',
      share: 'Compartilhar',
      shareText: 'Tem um bacalhau querendo te desejar um Feliz Natal 🎄🐟',
      copied: 'Link copiado!',
      copyFail: 'Copie este link:',
      soundOn: 'Ligar som',
      soundOff: 'Desligar som',
      language: 'Idioma'
    },
    en: {
      name: 'English',
      title: 'Merry Christmas! 🎄',
      sign: 'Merry Christmas!',
      intro: 'Psst… is anyone looking?',
      hello: 'I escaped the pot! Merry Christmas! You never saw me.',
      reactions: [
        'Achoo! Sorry. Two days soaking in water and I caught a cold.',
        'Shh! This potato hides me perfectly.',
        'Me? I’m the Christmas tree. Always have been.',
        'Who spilled the olive oiiiil?!',
        'I’m not alive. Just a very salty decoration.',
        'What about me? Three Christmases on the plate and nobody picks me!'
      ],
      secret: 'It’s a deal: this year dinner is OCTOPUS!',
      reply: 'Excuse me?! I only came to drop off the presents!',
      santa: 'Santa',
      santaSeen: 'Ho ho… you didn’t see me!',
      santaHungry: 'Ho ho ho! I’m starving… Do I smell codfish?',
      sack: 'GIFTS',
      sackLine: 'Codfish? Here? I’m just the sack of presents!',
      santaJoin: 'Ho ho ho! As long as there are cookies, I’m happy!',
      sprout: 'Brussels sprout',
      octopus: 'Octopus',
      hint: 'Tap the fish',
      hintSecret: 'There’s a secret…',
      hintDone: 'Secret found! 🎉',
      again: 'Watch again',
      share: 'Share',
      shareText: 'A runaway codfish wants to wish you a Merry Christmas 🎄🐟',
      copied: 'Link copied!',
      copyFail: 'Copy this link:',
      soundOn: 'Turn sound on',
      soundOff: 'Turn sound off',
      language: 'Language'
    },
    es: {
      name: 'Español',
      title: '¡Feliz Navidad! 🎄',
      sign: '¡Feliz Navidad!',
      intro: 'Psst… ¿hay alguien mirando?',
      hello: '¡Me he escapado de la olla! ¡Feliz Navidad! Tú no me has visto.',
      reactions: [
        '¡Achís! Perdón. Dos días en remojo y he pillado un resfriado.',
        '¡Chsss! Esta patata me tapa perfectamente.',
        '¿Yo? Soy el árbol de Navidad. De toda la vida.',
        '¡¿Quién ha tirado el aceiteee?!',
        'No estoy vivo. Soy un adorno muy salado.',
        '¿Y yo? ¡Tres Navidades en el plato y nadie me elige!'
      ],
      secret: 'Trato hecho: ¡este año se cena PULPO!',
      reply: '¡¿Perdona?! ¡Yo solo venía a traer los regalos!',
      santa: 'Papá Noel',
      santaSeen: '¡Jo, jo… tú no me has visto!',
      santaHungry: '¡Jo, jo, jo! Qué hambre… ¡Aquí huele a bacalao!',
      sack: 'REGALOS',
      sackLine: '¿Bacalao? ¿Aquí? ¡Yo soy el saco de los regalos!',
      santaJoin: '¡Jo, jo, jo! Mientras haya turrón, ¡todo bien!',
      sprout: 'Col de Bruselas',
      octopus: 'Pulpo',
      hint: 'Toca el bacalao',
      hintSecret: 'Hay un secreto…',
      hintDone: '¡Secreto descubierto! 🎉',
      again: 'Ver otra vez',
      share: 'Compartir',
      shareText: 'Un bacalao fugitivo quiere desearte Feliz Navidad 🎄🐟',
      copied: '¡Enlace copiado!',
      copyFail: 'Copia este enlace:',
      soundOn: 'Activar sonido',
      soundOff: 'Silenciar',
      language: 'Idioma'
    },
    fr: {
      name: 'Français',
      title: 'Joyeux Noël ! 🎄',
      sign: 'Joyeux Noël !',
      intro: 'Psst… quelqu’un regarde ?',
      hello: 'Je me suis échappé de la marmite ! Joyeux Noël ! Tu ne m’as pas vu.',
      reactions: [
        'Atchoum ! Pardon. Deux jours à tremper et j’ai pris froid.',
        'Chut ! Cette patate me cache parfaitement.',
        'Moi ? Je suis le sapin. Depuis toujours.',
        'Qui a renversé l’huile d’oliiive ?!',
        'Je ne suis pas vivant. Juste une déco très salée.',
        'Et moi ? Trois Noëls dans l’assiette et personne ne me choisit !'
      ],
      secret: 'Marché conclu : cette année, on mange du POULPE !',
      reply: 'Pardon ?! Je venais juste déposer les cadeaux !',
      santa: 'Père Noël',
      santaSeen: 'Ho ho… tu ne m’as pas vu !',
      santaHungry: 'Ho ho ho ! J’ai une de ces faims… Ça sent la morue !',
      sack: 'CADEAUX',
      sackLine: 'De la morue ? Ici ? Je suis le sac à cadeaux !',
      santaJoin: 'Ho ho ho ! Tant qu’il y a de la bûche, tout va bien !',
      sprout: 'Chou de Bruxelles',
      octopus: 'Poulpe',
      hint: 'Touche la morue',
      hintSecret: 'Il y a un secret…',
      hintDone: 'Secret découvert ! 🎉',
      again: 'Revoir',
      share: 'Partager',
      shareText: 'Une morue en cavale veut te souhaiter un joyeux Noël 🎄🐟',
      copied: 'Lien copié !',
      copyFail: 'Copie ce lien :',
      soundOn: 'Activer le son',
      soundOff: 'Couper le son',
      language: 'Langue'
    },
    it: {
      name: 'Italiano',
      title: 'Buon Natale! 🎄',
      sign: 'Buon Natale!',
      intro: 'Psst… c’è qualcuno che guarda?',
      hello: 'Sono scappato dalla pentola! Buon Natale! Tu non mi hai visto.',
      reactions: [
        'Etciù! Scusa. Due giorni in ammollo e mi sono raffreddato.',
        'Sst! Questa patata mi nasconde benissimo.',
        'Io? Sono l’albero di Natale. Da sempre.',
        'Chi ha rovesciato l’oliooo?!',
        'Non sono vivo. Sono solo un addobbo molto salato.',
        'E io? Tre Natali nel piatto e nessuno mi sceglie!'
      ],
      secret: 'Affare fatto: quest’anno si mangia il POLPO!',
      reply: 'Prego?! Io ero venuto solo a portare i regali!',
      santa: 'Babbo Natale',
      santaSeen: 'Oh oh… tu non mi hai visto!',
      santaHungry: 'Oh oh oh! Che fame… Sento odore di baccalà!',
      sack: 'REGALI',
      sackLine: 'Baccalà? Qui? Io sono il sacco dei regali!',
      santaJoin: 'Oh oh oh! Basta che ci sia il panettone!',
      sprout: 'Cavoletto di Bruxelles',
      octopus: 'Polpo',
      hint: 'Tocca il baccalà',
      hintSecret: 'C’è un segreto…',
      hintDone: 'Segreto scoperto! 🎉',
      again: 'Guarda di nuovo',
      share: 'Condividi',
      shareText: 'Un baccalà in fuga vuole augurarti Buon Natale 🎄🐟',
      copied: 'Link copiato!',
      copyFail: 'Copia questo link:',
      soundOn: 'Attiva audio',
      soundOff: 'Disattiva audio',
      language: 'Lingua'
    },
    de: {
      name: 'Deutsch',
      title: 'Frohe Weihnachten! 🎄',
      sign: 'Frohe Weihnachten!',
      intro: 'Psst… schaut jemand?',
      hello: 'Ich bin dem Topf entkommen! Frohe Weihnachten! Du hast mich nie gesehen.',
      reactions: [
        'Hatschi! Tschuldigung. Zwei Tage gewässert und jetzt erkältet.',
        'Psst! Diese Kartoffel versteckt mich perfekt.',
        'Ich? Ich bin der Tannenbaum. Schon immer.',
        'Wer hat das Olivenöl verschüttet?!',
        'Ich lebe nicht. Ich bin nur sehr salzige Deko.',
        'Und ich? Drei Weihnachten auf dem Teller und keiner will mich!'
      ],
      secret: 'Abgemacht: Dieses Jahr gibt’s OKTOPUS!',
      reply: 'Wie bitte?! Ich wollte nur die Geschenke bringen!',
      santa: 'Weihnachtsmann',
      santaSeen: 'Ho ho… du hast mich nicht gesehen!',
      santaHungry: 'Ho ho ho! Hab ich Hunger… Riecht das nach Stockfisch?',
      sack: 'GESCHENKE',
      sackLine: 'Stockfisch? Hier? Ich bin der Geschenkesack!',
      santaJoin: 'Ho ho ho! Hauptsache, es gibt Plätzchen!',
      sprout: 'Rosenkohl',
      octopus: 'Oktopus',
      hint: 'Tipp den Fisch an',
      hintSecret: 'Es gibt ein Geheimnis…',
      hintDone: 'Geheimnis gelüftet! 🎉',
      again: 'Nochmal ansehen',
      share: 'Teilen',
      shareText: 'Ein entlaufener Stockfisch wünscht dir frohe Weihnachten 🎄🐟',
      copied: 'Link kopiert!',
      copyFail: 'Kopiere diesen Link:',
      soundOn: 'Ton an',
      soundOff: 'Ton aus',
      language: 'Sprache'
    }
  };

  const STORAGE_KEY = 'baltazar-lang';

  // "pt-br" -> "pt-BR", "pt" ou "pt-AO" -> "pt-PT", "en-GB" -> "en". Devolve null se não houver.
  function match(tag) {
    if (!tag) return null;
    const lower = String(tag).toLowerCase().replace('_', '-');
    const base = lower.split('-')[0];
    if (base === 'pt') return lower === 'pt-br' ? 'pt-BR' : 'pt-PT';
    return Object.prototype.hasOwnProperty.call(STRINGS, base) ? base : null;
  }

  function stored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* modo privado */ }
  }

  // Ordem: ?lang= > escolha guardada > idiomas do browser > inglês.
  function detect() {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    const fromBrowser = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    const candidates = [fromUrl, stored(), ...fromBrowser];
    for (const tag of candidates) {
      const found = match(tag);
      if (found) return found;
    }
    return 'en';
  }

  window.I18N = { STRINGS, detect, remember };
})();
