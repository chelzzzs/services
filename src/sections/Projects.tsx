import { useEffect, useState, type CSSProperties } from "react";
import { projects, type Project } from "../content";

/** Projetos reais: print quando existe; o app de ponto e o painel ainda não têm, então levam ilustração. */
export function Projects() {
  return (
    <section className="projects wrap" id="projetos" aria-labelledby="projetos-title">
      <p className="eyebrow">Projetos reais</p>
      <h2 id="projetos-title" className="section-title" data-reveal>
        Sistemas em uso no dia a dia de empresas
      </h2>
      <div className="projects__list">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project" data-reveal style={{ "--d": `${index * 90}ms` } as CSSProperties}>
      <div className="project__media">
        {project.image ? (
          <img src={project.image} alt={project.imageAlt ?? ""} width={1280} height={800} loading="lazy" decoding="async" />
        ) : project.art === "painel" ? (
          <PainelIllustration />
        ) : (
          <PontoIllustration />
        )}
      </div>
      <div className="project__body">
        <p className="project__kind">{project.kind}</p>
        <h3 className="project__name">{project.name}</h3>
        <p className="project__desc">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="project__tags" aria-label="Tecnologias">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/* ---------- Ilustração do app de ponto ---------- */

const two = (n: number) => String(n).padStart(2, "0");

/** Relógio que anda de verdade, para a tela do app parecer viva. */
function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

const marks = [
  { label: "Entrada", time: "08:02", done: true },
  { label: "Intervalo", time: "12:00", done: true },
  { label: "Retorno", time: "13:01", done: true },
  { label: "Saída", time: "--:--", done: false },
];

const team = [
  { initials: "AL", name: "Ana Lima", status: "Em jornada", tone: "on" },
  { initials: "BR", name: "Bruno Reis", status: "Intervalo", tone: "pause" },
  { initials: "CS", name: "Carla Souza", status: "Em jornada", tone: "on" },
  { initials: "DM", name: "Diego Melo", status: "Ainda não registrou", tone: "off" },
];

const week = [8.1, 7.9, 8.4, 8, 6.2];

/** Duas telas: o funcionário batendo o ponto e a gestão vendo a equipe. Dados fictícios. */
function PontoIllustration() {
  const now = useClock();
  return (
    <div className="ponto" role="img" aria-label="Ilustração do app de ponto: tela de registro com relógio e marcações do dia, e tela da gestão com a equipe e as horas da semana">
      <div className="phone">
        <div className="phone__notch" />
        <p className="ponto__hello">{now.getHours() < 12 ? "Bom dia" : now.getHours() < 18 ? "Boa tarde" : "Boa noite"},</p>
        <p className="ponto__name">Ana</p>
        <p className="ponto__clock">
          {two(now.getHours())}:{two(now.getMinutes())}
          <span>:{two(now.getSeconds())}</span>
        </p>
        <div className="ponto__button">
          <span>Registrar saída</span>
        </div>
        <ul className="ponto__marks">
          {marks.map((mark) => (
            <li key={mark.label} className={mark.done ? "is-done" : ""}>
              <span>{mark.label}</span>
              <strong>{mark.time}</strong>
            </li>
          ))}
        </ul>
      </div>

      <div className="phone phone--back">
        <div className="phone__notch" />
        <p className="ponto__title">Equipe hoje</p>
        <ul className="ponto__team">
          {team.map((person) => (
            <li key={person.initials}>
              <span className="ponto__avatar">{person.initials}</span>
              <span className="ponto__person">{person.name}</span>
              <span className={`ponto__status ponto__status--${person.tone}`}>{person.status}</span>
            </li>
          ))}
        </ul>
        <p className="ponto__title ponto__title--small">Horas na semana</p>
        <div className="ponto__week">
          {week.map((hours, i) => (
            <span key={i} style={{ "--h": hours / 9, "--i": i } as CSSProperties}>
              <i>{["S", "T", "Q", "Q", "S"][i]}</i>
            </span>
          ))}
        </div>
      </div>
      <span className="ponto__note">Ilustração</span>
    </div>
  );
}

/* ---------- Ilustração do Painel do Paciente ---------- */

const queue = [
  { sector: "Triagem", people: [{ name: "Joana P.", status: "Em atendimento" }, { name: "Rui M.", status: "Aguardando" }] },
  { sector: "Enfermagem", people: [{ name: "Célia R.", status: "Em atendimento" }, { name: "Paulo S.", status: "Aguardando" }, { name: "Lia T.", status: "Aguardando" }] },
  { sector: "Consultas", people: [{ name: "Marcos A.", status: "Aguardando" }, { name: "Vera N.", status: "Aguardando" }] },
];

/** TV da recepção: chamada em destaque, fila por setor e indicador de conexão. Dados fictícios. */
function PainelIllustration() {
  const now = useClock();
  return (
    <div className="painel" role="img" aria-label="Ilustração do Painel do Paciente: TV com o paciente sendo chamado em destaque e a fila de triagem, enfermagem e consultas">
      <div className="tv">
        <header className="tv__head">
          <span>Recepção · Unidade Centro</span>
          <span className="tv__status">
            <i /> Conectado
          </span>
          <strong>
            {two(now.getHours())}:{two(now.getMinutes())}
          </strong>
        </header>
        <div className="tv__body">
          <div className="tv__call">
            <span className="tv__label">Chamando agora</span>
            <strong className="tv__name">Maria A. Souza</strong>
            <span className="tv__room">Consultório 3</span>
          </div>
          <div className="tv__queue">
            {queue.map((group) => (
              <div key={group.sector} className="tv__sector">
                <span className="tv__label">{group.sector}</span>
                <ul>
                  {group.people.map((person) => (
                    <li key={person.name}>
                      <span>{person.name}</span>
                      <em className={person.status === "Em atendimento" ? "is-on" : ""}>{person.status}</em>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span className="tv__stand" aria-hidden="true" />
      <span className="ponto__note">Ilustração</span>
    </div>
  );
}
