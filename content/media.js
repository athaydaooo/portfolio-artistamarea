/* ================================================================
   MÍDIA DO SITE — único arquivo a editar pra colocar fotos e vídeos.
   Passo a passo, tamanhos e formatos: docs/MIDIA.md

   Regra geral: enquanto um campo estiver `null`, o site mostra um bloco de cor no lugar.
   Caminhos começam com "/" e apontam pra dentro da pasta `public`.
   Ex.: o arquivo public/assets/fotografa/gal-01.webp vira "/assets/fotografa/gal-01.webp".
   ================================================================ */

/* ---------- Fotógrafa · galeria ("my virtual gallery.jpg") ----------
   src   = foto grande (obrigatório pra foto aparecer)
   thumb = miniatura (opcional; sem ela, a miniatura usa a foto grande)
   alt   = descrição curta da foto, pra quem usa leitor de tela
   kind / ar = só valem enquanto não há foto: nome e proporção (largura ÷ altura) do bloco de cor
   Pode ter mais ou menos de 8 fotos: é só adicionar ou tirar linhas. */
export const GALLERY = [
  { src: null, thumb: null, alt: "", kind: "retrato", ar: 0.8 },
  { src: null, thumb: null, alt: "", kind: "retrato", ar: 0.8 },
  { src: null, thumb: null, alt: "", kind: "paisagem", ar: 1.5 },
  { src: null, thumb: null, alt: "", kind: "retrato", ar: 0.8 },
  { src: null, thumb: null, alt: "", kind: "quadrada", ar: 1 },
  { src: null, thumb: null, alt: "", kind: "paisagem", ar: 1.5 },
  { src: null, thumb: null, alt: "", kind: "retrato", ar: 0.67 },
  { src: null, thumb: null, alt: "", kind: "paisagem", ar: 1.78 },
];

/* ---------- Editora · vídeos verticais (9:16), arquivo .mp4 dentro do projeto ----------
   title  = nome que aparece no cartão
   src    = vídeo, ex.: "/videos/reel-01.mp4"
   poster = capa (imagem parada), ex.: "/videos/reel-01.webp"
   a      = cor do cartão enquanto não há vídeo (não precisa mexer) */
export const REELS = [
  { title: "Reel 01", src: null, poster: null, a: "#6a4a7c" },
  { title: "Reel 02", src: null, poster: null, a: "#3a5a7c" },
  { title: "Reel 03", src: null, poster: null, a: "#7c4a4a" },
];

export const ADS = [
  { title: "Ad 01", src: null, poster: null, a: "#4a6a5c" },
  { title: "Ad 02", src: null, poster: null, a: "#7c6a3a" },
  { title: "Ad 03", src: null, poster: null, a: "#5c4a7c" },
  { title: "Ad 04", src: null, poster: null, a: "#7c3a5c" },
];

/* ---------- Editora · vídeos horizontais, embutidos do YouTube ----------
   id   = código do vídeo no YouTube. Em https://www.youtube.com/watch?v=AbCdEfGhIjK o id é "AbCdEfGhIjK"
   name = título que aparece embaixo do vídeo
   note = linha pequena embaixo do título; deixar `null` quando o título for o real
   a, b = cores do cartão enquanto não há vídeo (não precisa mexer) */
const EXEMPLO = "título de exemplo";

export const LIVE_SETS = [
  { id: null, name: "Nome do live set 1", note: EXEMPLO, a: "#5f3a6e", b: "#d6a2c8" },
  { id: null, name: "Nome do live set 2", note: EXEMPLO, a: "#7a4b2a", b: "#e3b48a" },
];

export const VIDEOCLIPE = { id: null, name: "Nome do videoclipe", note: EXEMPLO, a: "#3d5a80", b: "#98c1d9" };

export const CURTA = { id: null, name: "Nome do curta", note: EXEMPLO, a: "#2f5d50", b: "#a8d5ba" };
