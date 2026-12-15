import { useEffect, useState, type RefObject } from "react";

/*
 * Motion da página com um único ouvinte de scroll, repassado a todos no próximo quadro.
 * - `--sy` no <html>: scroll em px, usado pelas camadas de parallax no CSS.
 * - `useSectionProgress`: 0 a 1 de uma seção presa (sticky), publicado como `--p` no elemento.
 * - `useReveal`: marca `[data-reveal]` com `.is-in` quando entra na tela.
 * Com prefers-reduced-motion o CSS ignora as variáveis; o conteúdo aparece direto.
 */

type Listener = () => void;
const listeners = new Set<Listener>();
let scheduled = false;

const flush = () => {
  scheduled = false;
  document.documentElement.style.setProperty("--sy", String(Math.round(window.scrollY)));
  listeners.forEach((listener) => listener());
};

const schedule = () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(flush);
};

window.addEventListener("scroll", schedule, { passive: true });
window.addEventListener("resize", schedule);
schedule();

function onFrame(listener: Listener) {
  listeners.add(listener);
  schedule();
  return () => {
    listeners.delete(listener);
  };
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function sectionProgress(element: Element) {
  const rect = element.getBoundingClientRect();
  const travel = rect.height - window.innerHeight;
  if (travel <= 0) return rect.top <= 0 ? 1 : 0;
  return clamp01(-rect.top / travel);
}

/** Liga uma seção ao scroll e devolve um valor derivado do progresso; só re-renderiza quando ele muda. */
export function useSectionProgress<T>(ref: RefObject<HTMLElement | null>, derive: (p: number) => T) {
  const [value, setValue] = useState(() => derive(0));
  useEffect(
    () =>
      onFrame(() => {
        const element = ref.current;
        if (!element) return;
        const p = sectionProgress(element);
        element.style.setProperty("--p", p.toFixed(4));
        setValue(derive(p));
      }),
    // derive é uma função pura definida no componente; não precisa reassinar a cada render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ref],
  );
  return value;
}

/** Revela os elementos `[data-reveal]` uma única vez, quando entram na tela. */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
