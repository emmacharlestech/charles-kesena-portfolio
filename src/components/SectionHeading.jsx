export default function SectionHeading({ id, eyebrow, title, text, align = "left" }) {
  return (
    <div className={`section-heading section-heading--${align}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </div>
  );
}
