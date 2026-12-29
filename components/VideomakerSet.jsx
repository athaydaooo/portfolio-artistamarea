// Seção 1 do Videomaker: set de gravação com a Marea de corpo inteiro.
// Peças recortadas da imagem única do set, na mesma posição relativa do original.
// Posições em % de um palco 16:10; no celular o palco é recortado e centralizado na câmera (ver globals.css).
const PIECES = [
  { k: "person", src: "/assets/videomaker/marea-corpo.webp", alt: "Marea videomaker com tripé e mala", x: 0.5, b: 3, h: 80, z: 3 },
  { k: "softL", src: "/assets/videomaker/set-softbox-esq.png", alt: "", x: 28, b: 9.4, h: 76.6, z: 1 },
  { k: "mesa", src: "/assets/videomaker/set-mesa.png", alt: "", x: 43.3, b: 15.2, h: 24.9, z: 2 },
  { k: "pc", src: "/assets/videomaker/set-poltrona-camera.png", alt: "Poltrona com câmera no tripé", x: 59.4, b: 2.8, h: 52.7, z: 2 },
  { k: "softR", src: "/assets/videomaker/set-softbox-dir.png", alt: "", x: 84.3, b: 4.1, h: 68.8, z: 1 },
];

function Arc({ id, className }) {
  return (
    <svg className={`vm-arc ${className}`} viewBox="0 0 200 60" aria-hidden="true">
      <path id={id} d="M14,56 Q100,6 186,56" fill="none" />
      <text fontSize="25">
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          VIDEOMAKER
        </textPath>
      </text>
    </svg>
  );
}

export default function VideomakerSet() {
  return (
    <section className="vm-set" aria-label="Videomaker">
      <div className="vm-scene">
      <div className="vm-floor" />
      <div className="vm-stage">
        {PIECES.map((p) => (
          <img
            key={p.k}
            className={`vm-piece vm-${p.k}`}
            src={p.src}
            alt={p.alt}
            style={{ left: `${p.x}%`, bottom: `${p.b}%`, height: `${p.h}%`, zIndex: p.z }}
          />
        ))}
      </div>
      <Arc id="vm-arc-d" className="vm-arc-d" />
      <Arc id="vm-arc-p" className="vm-arc-p" />
      </div>
    </section>
  );
}
