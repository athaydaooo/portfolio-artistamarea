"use client";

import { useState } from "react";

/**
 * Embed leve do YouTube: mostra só a capa e o botão de play; o iframe (youtube-nocookie)
 * só carrega no clique, para a página não baixar o player inteiro de cada vídeo.
 */
export default function YouTubeLite({ id, title }) {
  const [on, setOn] = useState(false);

  if (on) {
    return (
      <div className="yt">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button type="button" className="yt" onClick={() => setOn(true)} aria-label={`Assistir: ${title}`}>
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="yt-title">{title}</span>
      <span className="yt-btn" aria-hidden="true" />
    </button>
  );
}
