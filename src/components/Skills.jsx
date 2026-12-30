import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";
import { skillGroups } from "../data/content.js";

export default function Skills() {
  return (
    <section className="section section--alt" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills & technologies"
          title="The toolkit I work with"
          text="The languages, practices and tools I use to take a website from idea to launch."
        />
        <div className="skills">
          {skillGroups.map((g, i) => (
            <article key={g.title} className="skill-group" data-reveal style={{ "--d": `${i * 80}ms` }}>
              <header>
                <span className="skill-group__icon" aria-hidden="true">
                  <Icon name={g.icon} size={22} />
                </span>
                <div>
                  <h3>{g.title}</h3>
                  <p>{g.text}</p>
                </div>
              </header>
              <ul className="skill-list">
                {g.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
