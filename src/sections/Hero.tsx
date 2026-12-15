import type { CSSProperties } from "react";
import { whatsappHref } from "../content";

/*
 * Teia de integração: seis raios saindo do centro (um por sistema) e anéis ligando os raios,
 * como uma teia de aranha. Coordenadas no viewBox 0 a 100; a área é quadrada.
 */
const labels = ["ERP", "CRM", "Aplicativo", "Banco de dados", "Planilhas", "E-mail"];
const RADIUS = 40;
const RINGS = [0.3, 0.52, 0.76, 1];

const point = (i: number, r: number) => {
  const angle = ((-120 + i * 60) * Math.PI) / 180;
  return { x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) };
};

const nodes = labels.map((label, i) => ({ label, ...point(i, RADIUS) }));

/** Anel i da teia: um polígono com leve curva para dentro entre cada raio, como fio de teia. */
const ring = (scale: number) => {
  const r = RADIUS * scale;
  return labels
    .map((_, i) => {
      const a = point(i, r);
      const b = point((i + 1) % labels.length, r);
      // ponto de controle puxado para o centro: o fio "cede" entre os raios
      const mid = point(i + 0.5, r * 0.8);
      return `${i === 0 ? `M${a.x},${a.y}` : ""} Q${mid.x},${mid.y} ${b.x},${b.y}`;
    })
    .join(" ");
};

export function Hero() {
  return (
    <header className="hero" id="topo">
      {/* Fundo: grade que rola mais devagar que o conteúdo (parallax por --depth) */}
      <div className="hero__layer hero__grid" style={{ "--depth": 0.15 } as CSSProperties} aria-hidden="true" />

      <div className="hero__inner wrap">
        <div className="hero__copy">
          <h1 className="hero__title" data-reveal style={{ "--d": "80ms" } as CSSProperties}>
            Sistemas que fazem o trabalho repetitivo <em>pela sua equipe.</em>
          </h1>
          <p className="hero__lead" data-reveal style={{ "--d": "160ms" } as CSSProperties}>
            Desenvolvo aplicativos, automações e integrações para empresas que ainda dependem de planilha, copia e
            cola e retrabalho. Sua equipe ganha tempo, os erros diminuem e os dados passam a ser confiáveis.
          </p>
          <div className="hero__actions" data-reveal style={{ "--d": "240ms" } as CSSProperties}>
            <a className="btn btn--solid" href={whatsappHref} target="_blank" rel="noreferrer">
              Conversar no WhatsApp
            </a>
            <a className="btn btn--ghost" href="#servicos">
              Ver serviços
            </a>
          </div>
        </div>

        <div
          className="hero__diagram hero__layer"
          style={{ "--depth": -0.12 } as CSSProperties}
          aria-label="Diagrama: ERP, CRM, aplicativo, banco de dados, planilhas e e-mail conectados a um ponto central"
          role="img"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <g className="web">
              {RINGS.map((scale, i) => (
                <path key={scale} d={ring(scale)} className="web__ring" style={{ "--i": i } as CSSProperties} />
              ))}
              {nodes.map((node, i) => (
                <line key={node.label} x1={50} y1={50} x2={node.x} y2={node.y} className="web__spoke" style={{ "--i": i } as CSSProperties} />
              ))}
            </g>
            {/* Pulsos de dado correndo pelos raios */}
            {nodes.map((node, i) => (
              <line key={node.label} x1={50} y1={50} x2={node.x} y2={node.y} className="web__pulse" pathLength={100} style={{ "--i": i } as CSSProperties} />
            ))}
          </svg>
          <span className="node node--hub">Seu negócio</span>
          {nodes.map((node, i) => (
            <span
              key={node.label}
              className="node"
              style={{ left: `${node.x}%`, top: `${node.y}%`, "--i": i } as CSSProperties}
            >
              {node.label}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
