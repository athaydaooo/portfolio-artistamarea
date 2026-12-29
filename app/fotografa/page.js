import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GalleryRetro from "@/components/GalleryRetro";
import RxBula from "@/components/RxBula";

export const metadata = {
  title: "ARTISTA MAREA — Fotógrafa",
};

export default function FotografaPage() {
  return (
    <main>
      {/* no computador a galeria fica por cima da abertura; no celular vira uma seção própria, depois de uma faixa */}
      <div className="fo-top">
        <PageHero
          mod="foto"
          fig="/assets/home/hub-fotografa.webp"
          alt="Marea fotógrafa com a câmera"
          title="Fotógrafa"
          pitch="Retrato, evento e produto com luz e direção pra sua marca aparecer."
        />
        <Marquee className="fo-div" />
        <section className="fo-gal" aria-label="Galeria">
          <GalleryRetro />
        </section>
      </div>

      <Marquee />

      <RxBula />

      <Footer />
    </main>
  );
}
