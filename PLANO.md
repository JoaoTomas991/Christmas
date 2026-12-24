# Baltazar, o bacalhau fugitivo 🐟🎅: guião e decisões

## Ideia

Na noite da consoada, o Baltazar é um bacalhau com gorro de Pai Natal que salta da panela
para não ser o jantar. Aproveita a fuga para desejar Bom Natal ao visitante, na língua do
browser. É uma mascote original, desenhada de raiz para este projeto.

## Decisões

| Tema | Escolha |
|---|---|
| Mascote | Bacalhau fugitivo |
| Interação | Cliques/toques com surpresas e um segredo final |
| Extras | Partilhar, sons, trocar idioma |
| Publicação | GitHub Pages |
| Tecnologia | HTML, CSS, SVG e JavaScript, sem frameworks nem build |

## Guião

**Abertura (cerca de 4 s):** mesa de consoada com neve à janela e uma panela a ferver. A tampa
treme, o Baltazar espreita, olha para os dois lados, salta cá para fora e levanta uma placa:
**"Feliz Natal!"**

**Em espera:** pisca os olhos, abana a cauda, limpa o suor e olha desconfiado para a panela.

**A cada clique, por ordem:**

1. Espirra e o gorro voa.
2. Esconde-se atrás de uma batata demasiado pequena.
3. Disfarça-se de árvore de Natal.
4. Escorrega num fio de azeite.
5. Faz-se de morto ("sou só decoração").
6. Uma couve-de-bruxelas queixa-se de que ninguém clica nela.

**7.º clique:** o Pai Natal chega esfomeado, de garfo na mão, e o Baltazar finge ser o saco das
prendas. Entre cliques, o trenó passa na janela e pode ser apanhado.

**Segredo (8.º clique):** o Baltazar negoceia a sua liberdade: "Este ano come-se polvo!"
Um polvo indignado aparece, o Pai Natal junta-se à dança, a neve cai dentro da sala e toda a mesa dança. Depois há um botão
para recomeçar.

## Balões e surpresas

Cada balão aparece junto de quem fala, com a cor e o nome da personagem, e desaparece depois do
tempo de leitura. Só as personagens avançam a história. No cenário há cinco surpresas: a lua
(Reis Magos), a janela (boneco de neve), as luzes (sinos), a meia (bengala doce e presente) e a
toalha (bolo-rei).

Quem encontrar as cinco recebe um presente gigante, que abre ao terceiro toque: lá dentro está a
meia que faltava e um diploma de bom comportamento com os votos de Bom Natal. O diploma é
desenhado no próprio browser (o nome não sai do aparelho) e pode ser guardado ou partilhado.

## Interface

Círculos amarelos a piscar mostram onde se pode tocar. O painel de baixo tem o avanço da história
e cinco quadrados, um por surpresa: tocar num quadrado por encontrar realça o objeto na sala.

## Idiomas

- Português (PT e BR), inglês, espanhol, francês, italiano e alemão.
- Ordem de escolha: `?lang=` no endereço, escolha guardada no seletor, `navigator.languages`
  e, por fim, inglês.
- As piadas são adaptadas a cada língua em vez de traduzidas à letra.
- O atributo `lang` e o título da página mudam com o idioma.

## Extras

- **Sons:** gerados com a Web Audio API (sem ficheiros nem licenças). Vêm ligados e ouvem-se a partir do
  primeiro toque na página (os browsers não deixam antes); quem silenciar fica em silêncio.
- **Partilhar:** menu de partilha do telemóvel (`navigator.share`). Onde não existir, copia o
  link. O link não fixa o idioma, para cada pessoa ver a página na sua língua.
- **Trocar idioma:** seletor discreto no canto, com a escolha guardada no browser.

## Estrutura

A lista de ficheiros está no `README.md`. Os scripts são clássicos (sem módulos), para o
`index.html` abrir também diretamente do disco.

## Estado em 24/12/2026

Publicado no GitHub Pages a partir do `main`: <https://joaotomas991.github.io/Christmas/>.
O repositório é público.

Testado com Playwright no Chromium, incluindo emulação de vários telemóveis. Não há testes
automáticos no repositório e o Safari (iPhone) não foi testado.

## Limite conhecido

A pré-visualização do link (WhatsApp, etc.) não segue o idioma do browser, porque quem a gera
não executa JavaScript. Terá um texto fixo: "Feliz Natal · Merry Christmas".
