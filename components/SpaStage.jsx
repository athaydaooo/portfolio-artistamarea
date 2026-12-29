"use client";

import { useEffect, useRef } from "react";
import Asset from "./Asset";
import { WA_ARIA, WA_LABEL, WA_LINK } from "./contact";

/* Ingredientes soltos em cima do prato: posição e tamanho em % do prato. */
const INGS = [
  { k: "almondega", label: "Audiovisual", x: 67.04, y: 48.01, w: 18.51, h: 19.4 },
  { k: "manjericao", label: "Fotografia", x: 32.26, y: 42.77, w: 19.64, h: 12.4 },
  { k: "tomate", label: "Edição", x: 18.51, y: 75.52, w: 10.1, h: 11.45 },
];

/**
 * "Como está seu spaghetti?": cada ingrediente é um aspecto da rede social, com a legenda sempre à vista.
 * Com mouse o ingrediente respira no hover (CSS). No toque, o ingrediente tocado fica respirando.
 * A classe `on` é posta direto no elemento porque o pote também carrega as classes da entrada (.rv/.in).
 */
export default function SpaStage() {
  const ref = useRef(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const ings = Array.from(stage.querySelectorAll("[data-ing]"));
    const offs = ings.map((b) => {
      const onClick = () => {
        const was = b.classList.contains("on");
        ings.forEach((x) => {
          const on = x === b && !was;
          x.classList.toggle("on", on);
          x.setAttribute("aria-pressed", on);
        });
      };
      b.addEventListener("click", onClick);
      return () => b.removeEventListener("click", onClick);
    });
    return () => offs.forEach((f) => f());
  }, []);

  return (
    <div className="spa-stage" ref={ref}>
      <a className="spa-phone rv" {...WA_LINK} aria-label={WA_ARIA}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" />
          <path d="M9 9.5c.4 2 1.9 3.8 4 4.7l1.2-1.2 2 .9-.4 1.6c-3.6.3-7.3-3.2-7.4-6.9l1.6-.4.9 2z" />
        </svg>
        <span>{WA_LABEL}</span>
      </a>
      <div className="spa-header rv">
        <h2>Como está seu spaghetti?</h2>
        <span className="sub-chalk">(sua rede social)</span>
      </div>
      {/* talheres com a Hello Kitty no cabo (marca licenciada Sanrio): uso decidido pelo Lucas */}
      <Asset className="spa-cutlery rv rv-d1" src="/assets/home/talheres.png" alt="Garfo e faca" label="talheres.png" />
      {/* a faca separada só aparece no celular (garfo de um lado, faca do outro) */}
      <div className="asset spa-knife rv rv-d1" aria-hidden="true">
        <img src="/assets/home/talheres.png" alt="" />
      </div>
      <Asset className="spa-plate rv rv-d2" src="/assets/home/prato-r3.webp" alt="Prato de spaghetti — metáfora da rede social" label="prato-r3.webp">
        {INGS.map((g) => (
          <button
            key={g.k}
            type="button"
            className="spa-ing"
            data-ing={g.k}
            style={{ "--x": g.x, "--y": g.y, "--w": g.w, "--h": g.h }}
            aria-pressed="false"
            aria-label={g.label}
          >
            <img src={`/assets/home/ing-${g.k}.webp`} alt="" />
            <span className="spa-tag">{g.label}</span>
          </button>
        ))}
      </Asset>
      <button type="button" className="asset spa-bowl spa-ing-b rv rv-d3" data-ing="queijo" aria-pressed="false" aria-label="Alcance">
        <img src="/assets/home/pote-queijo.png" alt="Potinho de queijo ralado" />
        <span className="spa-tag">Alcance</span>
      </button>
    </div>
  );
}
