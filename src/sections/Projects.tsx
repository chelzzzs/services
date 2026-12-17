import { useEffect, useState, type CSSProperties } from "react";
import { projects, t, type Project } from "../content";

/** Projetos reais: print quando existe; o app de ponto ainda não tem, então leva ilustração. */
export function Projects() {
  return (
    <section className="projects wrap" id="projetos" aria-labelledby="projetos-title">
      <p className="eyebrow">{t.projectsSection.eyebrow}</p>
      <h2 id="projetos-title" className="section-title" data-reveal>
        {t.projectsSection.title}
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
        ) : (
          <PontoIllustration />
        )}
      </div>
      <div className="project__body">
        <p className="project__kind">{project.kind}</p>
        <h3 className="project__name">{project.name}</h3>
        <p className="project__desc">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="project__tags" aria-label={t.projectsSection.tagsLabel}>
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

const { marks, team } = t.ponto;

const week = [8.1, 7.9, 8.4, 8, 6.2];

/** Duas telas: o funcionário batendo o ponto e a gestão vendo a equipe. Dados fictícios. */
function PontoIllustration() {
  const now = useClock();
  return (
    <div className="ponto" role="img" aria-label={t.ponto.label}>
      <div className="phone">
        <div className="phone__notch" />
        <p className="ponto__hello">{t.ponto.greeting(now.getHours())},</p>
        <p className="ponto__name">{t.ponto.name}</p>
        <p className="ponto__clock">
          {two(now.getHours())}:{two(now.getMinutes())}
          <span>:{two(now.getSeconds())}</span>
        </p>
        <div className="ponto__button">
          <span>{t.ponto.button}</span>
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
        <p className="ponto__title">{t.ponto.teamTitle}</p>
        <ul className="ponto__team">
          {team.map((person) => (
            <li key={person.initials}>
              <span className="ponto__avatar">{person.initials}</span>
              <span className="ponto__person">{person.name}</span>
              <span className={`ponto__status ponto__status--${person.tone}`}>{person.status}</span>
            </li>
          ))}
        </ul>
        <p className="ponto__title ponto__title--small">{t.ponto.weekTitle}</p>
        <div className="ponto__week">
          {week.map((hours, i) => (
            <span key={i} style={{ "--h": hours / 9, "--i": i } as CSSProperties}>
              <i>{t.ponto.weekDays[i]}</i>
            </span>
          ))}
        </div>
      </div>
      <span className="ponto__note">{t.ponto.note}</span>
    </div>
  );
}
