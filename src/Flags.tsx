import type { ReactNode } from "react";
import type { Locale } from "./content";

/** Bandeiras redondas desenhadas em SVG (emoji de bandeira não aparece no Windows). Simplificadas para 24px. */
export function Flag({ locale }: { locale: Locale }) {
  const id = `flag-${locale}`;
  return (
    <svg className="flag" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <clipPath id={id}>
        <circle cx="16" cy="16" r="16" />
      </clipPath>
      <g clipPath={`url(#${id})`}>{shapes[locale]}</g>
      {/* contorno fino para a bandeira não sumir no fundo claro */}
      <circle cx="16" cy="16" r="15.5" fill="none" stroke="rgb(0 0 0 / 0.15)" />
    </svg>
  );
}

const shapes: Record<Locale, ReactNode> = {
  "pt-BR": (
    <>
      <rect width="32" height="32" fill="#009c3b" />
      <path d="M16 5 29 16 16 27 3 16Z" fill="#ffdf00" />
      <circle cx="16" cy="16" r="6.5" fill="#002776" />
      <path d="M9.7 14.6c4.2-.9 8.6-.2 12.4 2l-.4 1.3c-3.6-2.1-7.8-2.8-11.8-2Z" fill="#fff" />
    </>
  ),
  "pt-PT": (
    <>
      <rect width="32" height="32" fill="#ff0000" />
      <rect width="12.8" height="32" fill="#006600" />
      <circle cx="12.8" cy="16" r="5.6" fill="none" stroke="#ffcc00" strokeWidth="1.8" />
      <path d="M10.6 13.2h4.4v3.6a2.2 2.2 0 0 1-4.4 0Z" fill="#fff" stroke="#ff0000" strokeWidth="0.9" />
    </>
  ),
  en: (
    <>
      <rect width="32" height="32" fill="#fff" />
      {/* 13 listras, 7 vermelhas */}
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 2 * 32) / 13} width="32" height={32 / 13} fill="#b22234" />
      ))}
      <rect width="15" height={(7 * 32) / 13} fill="#3c3b6e" />
      {/* estrelas simplificadas em pontos: em 24px estrela de cinco pontas vira borrão */}
      {[3, 6.5, 10].flatMap((y, row) =>
        (row % 2 ? [4.5, 8.5, 12.5] : [2.5, 6.5, 10.5]).map((x) => <circle key={`${x}-${y}`} cx={x} cy={y + 1} r="0.9" fill="#fff" />),
      )}
    </>
  ),
};
