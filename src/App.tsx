import { whatsappHref } from "./content";
import { useReveal } from "./motion";
import { About, Contact, Partners, Process } from "./sections/Closing";
import { Hero } from "./sections/Hero";
import { Impact } from "./sections/Impact";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip" href="#servicos">
        Pular para o conteúdo
      </a>
      <nav className="nav" aria-label="Principal">
        <div className="nav__inner wrap">
          <a className="nav__brand" href="#topo">
            Michel Zulszeski
            <span className="nav__role">Desenvolvedor de Software Full Stack</span>
          </a>
          <ul className="nav__links">
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#impacto">Impacto</a></li>
            <li><a href="#como-trabalho">Como trabalho</a></li>
            <li><a href="#agencias">Agências</a></li>
          </ul>
          <a className="btn btn--small" href={whatsappHref} target="_blank" rel="noreferrer">
            Conversar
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
