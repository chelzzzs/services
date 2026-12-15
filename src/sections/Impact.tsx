import { useRef, type CSSProperties } from "react";
import { impacts, manualSteps } from "../content";
import { useSectionProgress } from "../motion";

/**
 * Impacto: seção presa à tela. Conforme o scroll avança, as etapas manuais do exemplo viram automáticas
 * e o texto troca entre os três ganhos.
 */
export function Impact() {
  const ref = useRef<HTMLElement>(null);
  // Um número só (passo de 0 a N), para o estado não mudar a cada quadro.
  // Primeiros e últimos 8% sem mudança, para a seção "assentar" antes e depois.
  const automated = useSectionProgress(ref, (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
    return Math.min(manualSteps.length, Math.floor(t * (manualSteps.length + 1)));
  });
  // Cada ganho cobre um terço das etapas: 0-1 manual, 2-3 clientes, 4-6 custo.
  const impact = Math.min(impacts.length - 1, Math.floor((automated / (manualSteps.length + 1)) * impacts.length));
  const manualLeft = manualSteps.length - automated;

  return (
    <section ref={ref} className="impact" id="impacto" aria-labelledby="impacto-title">
      <div className="impact__sticky">
        <div className="impact__inner wrap">
          <div className="impact__copy">
            <p className="eyebrow">Impacto</p>
            <h2 id="impacto-title" className="section-title">
              O que muda para quem contrata
            </h2>
            <ol className="impact__items">
              {impacts.map((item, i) => (
                <li key={item.title} className={i === impact ? "is-active" : ""} aria-current={i === impact}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="impact__visual">
            <figcaption>
              <span>Exemplo: o caminho de um pedido</span>
              <strong aria-live="polite">
                {manualLeft === 0
                  ? "Nenhuma etapa feita à mão"
                  : manualLeft === 1
                    ? "1 etapa feita à mão"
                    : `${manualLeft} etapas feitas à mão`}
              </strong>
            </figcaption>
            <ol className="tasks">
              {manualSteps.map((step, i) => (
                <li
                  key={step}
                  className={i < automated ? "task is-auto" : "task"}
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="task__label">{step}</span>
                  <span className="task__tag">{i < automated ? "automático" : "manual"}</span>
                </li>
              ))}
            </ol>
            <div className="impact__bar" aria-hidden="true">
              <span />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
