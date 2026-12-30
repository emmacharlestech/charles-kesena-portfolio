import SectionHeading from "./SectionHeading.jsx";
import { timeline } from "../data/content.js";

export default function Journey() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading
          id="journey-title"
          eyebrow="Experience & education"
          title="My journey"
          text="Education, training, certificates and experience that shape how I work."
        />
        <ol className="timeline">
          {timeline.map((t, i) => (
            <li
              key={`${t.type}-${i}`}
              className={`timeline__item ${t.placeholder ? "is-placeholder" : ""}`}
              data-reveal
              style={{ "--d": `${i * 80}ms` }}
            >
              <span className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card">
                <div className="timeline__meta">
                  <span className="badge">{t.type}</span>
                  <span className="timeline__period">{t.period}</span>
                </div>
                <h3>{t.title}</h3>
                <p className="timeline__org">{t.org}</p>
                <p>{t.text}</p>
                {t.placeholder && <p className="timeline__note">Details to be added</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
