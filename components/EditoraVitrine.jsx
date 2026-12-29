"use client";

import { useEffect, useRef, useState } from "react";
import { ADS, REELS } from "@/content/media";

/* Os vídeos vêm de content/media.js (como preencher: docs/MIDIA.md). Sem `src`, o cartão mostra só a cor. */
const B = "#1d1b22";
const ROWS = [
  { id: "ed-reels", label: "reels", items: REELS },
  { id: "ed-ads", label: "creative ads", items: ADS },
].map((r) => ({ ...r, hint: `${r.items.length} vídeos · arraste` }));

function Card({ item, on, onToggle }) {
  const video = useRef(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (on) v.play().catch(() => {});
    else v.pause();
  }, [on]);

  return (
    <button
      type="button"
      className={`vc${on ? " play" : ""}`}
      style={{ "--a": item.a, "--b": B }}
      aria-pressed={on}
      aria-label={`Tocar ${item.title}`}
      onClick={onToggle}
    >
      {item.src ? <video ref={video} src={item.src} poster={item.poster || undefined} muted loop playsInline preload="metadata" /> : null}
      <span className="vc-snd">sem som · toque</span>
      <span className="vc-pg" />
      <span className="vc-ti">{item.title}</span>
    </button>
  );
}

/** Vitrine escura com os vídeos verticais. Tocar num cartão toca aquele e para os outros. */
export default function EditoraVitrine() {
  const [playing, setPlaying] = useState(null);

  return (
    <section className="ed-vit">
      {ROWS.map((row) => (
        <div className="ed-vit-row rv" id={row.id} key={row.id}>
          <h2 className="ed-vl">
            {row.label} <small>{row.hint}</small>
          </h2>
          <div className="ed-cards">
            {row.items.map((it) => {
              const key = `${row.id}/${it.title}`;
              return <Card key={key} item={it} on={playing === key} onToggle={() => setPlaying(playing === key ? null : key)} />;
            })}
          </div>
        </div>
      ))}
    </section>
  );
}
