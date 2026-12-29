import Link from "next/link";
import Asset from "@/components/Asset";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import SpaStage from "@/components/SpaStage";

export const metadata = {
  title: "ARTISTA MAREA — O que você precisa?",
};

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap">
          <h1 className="rv">
            <span>O que você</span>{" "}
            <span className="precisa">
              precisa
              <img className="scribble" src="/assets/home/sublinhado.png" alt="" />
            </span>
            <span style={{ marginLeft: "-.28em" }}>?</span>
          </h1>
          <div className="hub">
            <Link href="/fotografa" className="rv rv-d1">
              <h3>Fotógrafa</h3>
              <Asset
                src="/assets/home/hub-fotografa.webp"
                alt="Marea fotógrafa com a câmera"
                label="assets/home/hub-fotografa.webp"
              />
            </Link>
            <Link href="/videomaker" className="rv rv-d2">
              <h3>Videomaker</h3>
              <Asset
                src="/assets/home/hub-videomaker.webp"
                alt="Marea videomaker com tripé e mala de equipamento"
                label="assets/home/hub-videomaker.webp"
              />
            </Link>
            <Link href="/editora" className="rv rv-d3">
              <h3>Editora de Vídeo</h3>
              <Asset
                src="/assets/home/hub-editora.png"
                alt="Marea editora de vídeo com laptop"
                label="assets/home/hub-editora.png"
              />
            </Link>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="who sec-bg">
        <div className="wrap">
          <h2 className="who-title center rv">
            <span>
              Who is <em>Marea?</em>
            </span>
          </h2>
          <div className="who-collage">
            <div className="who-left">
              <div className="who-top-imgs">
                <Asset className="rv rv-d1" src="/assets/home/who-01.jpg" label={"assets/home/who-01.jpg\n900×700"} />
                <Asset className="rv rv-d2" src="/assets/home/who-02.jpg" label={"assets/home/who-02.jpg\n900×700"} />
              </div>
              <div className="who-bio rv rv-d3">
                <p>Prazer, meu nome é Maria Claudia,</p>
                <p>
                  sou uma jovem adulta, estudante de Cinema e Audiovisual, explorando a fotografia
                  e outras formas de expressão artística. Natural de Santos, litoral sudeste de São
                  Paulo, Brasil.
                </p>
                <p>
                  Encontrei no audiovisual uma maneira de expressar minha visão de mundo, a cada
                  clique e cada frame têm sido uma oportunidade de explorar a beleza das pessoas e
                  do mundo. Gosto de como a fotografia pode ser descritiva, detalhada, pode ser
                  uma memória, lembrança e transmitir emoções.
                </p>
              </div>
            </div>
            <div className="who-right">
              <Asset className="who-tall rv rv-d2" src="/assets/home/who-03.jpg" label={"assets/home/who-03.jpg\n900×1200"} />
              <Asset className="who-short rv rv-d4" src="/assets/home/who-04.jpg" label={"assets/home/who-04.jpg\n900×700"} />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="spa">
        {/* palco com a proporção do print da designer (1016×454); posições em % */}
        <SpaStage />
      </section>

      <Footer />
    </main>
  );
}
