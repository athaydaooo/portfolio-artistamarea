const WORD = "ARTISTAMAREA";
const HALF = Array(14).fill(WORD).join(" · ");
const TRACK_TEXT = `${HALF} · ${HALF} · `;

export default function Marquee({ className = "" }) {
  return (
    <div className={["marquee", className].filter(Boolean).join(" ")} aria-hidden="true">
      <div className="marquee-track">{TRACK_TEXT}</div>
    </div>
  );
}
