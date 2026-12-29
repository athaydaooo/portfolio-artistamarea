"use client";

import { useState } from "react";

/**
 * Cartão de vídeo horizontal (YouTube). Sem `id`, mostra só a cor: o link ainda não chegou.
 * Com `id`, mostra a capa e só carrega o player (youtube-nocookie) no clique.
 */
export default function YtCard({ id = null, name, note, a, b }) {
  const [on, setOn] = useState(false);

  return (
    <div className="ytc">
      {id && on ? (
        <div className="ytc-th is-on" style={{ "--a": a, "--b": b }}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button type="button" className="ytc-th" style={{ "--a": a, "--b": b }} aria-label={`Assistir: ${name}`} onClick={() => id && setOn(true)}>
          {id ? <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /> : null}
        </button>
      )}
      <p className="ytc-nm">
        {name}
        {note ? <small>{note}</small> : null}
      </p>
    </div>
  );
}
