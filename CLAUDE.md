# CLAUDE.md — servicos

Stack: React 19 + Vite 7 + TypeScript + Tailwind 4 + Playwright. Criado a partir do `dev-playbook` (template `react-vite-ts`).

## Comandos
- `npm run dev` — http://localhost:5173/services/ (porta fixa; o Playwright depende dela)
- `npm run typecheck` / `npm run build`
- `npm run test:e2e:install` (1x por máquina) e `npm run test:e2e`

## Regras
- Princípios: `.specs/CONSTITUTION.md` (copiado do playbook).
- Trabalho não trivial segue a skill `spec-driven`.
- Componente genérico: confira antes o catálogo `components/react/` do dev-playbook (`../dev-playbook`, quando criado pelo `new-project.ps1`); convenções da stack em `docs/stacks/react-vite-ts.md` do mesmo repo.
- Fluxo crítico novo → teste em `e2e/`. Rodar `npm run build` e `npm run test:e2e` antes de declarar pronto.
