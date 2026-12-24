# Christmas 🎄🐟

**Baltazar, o bacalhau fugitivo**, salta da panela da consoada para te desejar um Feliz Natal,
no idioma do teu browser.

**Ver o site:** <https://joaotomas991.github.io/Christmas/>

Toca no Baltazar (há um segredo) e nos objetos que piscam (há surpresas).

## O que tem

- Português (PT e BR), inglês, espanhol, francês, italiano e alemão; nos outros idiomas, inglês.
- Animações em SVG e sons gerados no browser, com botão para silenciar.
- Botão de partilha e um diploma para quem encontrar tudo.
- HTML, CSS e JavaScript, sem dependências nem build.

## Ver localmente

Abre o `index.html` no browser. Para testar um idioma: `index.html?lang=de`.

## Estrutura

```
index.html        cena em SVG, painel e janela do diploma
css/style.css     cenário, animações e adaptação a vários ecrãs
js/i18n.js        textos por idioma e deteção
js/scene.js       abertura, cliques, segredo e painel
js/bubble.js      balões de fala
js/eggs.js        as surpresas do cenário
js/reward.js      presente e diploma
js/sound.js       efeitos sonoros
js/share.js       partilha e cópia do link
assets/og.png     imagem de pré-visualização do link
PLANO.md          guião e decisões (contém spoilers)
```

## Alterar e publicar

O GitHub Pages publica o que está no `main`: cada alteração que lá chega fica online passados
um ou dois minutos.

- **Textos:** `js/i18n.js`.
- **Novo idioma:** acrescentar um bloco em `js/i18n.js` com as mesmas chaves dos outros.
- **Outro endereço:** atualizar `og:image` no `index.html`.
