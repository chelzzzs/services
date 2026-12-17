# 001 — Idiomas: português (Brasil), português (Portugal) e inglês

Tamanho: **Medium** (≈10 arquivos). Pedido do Michel em 16/12/2026: página de serviços com opção de idioma em inglês e português de Portugal, para o 1º contato com agências estrangeiras (envio até 18/12).

## Objetivo
A mesma página em três idiomas, cada um com **endereço próprio**, para mandar o link certo para cada agência:

| Idioma | Endereço | `lang` |
|---|---|---|
| Português (Brasil) — atual, padrão | `chelzzzs.github.io/services/` | `pt-BR` |
| Português (Portugal) | `chelzzzs.github.io/services/pt-pt/` | `pt-PT` |
| Inglês | `chelzzzs.github.io/services/en/` | `en` |

## Requisitos
- **R1 — Endereço por idioma.** Cada idioma é uma página HTML estática própria (build multi-página do Vite), com `<title>`, `description`, `og:*`, `og:locale` e `<html lang>` no idioma. Motivo: o WhatsApp, o LinkedIn e o e-mail não executam JavaScript ao montar a pré-visualização do link; com `?lang=` a pré-visualização sairia sempre em português do Brasil.
- **R2 — Seletor no menu:** `PT-BR · PT-PT · EN`, com o idioma atual destacado. Leva ao endereço do outro idioma mantendo a seção (`#projetos` etc.). No celular, o seletor cabe no menu sem rolagem lateral.
- **R3 — Todo o texto traduzido:** menu, seções, projetos, textos alternativos das imagens, botões, rodapé e mensagem pré-preenchida do WhatsApp. Mesmos fatos nos três idiomas: nada novo, nada inventado (regra do `content.ts`). Português de Portugal com termos de lá (equipa, à medida, contacto, telemóvel, programador). Inglês natural para agências do Reino Unido, Irlanda e EUA.
- **R4 — Contato internacional:** em EN e PT-PT o WhatsApp aparece como `+55 41 99771-5411` e a página diz o fuso (Curitiba, Brasil, UTC-3).
- **R5 — Imagem de pré-visualização por idioma:** `og.png` (atual), `og-en.png` e `og-pt-pt.png`, geradas pelo mesmo `scripts/og.html`, com o texto no idioma.
- **R6 — SEO básico:** `<link rel="alternate" hreflang>` ligando as três versões.
- **R7 — A versão atual não muda** de endereço nem de conteúdo (links já enviados continuam valendo).

## Fora do escopo
- Redirecionar automaticamente pelo idioma do navegador (quem recebe o link já recebe o idioma certo).
- Mudar textos, layout ou projetos além da tradução.

## Critério de pronto
- `npm run build` gera `dist/index.html`, `dist/en/index.html` e `dist/pt-pt/index.html`, cada um com as meta tags no idioma.
- `npm run test:e2e` passa, com testes novos: cada endereço abre no idioma certo, o seletor troca de idioma mantendo a seção, o WhatsApp tem a mensagem no idioma e nenhuma das três versões tem travessão.
- Conferência visual no desktop e no celular (375 px) nas três versões.
- Commit local; **publicar só com o ok do Michel**.
