import type { CSSProperties } from "react";
import { contact, partnerFormats, steps, whatsappHref } from "../content";

const pad = (n: number) => String(n).padStart(2, "0");

export function Process() {
  return (
    <section className="process wrap" id="como-trabalho" aria-labelledby="processo-title">
      <p className="eyebrow">Como eu trabalho</p>
      <h2 id="processo-title" className="section-title" data-reveal>
        Do primeiro contato ao sistema em uso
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
          <p className="eyebrow">Para agências e software houses</p>
          <h2 id="agencias-title" className="section-title">
            Sua agência atende o cliente. Eu cuido da parte técnica.
          </h2>
          <p className="partners__lead">
            Sistemas, painéis, APIs, integrações com CRM e ERP e automações para os projetos dos seus clientes. Atuo
            como extensão da sua equipe, inclusive em white-label, sem precisar aumentar o time fixo.
          </p>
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
      <p className="eyebrow">Quem desenvolve</p>
      <div className="about__grid">
        <h2 id="sobre-title" className="section-title" data-reveal>
          Michel Zulszeski, desenvolvedor de software em Curitiba.
        </h2>
        <div className="about__text" data-reveal style={{ "--d": "100ms" } as CSSProperties}>
          <p>
            Trabalho com backend em Go, microsserviços, APIs e integração com ERP e bancos Oracle em ambiente
            corporativo, além de interfaces em React e TypeScript.
          </p>
          <p>
            Começo sempre pelo problema do negócio: entender quem usa, o que trava e o que vale a pena automatizar
            primeiro. A tecnologia vem depois.
          </p>
          <p className="about__links">
            <a href={contact.portfolio} target="_blank" rel="noreferrer">
              Portfólio técnico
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
          Vamos conversar?
        </h2>
        <p className="contact__lead">
          Me conte o que hoje toma tempo demais na sua operação. Respondo com uma ideia de caminho e o que seria
          preciso para resolver.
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
        <span>Curitiba, PR</span>
      </footer>
    </section>
  );
}
