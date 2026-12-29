import { Fredoka, Permanent_Marker, Nunito, Patrick_Hand, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import RevealInit from "@/components/RevealInit";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  variable: "--font-permanent-marker",
  weight: "400",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["600", "700"],
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  weight: "400",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  weight: ["600"],
  subsets: ["latin"],
});

export const metadata = {
  title: "ARTISTA MAREA — Fotógrafa · Videomaker · Editora de Vídeo",
  description:
    "Portfólio de Maria Claudia (Marea) — Fotógrafa, Videomaker e Editora de Vídeo.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${fredoka.variable} ${permanentMarker.variable} ${nunito.variable} ${patrickHand.variable} ${pixelify.variable}`}
    >
      <body>
        <RevealInit />
        {children}
      </body>
    </html>
  );
}
