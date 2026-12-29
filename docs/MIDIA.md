# Como colocar fotos e vídeos no site

Guia pra quem vai subir a mídia do portfólio (fotos da galeria, fotos do "Who is Marea?", reels, creative ads e vídeos do YouTube).

**Resumo:** você coloca os arquivos nas pastas certas, preenche um único arquivo de texto (`content/media.js`) e abre uma PR. Enquanto um item não for preenchido, o site mostra um bloco de cor no lugar, então dá pra subir aos poucos.

## 1. Onde cada coisa vai

| O quê | Onde fica o arquivo | Onde aparece |
|---|---|---|
| Fotos da galeria | `public/assets/fotografa/` | Página Fotógrafa, janela "my virtual gallery.jpg" |
| Fotos do "Who is Marea?" | `public/assets/home/` | Home, segunda seção |
| Reels e creative ads (vídeo vertical) | `public/videos/` | Página Editora, vitrine escura |
| Live set, videoclipe e curta (vídeo horizontal) | Não tem arquivo: fica no YouTube | Página Editora, seção "na horizontal" |

Tudo que está dentro de `public` vira endereço do site sem o `public`. Exemplo: o arquivo `public/videos/reel-01.mp4` é chamado de `/videos/reel-01.mp4`.

## 2. Nome dos arquivos

- Só letras minúsculas, números e hífen. Sem espaço, acento ou parênteses.
- Certo: `gal-03.webp`, `reel-01.mp4`. Errado: `Foto Final (2).JPG`, `vídeo praia.mp4`.
- Numere com dois dígitos, na ordem em que devem aparecer: `gal-01`, `gal-02`, `gal-03`.

## 3. Fotos da galeria

### Formato e tamanho

| | Foto grande | Miniatura (opcional) |
|---|---|---|
| Nome | `gal-01.webp` | `gal-01-thumb.webp` |
| Formato | WebP (ou JPG) | WebP (ou JPG) |
| Lado maior | 2000 px | 400 px |
| Peso máximo | 400 KB | 40 KB |
| Qualidade ao exportar | 80 | 75 |

- Qualquer proporção funciona: em pé, deitada ou quadrada. A foto aparece inteira, sem corte, sobre o fundo azul da janela.
- Cor em sRGB. Sem marca d'água.
- Se não mandar miniatura, o site usa a foto grande na miniatura. Funciona, só carrega um pouco mais devagar.
- Pra converter e reduzir sem instalar nada: [squoosh.app](https://squoosh.app) (arrasta a foto, escolhe WebP, qualidade 80, redimensiona pra 2000 px).

### Como preencher

No arquivo `content/media.js`, na lista `GALLERY`, cada linha é uma foto, na ordem em que aparece:

```js
export const GALLERY = [
  { src: "/assets/fotografa/gal-01.webp", thumb: "/assets/fotografa/gal-01-thumb.webp", alt: "Retrato de mulher na praia ao pôr do sol", kind: "retrato", ar: 0.8 },
  { src: "/assets/fotografa/gal-02.webp", thumb: null, alt: "Mesa posta de restaurante vista de cima", kind: "paisagem", ar: 1.5 },
  // ...
];
```

- `src`: a foto grande. É o que faz a foto aparecer.
- `thumb`: a miniatura, ou `null`.
- `alt`: uma frase curta descrevendo a foto. É o que o leitor de tela fala e o que o Google lê.
- `kind` e `ar`: só valem enquanto não há foto. Pode deixar como está.
- Pra ter mais fotos, copie uma linha e cole embaixo. Pra ter menos, apague a linha. O contador ("1/8") se ajusta sozinho.

## 4. Fotos do "Who is Marea?"

São quatro fotos com nome e lugar fixos. Não precisa mexer em nenhum arquivo de texto: é só colocar os arquivos com estes nomes exatos em `public/assets/home/`.

| Arquivo | Formato da foto | Tamanho sugerido |
|---|---|---|
| `who-01.jpg` | deitada | 900 × 700 px |
| `who-02.jpg` | deitada | 900 × 700 px |
| `who-03.jpg` | em pé | 900 × 1200 px |
| `who-04.jpg` | deitada | 900 × 700 px |

JPG, qualidade 80, até 200 KB cada. A foto preenche o espaço e pode ser cortada nas bordas, então deixe o assunto no centro.

## 5. Reels e creative ads (vídeo vertical)

### Por que arquivo no projeto, e não YouTube ou Instagram

Os vídeos verticais ficam como arquivo `.mp4` dentro do projeto. Motivos:

- O cartão do site controla o vídeo (toca ao tocar, para os outros, mostra a barra de progresso). Com Shorts do YouTube ou embed do Instagram, entra a interface deles por cima, com logo, botões e sugestão de outros vídeos.
- Não depende de conta em outro serviço e entra na mesma PR das fotos.
- São poucos vídeos e curtos. Com os limites abaixo, os sete somam menos de 60 MB.

Isso só funciona se os vídeos forem **leves**. Vídeo pesado deixa o site lento e o repositório grande pra sempre (o Git guarda todas as versões). Por isso os limites são obrigatórios. Se um dia a quantidade crescer muito (dezenas de vídeos), o caminho é guardar os arquivos fora do repositório (Vercel Blob ou similar) e só trocar o endereço em `content/media.js`; o resto do site não muda.

### Especificação obrigatória

| Item | Valor |
|---|---|
| Arquivo | `.mp4` |
| Vídeo | H.264 (perfil High), 30 quadros por segundo |
| Tamanho | 720 × 1280 px (9:16, em pé) |
| Áudio | AAC, 128 kbps (ou sem áudio; ver nota abaixo) |
| Duração | até 60 segundos |
| Peso | **até 8 MB por vídeo** (ideal: 3 a 6 MB) |
| Extra | "Fast start" / "Otimizado pra web" ligado |

- 720 × 1280 é de propósito. O cartão ocupa no máximo uns 200 px de largura na tela; 1080 × 1920 só deixa o arquivo mais pesado sem ninguém ver a diferença.
- O GitHub recusa qualquer arquivo acima de 100 MB e reclama acima de 50 MB. Nunca chegue perto disso.
- Hoje o vídeo toca **sem som** dentro do cartão (aparece "sem som · toque"). O áudio pode ficar no arquivo, pra quando o som for ligado no site.

### Capa (obrigatória)

Cada vídeo precisa de uma imagem parada, que aparece antes de tocar:

- Mesmo nome do vídeo, com `.webp`: `reel-01.mp4` e `reel-01.webp`.
- 720 × 1280 px, WebP qualidade 80, até 80 KB.
- Escolha um quadro bonito do vídeo, não o primeiro (que costuma ser preto).

### Como exportar

**Pelo CapCut / Premiere / DaVinci:** exporte em 1080 × 1920 normalmente e depois reduza com uma das opções abaixo.

**HandBrake (gratuito, com janela):** abra o vídeo, preset "Web > Creator 720p 30", marque "Web Optimized", em Dimensions confira 720 × 1280, em Video use "Constant Quality 24". Salve como `.mp4`.

**ffmpeg (linha de comando):**

```bash
# vídeo
ffmpeg -i original.mp4 -vf "scale=720:1280:force_original_aspect_ratio=decrease,pad=720:1280:(ow-iw)/2:(oh-ih)/2,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 24 -preset slow \
  -c:a aac -b:a 128k -movflags +faststart reel-01.mp4

# capa, tirada do segundo 2 do vídeo
ffmpeg -ss 2 -i reel-01.mp4 -frames:v 1 -c:v libwebp -quality 80 reel-01.webp
```

Se passar de 8 MB, aumente o `-crf` (26 ou 28) e exporte de novo. Número maior = arquivo menor.

### Como preencher

Em `content/media.js`, listas `REELS` e `ADS`:

```js
export const REELS = [
  { title: "Campanha de verão", src: "/videos/reel-01.mp4", poster: "/videos/reel-01.webp", a: "#6a4a7c" },
  { title: "Reel 02", src: null, poster: null, a: "#3a5a7c" },
  // ...
];
```

- `title`: o nome que aparece no cartão. Curto, até umas 20 letras.
- `src` e `poster`: vídeo e capa. Se um dos dois faltar, deixe os dois como `null`.
- `a`: cor do cartão enquanto não há vídeo. Não precisa mexer.
- Pode adicionar ou tirar linhas. O texto "3 vídeos · arraste" se ajusta sozinho.
- Nomes sugeridos: `reel-01`, `reel-02`... e `ad-01`, `ad-02`...

## 6. Vídeos horizontais (YouTube)

Live set, videoclipe e curta-metragem ficam no YouTube e o site só embute. Não entra arquivo de vídeo no projeto.

1. Suba o vídeo no canal. Visibilidade **Público** ou **Não listado** (privado não toca no site).
2. Nas configurações do vídeo, deixe "Permitir incorporação" ligado.
3. Pegue o código do vídeo: em `https://www.youtube.com/watch?v=AbCdEfGhIjK`, o código é `AbCdEfGhIjK` (o que vem depois de `v=`). Em link curto `https://youtu.be/AbCdEfGhIjK`, é o que vem depois da barra.
4. Em `content/media.js`, preencha:

```js
export const VIDEOCLIPE = { id: "AbCdEfGhIjK", name: "Nome real do videoclipe", note: null, a: "#3d5a80", b: "#98c1d9" };
```

- `id`: só o código, nunca o link inteiro.
- `name`: o título que aparece embaixo.
- `note`: troque `EXEMPLO` por `null` quando o título for o real (some a linha "título de exemplo").
- A capa vem sozinha do YouTube. Capriche na miniatura lá, porque é ela que aparece no site.
- `LIVE_SETS` aceita mais de dois vídeos: copie uma linha e cole embaixo.

## 7. Passo a passo da PR

1. Crie uma branch a partir da `main`, com um nome que diga o que entra. Ex.: `midia/galeria-fotos` ou `midia/reels`.
2. Coloque os arquivos nas pastas do item 1.
3. Preencha `content/media.js`.
4. Confira no computador (se tiver o projeto rodando): `npm install` uma vez, depois `npm run dev` e abra `http://localhost:3000`.
5. Abra a PR pra `main` dizendo o que entrou. A Vercel gera sozinha um link de prévia na própria PR: abra no celular e no computador antes de pedir a revisão.
6. Prefira PRs pequenas (só galeria, depois só reels). Fica mais fácil conferir e, se algo der errado, voltar.

Pelo site do GitHub também funciona, sem instalar nada: entre na pasta, "Add file > Upload files", escolha "Create a new branch" e abra a PR. O limite por arquivo pelo navegador é 25 MB, o que não é problema com os tamanhos deste guia.

## 8. Conferência antes de pedir revisão

- [ ] Nomes sem espaço, acento ou maiúscula.
- [ ] Fotos da galeria até 400 KB; miniaturas até 40 KB.
- [ ] Vídeos em 720 × 1280, até 60 s e até 8 MB, cada um com a sua capa.
- [ ] Todo caminho em `content/media.js` começa com `/` e bate letra por letra com o nome do arquivo (o servidor diferencia `Reel-01.mp4` de `reel-01.mp4`).
- [ ] Cada foto tem `alt` preenchido.
- [ ] Vídeos do YouTube públicos ou não listados, com incorporação permitida.
- [ ] Abri o link de prévia no celular: fotos aparecem, vídeos tocam, nada ficou cortado.
- [ ] Tenho direito de uso de tudo que subi (imagem de cliente com autorização, música liberada).

## 9. O que não fazer

- Não subir o arquivo original da câmera ou a exportação em 4K "pra garantir qualidade".
- Não trocar um vídeo várias vezes na mesma PR: cada versão fica guardada no histórico e pesa. Feche o corte antes de subir.
- Não apagar nem renomear as outras imagens de `public/assets` (cartela, bula, prato, talheres). O site depende delas.
- Não editar outros arquivos além de `content/media.js`. Se precisar mudar texto ou layout, peça.
