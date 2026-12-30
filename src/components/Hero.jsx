import Icon from "./Icon.jsx";
import { site } from "../data/site.js";

export default function Hero() {
  const hasCv = Boolean(site.cvUrl);
  // A CV hosted elsewhere (WPS, Google Drive…) opens in a new tab; a PDF in /public downloads directly.
  const cvIsExternal = /^https?:\/\//.test(site.cvUrl);
  const cvProps = cvIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : { download: "Uzoge-Charles-CV.pdf" };

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          {site.available && (
            <p className="status" data-reveal>
              <span className="status__dot" aria-hidden="true" />
              {site.availabilityText}
            </p>
          )}

          <h1 id="hero-title" className="hero__title" data-reveal>
            <span className="hero__hello">Hi, I'm</span>
            Uzoge Charles <span className="text-gradient">Kesena</span>
          </h1>

          <p className="hero__role" data-reveal>
            {site.title}
          </p>

          <p className="hero__intro" data-reveal>
            {site.intro}
          </p>

          <div className="hero__actions" data-reveal>
            <a href="#projects" className="btn btn--primary">
              View My Projects <Icon name="arrow" size={18} />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Me
            </a>
            {hasCv ? (
              <a href={site.cvUrl} className="btn btn--link" {...cvProps}>
                <Icon name="download" size={18} /> Download CV
                {cvIsExternal && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            ) : (
              <a href="#contact" className="btn btn--link">
                <Icon name="download" size={18} /> Request my CV
              </a>
            )}
          </div>
        </div>

        <div className="hero__visual" data-reveal>
          <div className="portrait">
            <div className="portrait__ring" aria-hidden="true" />
            <img
              src="/images/charles.webp"
              alt="Portrait of Uzoge Charles Kesena wearing a white shirt and red tie"
              width="640"
              height="800"
              fetchpriority="high"
            />
          </div>

          <figure className="code-card" aria-label="Code snippet describing Charles">
            <div className="code-card__bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>developer.js</em>
            </div>
            <pre>
              <code>
                <span className="t-key">const</span> <span className="t-var">developer</span> = {"{"}
                {"\n  "}name: <span className="t-str">"Charles Kesena"</span>,
                {"\n  "}role: <span className="t-str">"Frontend & UI/UX"</span>,
                {"\n  "}stack: [<span className="t-str">"HTML"</span>, <span className="t-str">"CSS"</span>, <span className="t-str">"JS"</span>],
                {"\n  "}focus: <span className="t-str">"people first"</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </figure>

          <div className="chip chip--float" aria-hidden="true">
            <Icon name="devices" size={16} /> Responsive by default
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  );
}
