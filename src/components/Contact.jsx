import { useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";
import { site } from "../data/site.js";

const empty = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null);

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length) {
      setStatus(null);
      const first = e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    if (!site.email) {
      setStatus({
        type: "info",
        text: "Thanks! Direct messaging isn't connected yet, so this message has not been sent. Please reach out through GitHub for now.",
      });
      return;
    }
    // No backend: hand the message to the visitor's own email app.
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    setStatus({
      type: "success",
      text: "Your email app should now open with the message ready. Press send there to deliver it.",
    });
  };

  const field = (name, label, props = {}, Tag = "input") => {
    const err = touched[name] && errors[name];
    return (
      <div className={`field ${err ? "field--error" : ""}`}>
        <label htmlFor={`f-${name}`}>{label}</label>
        <Tag
          id={`f-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={err ? "true" : "false"}
          aria-describedby={err ? `f-${name}-err` : undefined}
          required
          {...props}
        />
        {err && (
          <p className="field__error" id={`f-${name}-err`}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <section className="section section--alt" id="contact" aria-labelledby="contact-title">
      <div className="container contact">
        <div className="contact__info">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title={
              <>
                Let's build something <span className="text-gradient">great together</span>.
              </>
            }
            text="Have a project in mind, a website that needs a refresh, or just want to say hello? Send me a message."
          />
          <ul className="contact__list" data-reveal>
            <li>
              <span className="contact__icon" aria-hidden="true">
                <Icon name="mail" />
              </span>
              <div>
                <span className="contact__label">Email</span>
                {site.email ? (
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                ) : (
                  <span className="muted">Email address coming soon</span>
                )}
              </div>
            </li>
            <li>
              <span className="contact__icon" aria-hidden="true">
                <Icon name="github" />
              </span>
              <div>
                <span className="contact__label">GitHub</span>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  {site.github.replace("https://", "")}
                </a>
              </div>
            </li>
            {site.linkedin && (
              <li>
                <span className="contact__icon" aria-hidden="true">
                  <Icon name="linkedin" />
                </span>
                <div>
                  <span className="contact__label">LinkedIn</span>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    View my profile
                  </a>
                </div>
              </li>
            )}
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate data-reveal aria-describedby="form-note">
          <div className="form__row">
            {field("name", "Full name", { type: "text", autoComplete: "name", placeholder: "Your full name", maxLength: 80 })}
            {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@example.com", maxLength: 120 })}
          </div>
          {field("subject", "Subject", { type: "text", placeholder: "What's this about?", maxLength: 120 })}
          {field("message", "Message", { rows: 6, placeholder: "Tell me about your project…", maxLength: 2000 }, "textarea")}

          <button type="submit" className="btn btn--primary btn--block">
            Send Message <Icon name="arrow" size={18} />
          </button>
          <p id="form-note" className="form__note">
            {site.email
              ? "Sending opens your email app with your message ready to go."
              : "Direct messaging is being set up. The form checks your details but does not send yet."}
          </p>

          <div aria-live="polite">
            {status && (
              <p className={`form__status form__status--${status.type}`}>
                <Icon name={status.type === "success" ? "check" : "info"} size={18} />
                {status.text}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
