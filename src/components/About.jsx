import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";

const values = [
  { title: "Clean, maintainable code", text: "Readable structure that is easy to extend and hand over." },
  { title: "User-focused design", text: "Every layout decision starts with the person using it." },
  { title: "Responsive by default", text: "Pages that work beautifully on every screen size." },
  { title: "Attention to detail", text: "Spacing, alignment and states that feel finished." },
  { title: "Problem-solving", text: "Breaking challenges down into clear, workable steps." },
  { title: "Continuous learning", text: "Always sharpening skills and exploring better ways to build." },
];

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__intro">
          <SectionHeading
            id="about-title"
            eyebrow="About me"
            title={
              <>
                Design-minded developer, building for <span className="text-gradient">real people</span>.
              </>
            }
          />
          <div className="about__copy" data-reveal>
            <p>
              I'm Charles, a frontend developer and UI/UX designer who enjoys turning ideas into websites people
              actually like using. I'm drawn to the point where design meets code: getting the layout, type and
              spacing right, then building it so it holds up on every screen.
            </p>
            <p>
              My work centres on responsive interfaces and useful digital products, from business websites to
              launch pages. I care about writing clean, maintainable code, sweating the small details, and solving
              problems in a way that keeps the user's experience at the centre.
            </p>
            <p>
              I'm always learning, refining my process and picking up better ways to build, so each project is a
              little sharper than the last.
            </p>
          </div>
        </div>

        <ul className="values" aria-label="How I work">
          {values.map((v, i) => (
            <li key={v.title} className="value" data-reveal style={{ "--d": `${i * 60}ms` }}>
              <span className="value__icon" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
