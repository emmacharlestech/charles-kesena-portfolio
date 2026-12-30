import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";
import { services } from "../data/content.js";

export default function Services() {
  return (
    <section className="section section--alt" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          eyebrow="What I do"
          title="Services built around great experiences"
          text="From first sketch to a finished, responsive website, here is how I can help."
        />
        <ul className="services">
          {services.map((s, i) => (
            <li key={s.title} className="service" data-reveal style={{ "--d": `${i * 70}ms` }}>
              <span className="service__num" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="service__icon" aria-hidden="true">
                <Icon name={s.icon} size={24} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
