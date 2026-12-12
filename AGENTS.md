<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Convenções do projeto

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run lint` — ESLint (deve passar antes de commitar)
- `npm run build` — build de produção com exportação estática (`out/`)

## Código

- Arquivos e pastas em **kebab-case** (`chat-view.tsx`, `use-chat.ts`). Componentes e hooks continuam em PascalCase/camelCase dentro do arquivo.
- Imports internos via alias `@/` (ex.: `@/components/top-menu`).
- Não chamar `setState` de forma síncrona dentro de `useEffect` (regra `react-hooks/set-state-in-effect`); derive o valor durante o render.
- O projeto usa React Compiler: evite `useMemo`/`useCallback` por otimização prematura.
- TypeScript fica na versão 6 enquanto o typescript-eslint não suportar a 7.

## Estrutura

- `src/app` — layout, página e estilos globais
- `src/components` — componentes de UI (`icons/` para SVGs)
- `src/hooks` — hooks (`use-chat`, `use-typewriter`)
- `src/lib` — `content.ts` (comandos e textos humanizados), `resume.ts` (busca do currículo no gist via fetch, tipos e formatadores) e utilitários

## Deploy

Site estático no GitHub Pages (`output: "export"`), publicado pelo workflow `.github/workflows/deploy.yml` a cada push na `main`. Não usar recursos que exijam servidor (rotas de API, SSR dinâmico, otimização de imagens).

## Commits

Mensagens semânticas em inglês: `feat | fix | chore | docs | refactor: título`.
