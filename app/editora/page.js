import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import EditoraVitrine from "@/components/EditoraVitrine";
import YtCard from "@/components/YtCard";
import { CURTA, LIVE_SETS, VIDEOCLIPE } from "@/content/media";

export const metadata = {
  title: "ARTISTA MAREA — Editora de Vídeo",
};

export default function EditoraPage() {
  return (
    <main>
      <PageHero
        mod="edit"
        fig="/assets/home/hub-editora.png"
        alt="Marea editora de vídeo com laptop"
        title="Editora de Vídeo"
        pitch="Corte, cor e som pra cada vídeo prender do começo ao fim."
      />

      <Marquee />

      <EditoraVitrine />

      <section className="ed-hz">
        <div className="ed-hz-in">
          <h2 className="ed-hz-t rv">na horizontal</h2>
          <p className="ed-hz-sub rv">Trabalhos longos, pra ver com calma.</p>
          <div className="ed-hz-grid">
            <div className="ed-hz-g wide rv" id="ed-live">
              <h3 className="ed-title">Live Set</h3>
              <div className="ed-hz-2">
                {LIVE_SETS.map((v) => (
                  <YtCard key={v.name} {...v} />
                ))}
              </div>
            </div>
            <div className="ed-hz-g rv" id="ed-clip">
              <h3 className="ed-title">Videoclipe</h3>
              <YtCard {...VIDEOCLIPE} />
            </div>
            <div className="ed-hz-g rv" id="ed-curta">
              <h3 className="ed-title">Curta-metragem</h3>
              <YtCard {...CURTA} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
