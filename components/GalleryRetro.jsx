"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GALLERY } from "@/content/media";

/* As fotos vêm de content/media.js (como preencher: docs/MIDIA.md). Sem `src`, aparece um bloco de cor no formato da foto. */
const PHOTOS = GALLERY.map((p, i) => ({ ...p, n: String(i + 1).padStart(2, "0") }));
const fileName = (p) => (p.src ? p.src.split("/").pop() : `gal-${p.n}.jpg`);

/** Janela de computador antigo ("my virtual gallery.jpg"): arrastar, setas, miniaturas ou teclado trocam a foto. */
export default function GalleryRetro() {
  const N = PHOTOS.length;
  const [i, setI] = useState(0);
  const cur = useRef(0);
  const mainRef = useRef(null);
  const boxRef = useRef(null);
  const thRefs = useRef([]);
  const raf = useRef(0);

  const set = useCallback(
    (k, scroll) => {
      const n = Math.max(0, Math.min(N - 1, k));
      cur.current = n;
      setI(n);
      const main = mainRef.current, box = boxRef.current, t = thRefs.current[n];
      if (scroll && main) main.scrollTo({ left: n * main.clientWidth, behavior: "smooth" });
      if (box && t) {
        if (box.scrollWidth > box.clientWidth + 2) box.scrollTo({ left: t.offsetLeft - box.offsetLeft - (box.clientWidth - t.offsetWidth) / 2, behavior: "smooth" });
        if (box.scrollHeight > box.clientHeight + 2) box.scrollTo({ top: t.offsetTop - box.offsetTop - (box.clientHeight - t.offsetHeight) / 2, behavior: "smooth" });
      }
    },
    [N]
  );

  /* arrastar a foto grande atualiza o resto */
  function onScroll() {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const main = mainRef.current;
      if (!main || !main.clientWidth) return;
      const k = Math.round(main.scrollLeft / main.clientWidth);
      if (k !== cur.current) set(k, false);
    });
  }

  function onKeyDown(e) {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (d) {
      e.preventDefault();
      set(cur.current + d, true);
    }
  }

  /* se a janela muda de tamanho, a foto atual continua no lugar */
  useEffect(() => {
    const sync = () => {
      const main = mainRef.current;
      if (main && main.clientWidth) main.scrollLeft = cur.current * main.clientWidth;
    };
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="fo-win rv rv-d1" role="group" aria-label="Galeria de fotos" style={{ "--n": N, "--i": i }} onKeyDown={onKeyDown}>
      <div className="fo-tb">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <span>my virtual gallery.jpg</span>
        <b aria-hidden="true">{i + 1}/{N}</b>
      </div>
      <div className="fo-body">
        <div className="fo-sc">
          <button type="button" data-dir="-1" aria-label="Foto anterior" onClick={() => set(cur.current - 1, true)} />
          <div className="fo-track" aria-hidden="true">
            <div className="fo-knob" />
          </div>
          <button type="button" data-dir="1" aria-label="Próxima foto" onClick={() => set(cur.current + 1, true)} />
        </div>
        <div className="fo-thumbs" ref={boxRef}>
          {PHOTOS.map((p, j) => (
            <button
              key={p.n}
              ref={(el) => { thRefs.current[j] = el; }}
              type="button"
              className={`fo-th${j === i ? " on" : ""}`}
              onClick={() => set(j, true)}
              aria-label={`Ver foto ${j + 1}`}
              aria-pressed={j === i}
            >
              <div className="asset">
                {p.thumb || p.src ? <img src={p.thumb || p.src} alt="" loading="lazy" /> : <i className={`fo-fake g${j + 1}`} />}
              </div>
            </button>
          ))}
        </div>
        <div className="asset fo-main" tabIndex={0} aria-label="Foto em destaque. Arraste ou use as setas." ref={mainRef} onScroll={onScroll}>
          {PHOTOS.map((p, j) => (
            <div className="fo-slide" key={p.n}>
              {p.src ? (
                <img src={p.src} alt={p.alt || `Foto ${j + 1}`} loading={j ? "lazy" : undefined} />
              ) : (
                <div className={`fo-fake g${j + 1}`} style={{ "--arn": p.ar }}>
                  <span>
                    foto {p.n}
                    <br />
                    {p.kind}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="fo-bb">
        <span className="fo-st" aria-live="polite">
          foto {i + 1} de {N} · {fileName(PHOTOS[i])}
        </span>
      </div>
    </div>
  );
}
