import Link from "next/link";

/**
 * Abertura padrão de Fotógrafa, Videomaker e Editora: parede quadriculada, chão,
 * a Marea à esquerda respirando e o título (com a frase) ao lado. Sem botão.
 * `mod` escolhe as cores e as posições (foto | video | edit) em globals.css.
 * `children` entra antes da figura (as peças do estúdio do Videomaker).
 */
export default function PageHero({ mod, fig, alt, title, pitch, children }) {
  return (
    <section className={`pg-hero pg-hero--${mod}`} aria-label={title}>
      <Link className="home-pill" href="/">
        <span aria-hidden="true">←</span> início
      </Link>
      {children}
      <img className="pg-fig" src={fig} alt={alt} />
      <div className="pg-txt rv">
        <h1>{title}</h1>
        {pitch ? <p className="pg-pit">{pitch}</p> : null}
      </div>
    </section>
  );
}
