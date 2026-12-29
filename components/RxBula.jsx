"use client";

import { useState } from "react";

/* Uma bula por comprimido. Textos de exemplo, pra Marea aprovar ou trocar.
   Ordem: sintoma, causa, tratamento, dose, indicação. */
const BULAS = [
  ["Posta todo dia e ninguém vê", "Conteúdo feito sem saber pra quem.", "Definir público e assunto antes de gravar.", "1 plano de conteúdo por mês", "Vídeo + Edição"],
  ["Feed sem cara de marca", "Cada post com uma luz, uma cor e um estilo.", "Ensaio com direção e a mesma identidade em tudo.", "1 ensaio a cada estação", "Foto"],
  ["Seguidor que não vira cliente", "Mostra o produto, mas não mostra por que comprar.", "Vídeos que respondem as dúvidas de quem compra.", "2 vídeos por semana", "Vídeo"],
  ["Vídeo bom com áudio ruim", "Gravação sem microfone e sem tratamento de som.", "Captação com microfone e som tratado na edição.", "Em toda gravação", "Vídeo + Edição"],
  ["Some por semanas e recomeça do zero", "Grava só quando sobra tempo.", "Um dia de gravação que rende o mês inteiro.", "1 diária por mês", "Vídeo"],
  ["Copia a trend que não combina", "Falta um formato próprio.", "Criar quadros com a cara da marca.", "1 quadro fixo por semana", "Vídeo + Edição"],
  ["Produto premium com foto de celular", "A imagem não acompanha o preço.", "Foto de produto com luz e cenário pensados.", "A cada lançamento", "Foto"],
  ["Legenda que não diz o que fazer", "O post termina sem convite.", "Roteiro com chamada clara no final.", "Em todo post", "Vídeo"],
  ["Cansaço de criar sem plano", "Decide o post na hora de postar.", "Calendário simples e gravação em lote.", "1 reunião por mês", "Vídeo + Edição"],
  ["Anúncio pago com criativo fraco", "Verba boa em vídeo que não prende.", "Criativos curtos, testados em mais de uma versão.", "3 versões por campanha", "Edição"],
];

/* Cartela (rx-cartela.webp, 957×394): proporção, tamanho do comprimido e posição de cada um, em % da imagem. */
const CART = { ratio: 2.4289, w: 13.58, h: 32.99 };
const POS = [
  [7.23, 11.07], [25.39, 10.99], [43.93, 11.09], [62.67, 10.72], [81.58, 11.08],
  [7.38, 56.12], [25.56, 56.01], [44, 56.3], [62.72, 56.86], [81.65, 57.09],
];
const two = (n) => String(n).padStart(2, "0");

/**
 * Remédio e bula: a cartela é a base e cada comprimido é um recorte por cima, que anima.
 * Começa no primeiro; passar o mouse, focar ou tocar em outro troca a bula.
 */
export default function RxBula() {
  const [n, setN] = useState(0);

  return (
    <section className="fo-rx" aria-label="Remédio e bula">
      <div className="fo-col rv">
        <h2 className="fo-lbl">Remédio</h2>
        <div
          className="rx-cart"
          role="group"
          aria-label="Cartela: escolha um comprimido pra ler a bula"
          style={{ "--rx-ratio": CART.ratio, "--rx-w": `${CART.w}%`, "--rx-h": `${CART.h}%` }}
        >
          {BULAS.map((b, i) => (
            <button
              key={i}
              type="button"
              className={`rx-pill${i === n ? " on" : ""}`}
              style={{ left: `${POS[i][0]}%`, top: `${POS[i][1]}%` }}
              aria-pressed={i === n}
              aria-controls={`rx-b${i}`}
              aria-label={`Comprimido ${two(i + 1)}: ${b[0]}`}
              onClick={() => setN(i)}
              onMouseEnter={() => setN(i)}
              onFocus={() => setN(i)}
            >
              <img src="/assets/fotografa/rx-pilula.webp" alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      <div className="fo-col rv rv-d1">
        <h2 className="fo-lbl">Bula</h2>
        <div className="rx-bula" aria-live="polite">
          {BULAS.map((b, i) => (
            <article className="rx-sheet" id={`rx-b${i}`} key={i} hidden={i !== n}>
              <div className="rx-a">
                <h3>{b[0]}</h3>
                <dl>
                  <div><dt>Causa</dt><dd>{b[1]}</dd></div>
                  <div><dt>Tratamento</dt><dd>{b[2]}</dd></div>
                  <div><dt>Dose</dt><dd>{b[3]}</dd></div>
                  <div><dt>Indicação</dt><dd>{b[4]}</dd></div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
