---
tags: [constitution]
---
# Constitution

Princípios invioláveis em todo projeto criado a partir deste playbook.

1. **Sem dados fake em produção.** Mock só no front-end ou em ambiente local.
2. **Root cause > workaround.** Nada de `--no-verify`, `--force` ou apagar o "estranho" pra sumir o sintoma.
3. **Zero gambiarra.** Se precisa de explicação verbal pra funcionar, o código está errado.
4. **Não matar processos do usuário** sem confirmação explícita.
5. **Ações irreversíveis exigem confirmação**, por chamada.
6. **Nunca expor segredos.** `.env` fora do git; `.env.example` documenta as variáveis.
7. **Spec antes de código** em trabalho não trivial — ver [[sdd]].
8. **Fluxos críticos têm teste E2E** com Playwright — ver [[react-vite-ts]].
