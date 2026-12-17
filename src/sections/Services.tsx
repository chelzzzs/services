import type { CSSProperties } from "react";
import { services, t } from "../content";

const pad = (n: number) => String(n).padStart(2, "0");

/** O que eu faço: quatro cards em linha, só com o nome do serviço. */
export function Services() {
  return (
    <section className="services wrap" id="servicos" aria-labelledby="servicos-title">
      <p className="eyebrow">{t.servicesSection.eyebrow}</p>
      <h2 id="servicos-title" className="section-title" data-reveal>
        {t.servicesSection.title}
      </h2>
      <ul className="services__row">
        {services.map((title, i) => (
          <li key={title} className="service" data-reveal style={{ "--d": `${i * 90}ms` } as CSSProperties}>
            <span className="service__num" aria-hidden="true">
              {pad(i + 1)}
            </span>
            <h3 className="service__title">{title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
