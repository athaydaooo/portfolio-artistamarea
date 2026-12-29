import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { WA_LINK } from "@/components/contact";

export const metadata = {
  title: "ARTISTA MAREA — Videomaker",
};

/* peças do estúdio na abertura (só no computador); posição e tamanho em globals.css (.pp-*) */
const PROPS = [
  { k: "mesa", src: "/assets/videomaker/set-mesa.png", alt: "" },
  { k: "softl", src: "/assets/videomaker/set-softbox-esq.png", alt: "" },
  { k: "pc", src: "/assets/videomaker/set-poltrona-camera.png", alt: "Poltrona com câmera no tripé" },
  { k: "softr", src: "/assets/videomaker/set-softbox-dir.png", alt: "" },
];

const PROCESSES = [
  {
    title: "Briefing",
    text: "Entendemos seu objetivo, público e mensagem antes de gravar qualquer coisa. É aqui que alinhamos expectativas e definimos o que o vídeo precisa entregar.",
  },
  {
    title: "Roteiro",
    text: "Criamos o roteiro estruturado e definimos a direção criativa: enquadramento, tom de voz, ritmo e cenas.",
  },
  {
    title: "Gravação",
    text: "Gravação com equipamento e iluminação, garantindo qualidade visual de nível cinematográfico do início ao fim.",
  },
  {
    title: "Entrega",
    text: "Entrega do vídeo final, editado e pronto.",
  },
];

// contorno desenhado à mão em volta do nome de cada etapa
const RING =
  "M14,52 C4,30 40,8 102,7 C164,6 198,20 196,36 C194,54 140,62 92,61 C44,60 8,50 10,34 C12,20 36,13 60,11";
// caminho pontilhado que liga as quatro etapas (só no computador)
const PATH = "M22,16 C60,14 82,22 74,36 C66,50 26,44 24,58 C22,72 70,68 76,84";

const NOTES = [
  { img: "/assets/videomaker/postit-rosa.png", text: "Não sabe por onde fazer, ou por onde começar?" },
  { img: "/assets/videomaker/postit-azul.png", text: "Ter mais AUTORIDADE nas redes sociais" },
  { img: "/assets/videomaker/postit-amarelo.png", text: "Toda venda começa numa boa primeira impressão digital" },
];

export default function VideomakerPage() {
  return (
    <main>
      <PageHero
        mod="video"
        fig="/assets/videomaker/marea-corpo.webp"
        alt="Marea videomaker com tripé e mala"
        title="Videomaker"
        pitch="Do roteiro à gravação, vídeo pensado pra sua marca ser lembrada."
      >
        {PROPS.map((p) => (
          <img key={p.k} className={`pg-prop pp-${p.k}`} src={p.src} alt={p.alt} />
        ))}
      </PageHero>

      <Marquee />

      <section className="vm-proc">
        <svg className="vm-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={PATH} />
        </svg>
        <ol className="vm-proc-list">
          {PROCESSES.map((p, i) => (
            <li key={p.title} className="vm-proc-item rv">
              <div className="vm-card">
                <h3>
                  <small>{i + 1}</small>
                  {p.title}
                  <svg viewBox="0 0 200 68" preserveAspectRatio="none" aria-hidden="true">
                    <path d={RING} />
                  </svg>
                </h3>
                <p>
                  <span>{p.text}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="vm-notes">
        <p className="vm-why rv">por que vídeo?</p>
        <div className="vm-notes-main">
          <div className="vm-notes-row">
            {NOTES.map((n) => (
              <div key={n.img} className="vm-note rv">
                <img src={n.img} alt="" />
                <p>{n.text}</p>
              </div>
            ))}
          </div>
          <div className="vm-notes-cta rv">
            <a className="cta-pill" {...WA_LINK}>
              Quero gravar com a Marea
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
