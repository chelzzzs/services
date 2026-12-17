import type { MouseEvent } from "react";
import { locale, locales, t, whatsappHref } from "./content";
import { useReveal } from "./motion";
import { About, Contact, Partners, Process } from "./sections/Closing";
import { Hero } from "./sections/Hero";
import { Impact } from "./sections/Impact";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";

/** Ao trocar de idioma, continua na mesma seção (#projetos etc.: os ids são iguais nos três idiomas). */
const keepSection = (event: MouseEvent<HTMLAnchorElement>) => {
  const link = event.currentTarget;
  link.href = link.href.split("#")[0] + window.location.hash;
};

function LanguageSwitcher() {
  return (
    <ul className="lang" aria-label={t.ui.langLabel}>
      {locales.map((item) => (
        <li key={item.id}>
          <a
            href={`${import.meta.env.BASE_URL}${item.path}`}
            hrefLang={item.id}
            lang={item.id}
            title={item.name}
            aria-current={item.id === locale ? "page" : undefined}
            onClick={keepSection}
          >
            <span className="lang__long">{item.label}</span>
            <span className="lang__short">{item.short}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip" href="#servicos">
        {t.ui.skip}
      </a>
      <nav className="nav" aria-label={t.ui.navLabel}>
        <div className="nav__inner wrap">
          <a className="nav__brand" href="#topo">
            Michel Zulszeski
            <span className="nav__role">{t.ui.role}</span>
          </a>
          <ul className="nav__links">
            <li><a href="#servicos">{t.ui.nav.servicos}</a></li>
            <li><a href="#projetos">{t.ui.nav.projetos}</a></li>
            <li><a href="#impacto">{t.ui.nav.impacto}</a></li>
            <li><a href="#como-trabalho">{t.ui.nav.processo}</a></li>
            <li><a href="#agencias">{t.ui.nav.agencias}</a></li>
          </ul>
          <LanguageSwitcher />
          <a className="btn btn--small" href={whatsappHref} target="_blank" rel="noreferrer">
            {t.ui.navCta}
          </a>
        </div>
      </nav>
      <Hero />
      <main>
        <Services />
        <Projects />
        <Impact />
        <Process />
        <Partners />
        <About />
      </main>
      <Contact />
    </>
  );
}
