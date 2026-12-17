import type { CSSProperties } from "react";
import { contact, partnerFormats, steps, t, whatsappHref } from "../content";

const pad = (n: number) => String(n).padStart(2, "0");

export function Process() {
  return (
    <section className="process wrap" id="como-trabalho" aria-labelledby="processo-title">
      <p className="eyebrow">{t.process.eyebrow}</p>
      <h2 id="processo-title" className="section-title" data-reveal>
        {t.process.title}
      </h2>
      <ol className="process__steps">
        {steps.map((step, i) => (
          <li key={step.title} data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties}>
            <span className="process__num">{pad(i + 1)}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Partners() {
  return (
    <section className="partners" id="agencias" aria-labelledby="agencias-title">
      <div className="partners__inner wrap">
        <div data-reveal>
          <p className="eyebrow">{t.partners.eyebrow}</p>
          <h2 id="agencias-title" className="section-title">
            {t.partners.title}
          </h2>
          <p className="partners__lead">{t.partners.lead}</p>
        </div>
        <ul className="partners__formats">
          {partnerFormats.map((format, i) => (
            <li key={format.title} data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <h3>{format.title}</h3>
              <p>{format.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="about wrap" id="sobre" aria-labelledby="sobre-title">
      <p className="eyebrow">{t.about.eyebrow}</p>
      <div className="about__grid">
        <h2 id="sobre-title" className="section-title" data-reveal>
          {t.about.title}
        </h2>
        <div className="about__text" data-reveal style={{ "--d": "100ms" } as CSSProperties}>
          {t.about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="about__links">
            <a href={contact.portfolio} target="_blank" rel="noreferrer">
              {t.about.portfolio}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contato-title">
      <div className="contact__inner wrap">
        <h2 id="contato-title" className="contact__title">
          {t.contactSection.title}
        </h2>
        <p className="contact__lead">
          {t.contactSection.lead}
        </p>
        <div className="contact__actions">
          <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noreferrer">
            WhatsApp {contact.whatsappLabel}
          </a>
          <a className="btn btn--ghost" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>
      </div>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Michel Zulszeski</span>
        <span>{t.contactSection.place}</span>
      </footer>
    </section>
  );
}
