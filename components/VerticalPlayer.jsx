"use client";

import { useRef, useState } from "react";

/**
 * Player vertical (9:16) para reels e creative ads, com MP4 direto.
 * - sem `src`: mostra o placeholder com o nome do arquivo esperado
 * - hover: toca sem som, em loop; sair do hover pausa
 * - clique: abre em tela cheia, com som e controles nativos
 */
export default function VerticalPlayer({ src, poster, label, title }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  function start() {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  }

  function stop() {
    const v = ref.current;
    if (!v || document.fullscreenElement === v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
    setProgress(0);
  }

  function toggleMute(e) {
    e.stopPropagation();
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  function openFull() {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    setMuted(false);
    v.controls = true;
    v.play().catch(() => {});
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
      const onExit = () => {
        if (!document.fullscreenElement) {
          v.controls = false;
          v.muted = true;
          setMuted(true);
          document.removeEventListener("fullscreenchange", onExit);
        }
      };
      document.addEventListener("fullscreenchange", onExit);
    }
  }

  if (!src) {
    return (
      <div className="vplayer is-empty" aria-label={`${title} (vídeo ainda não enviado)`}>
        <span className="vp-label">{label}</span>
        <span className="vp-play" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`vplayer${playing ? " is-playing" : ""}`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      onClick={openFull}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), openFull())}
      tabIndex={0}
      role="button"
      aria-label={`${title}: tocar em tela cheia`}
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress(v.currentTime / v.duration);
        }}
      />
      <span className="vp-badge">{muted ? "sem som" : "com som"}</span>
      <span className="vp-play" aria-hidden="true" />
      <div className="vp-ctrl">
        <button type="button" className="vp-mute" onClick={toggleMute} aria-label={muted ? "Ligar som" : "Desligar som"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M11 5L6 9H3v6h3l5 4V5z" />
            {muted ? <path d="M22 9l-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
          </svg>
        </button>
        <span className="vp-prog"><i style={{ width: `${progress * 100}%` }} /></span>
      </div>
    </div>
  );
}
