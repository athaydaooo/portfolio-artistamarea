import { WA_ARIA, WA_LABEL, WA_LINK } from "./contact";

// Ícones: Tabler Icons (MIT), estilo contorno — https://tabler.io/icons
const ICONS = {
  youtube: (
    <>
      <path d="M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8z" />
      <path d="M10 9l5 3l-5 3z" />
    </>
  ),
  instagram: (
    <>
      <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
      <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M16.5 7.5l0 .01" />
    </>
  ),
  linkedin: (
    <>
      <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
      <path d="M8 11l0 5" />
      <path d="M8 8l0 .01" />
      <path d="M12 16l0 -5" />
      <path d="M16 16v-3a2 2 0 0 0 -4 0" />
    </>
  ),
  mail: (
    <>
      <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
      <path d="M3 7l9 6l9 -6" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
      <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const SOCIALS = [
  { name: "youtube", label: "YouTube", href: "https://www.youtube.com/@ArtistaMarea" },
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/artistamarea/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/artistamarea/" },
  { name: "mail", label: "E-mail", href: "mailto:artistamarea@hotmail.com" },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="logo">Artista Marea</div>
        <a className="tag" {...WA_LINK} aria-label={WA_ARIA}>
          <Icon name="whatsapp" />
          {WA_LABEL}
        </a>
        <ul className="socials">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a href={s.href} aria-label={s.label} {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                <Icon name={s.name} />
              </a>
            </li>
          ))}
        </ul>
        <small>
          © 2026 Copyright:{" "}
          <a href="https://www.linkedin.com/in/athaydaooo/" target="_blank" rel="noopener">
            Athayde Labs
          </a>
        </small>
      </div>
    </footer>
  );
}
