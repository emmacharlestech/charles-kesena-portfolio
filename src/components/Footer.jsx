import Icon from "./Icon.jsx";
import { navLinks, site } from "../data/site.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__name">{site.name}</p>
          <p className="footer__title">{site.title}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__nav">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="socials" aria-label="Social links">
          <li>
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
              <Icon name="github" />
            </a>
          </li>
          {site.linkedin && (
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                <Icon name="linkedin" />
              </a>
            </li>
          )}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} aria-label="Email">
                <Icon name="mail" />
              </a>
            </li>
          )}
        </ul>
      </div>
      <div className="container footer__bottom">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <a href="#top" className="to-top">
          Back to top <Icon name="up" size={16} />
        </a>
      </div>
    </footer>
  );
}
