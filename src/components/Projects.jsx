import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";
import { projects } from "../data/content.js";

function ProjectMedia({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Homepage of the ${project.name} website`}
        width="1200"
        height="750"
        loading="lazy"
        decoding="async"
      />
    );
  }
  // Designed placeholder for projects without a public preview yet.
  return (
    <div className="project__placeholder" role="img" aria-label={`${project.name} preview coming soon`}>
      <div className="canvas" aria-hidden="true">
        <span className="canvas__blob canvas__blob--1" />
        <span className="canvas__blob canvas__blob--2" />
        <span className="canvas__blob canvas__blob--3" />
        <span className="canvas__frame" />
      </div>
      <span className="project__soon">Preview coming soon</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured work"
          title="Selected projects"
          text="A selection of websites I have designed and built, live and in use."
        />

        <ul className="projects">
          {projects.map((p, i) => (
            <li key={p.name} className={`project ${i === 0 ? "project--wide" : ""}`} data-reveal>
              <div className="project__media">
                <div className="browser" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>{p.live ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "") : "coming soon"}</em>
                </div>
                <div className="project__shot">
                  <ProjectMedia project={p} />
                </div>
              </div>

              <div className="project__body">
                <p className="project__cat">{p.category}</p>
                <h3>{p.name}</h3>
                <p className="project__desc">{p.description}</p>
                <ul className="tags" aria-label="Technologies used">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="project__actions">
                  {p.live ? (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
                      Live Preview <Icon name="external" size={16} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="pending">Live site coming soon</span>
                  )}
                  {p.source && (
                    <a href={p.source} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                      <Icon name="github" size={16} /> Source Code
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
